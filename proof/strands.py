"""Trace each connected tube in the final GLB, from first ring to last."""
import json
import struct
import sys
from pathlib import Path

import numpy as np


def components(n, a, b):
    # Join actual mesh neighbours, independent of where the strand boundaries fall.
    root = np.arange(n)
    while True:
        left, right = root[a], root[b]
        split = left != right
        if not split.any():
            return root
        u, v = left[split], right[split]
        np.minimum.at(root, np.maximum(u, v), np.minimum(u, v))
        while not np.array_equal(root, root[root]):
            root = root[root]


def inspect(xyz, tri, centres_as_caps):
    n = len(xyz)
    if not len(tri) or tri.max() >= n or not np.isfinite(xyz).all():
        raise ValueError('Missing triangles, out-of-range index or non-finite filament position')
    a, b = tri.ravel(), tri[:, [1, 2, 0]].ravel()
    pairs = np.minimum(a, b) * n + np.maximum(a, b)
    edges, which, uses = np.unique(pairs, return_inverse=True, return_counts=True)
    balance = np.bincount(which.ravel(), weights=np.where(a < b, 1, -1))
    i, j = edges // n, edges % n
    root = components(n, i, j)
    starts, sizes = np.unique(root, return_counts=True)
    bad = set(root[i[(uses != 2) | (balance != 0)]].tolist())
    a, b, c = xyz[tri].transpose(1, 0, 2)
    cross = np.cross(b - a, c - a)
    zero = ~np.any(cross, axis=1)
    owner = root[tri[:, 0]]
    bad.update(owner[zero].tolist())
    # For a closed, outward-wound tube the Euler characteristic is two
    # and the signed volume is positive. Use a local origin for tiny tips.
    faces = np.bincount(owner, minlength=n)
    volume = np.bincount(owner, weights=((a - xyz[owner]) * cross).sum(axis=1), minlength=n)
    ratios, turns = [], []
    cap_points = 2 if centres_as_caps else 0
    reversals = inverted = 0
    for start, size in zip(starts.tolist(), sizes.tolist()):
        if start in bad:
            continue
        if (size < 17 or (size - cap_points) % 5 or faces[start] != 2 * size - 4
                or volume[start] <= 0 or np.any(root[start:start+size] != start)):
            bad.add(start)
            continue
        # Five vertices per ring. The indigo strands end in radial fans,
        # whereas the copper ones have triangulated pentagonal caps.
        fibre = xyz[start:start+size]
        rings = fibre[:size-cap_points].reshape(-1, 5, 3)
        centres = rings.mean(axis=1)
        radii = np.linalg.norm(rings - centres[:, None, :], axis=2).mean(axis=1)
        ends = radii[[0, -1]]
        if centres_as_caps:
            offset = np.linalg.norm(fibre[-2:] - centres[[0, -1]], axis=1)
            if np.any(offset >= ends):
                bad.add(start)
        ratio = ends / radii[1:-1].max()
        ratios.append(ratio)
        step = np.diff(centres, axis=0)
        span = np.linalg.norm(step, axis=1)
        if np.any(span == 0):
            bad.add(start)
            continue
        unit = step / span[:, None]
        cosines = (unit[:-1] * unit[1:]).sum(-1)
        turns.append(np.degrees(np.arccos(np.clip(cosines.min(), -1., 1.))))
        # An inside edge can reverse even if the centreline looks smooth.
        along = (np.diff(rings, axis=0) * unit[:, None, :]).sum(-1)
        backwards = np.any(along <= 0)
        reversals += int(turns[-1] >= 90)
        inverted += int(backwards)
        if backwards or turns[-1] >= 45 or np.any(ratio >= .5):
            bad.add(start)
    return dict(strands=len(starts), failed_strands=len(bad),
                open_edges=int((uses == 1).sum()), overused_edges=int((uses > 2).sum()),
                same_direction_pairs=int(((uses == 2) & (balance != 0)).sum()),
                degenerate_triangles=int(zero.sum()), taper_checked=len(ratios),
                max_root_tip_to_body=np.max(ratios, axis=0).round(4).tolist() if ratios else None,
                reversed_rings=inverted, folds_over_90=reversals,
                max_turn_deg=round(float(max(turns)), 3) if turns else None,
                first_bad_vertex_ids=sorted(bad)[:8])


def check_locks(xyz, chart):
    """Identify authored sections from their root-to-tip coordinate.
    Exclude the underlying skull cap, which has no flow field."""
    useful = np.any(chart != 0, axis=1)
    path = chart[useful, 2]
    points = xyz[useful]
    begins = np.flatnonzero((path == 0) & (np.roll(path, 1) != 0) & (np.roll(path, -1) == 0))
    if not len(begins) or begins[0] != 0:
        raise ValueError('Hair sections missing from the exported flow field')
    reversed_edges = 0
    peaks = []
    for j, end in zip(begins, np.r_[begins[1:], len(points)]):
        sides = np.argmax(path[j:end] > 0)
        rings = points[j:end-2].reshape(-1, sides, 3).astype(np.float64)
        flow = path[j:end-2].reshape(-1, sides)
        if not np.all(flow == flow[:, :1]) or not np.all(np.diff(flow[:, 0]) > 0):
            raise ValueError(f'Inconsistent root-to-tip coordinate at vertex {j}')
        step = np.diff(rings, axis=0)
        axis = step.mean(axis=1)
        reversed_edges += int(np.sum((step * axis[:, None, :]).sum(-1) <= 0))
        unit = step / np.linalg.norm(step, axis=2, keepdims=True)
        cosine = np.sum(unit[:-1] * unit[1:], axis=-1)
        peaks.append(np.degrees(np.arccos(np.clip(cosine.min(), -1, 1))))
    return dict(locks=len(begins), reversed_edges=reversed_edges,
                worst_edge_turn_deg=round(float(max(peaks)), 3),
                abrupt_locks=int((np.asarray(peaks) >= 90).sum()))


COPPER = ('02 Filaments · ginger silk', ('head','locks'))
BLUE = ('03 Filaments · indigo satin', ('dsHead','dsWave'))


def read(path):
    with path.open('rb') as stream:
        magic, version, length, size, kind = struct.unpack('<4sIII4s', stream.read(20))
        if magic != b'glTF' or version != 2 or kind != b'JSON' or length != path.stat().st_size:
            raise ValueError('Incomplete GLB ' + str(path))
        doc = json.loads(stream.read(size))

        def values(index, formats):
            attr = doc['accessors'][index]
            view = doc['bufferViews'][attr['bufferView']]
            dtype, width = formats[attr['componentType']]
            stream.seek(28 + size + view['byteOffset'])
            return np.frombuffer(stream.read(view['byteLength']), dtype).reshape(attr['count'], width)

        nodes = doc['nodes']
        result = {}
        for name, rig in ((name, rig) for name, rigs in (COPPER, BLUE) for rig in rigs):
            matches = [o for o in nodes if o['name'] == name and o['extras']['rig'] == rig]
            if len(matches) != 1:
                raise ValueError(f'Expected one filament mesh for {rig}, got {len(matches)}')
            node, = matches
            primitive, = doc['meshes'][node['mesh']]['primitives']
            p = values(primitive['attributes']['POSITION'], {5122: ('<i2', 4), 5126: ('<f4', 3)})
            xyz = p[:, :3] / 32767. * node['scale'] if p.shape[1] == 4 else p.astype(np.float64)
            tri = values(primitive['indices'], {5123: ('<u2', 1), 5125: ('<u4', 1)})
            result[rig] = inspect(xyz, tri.reshape(-1, 3).astype(np.int64), name == BLUE[0])
            lock_name = '03 Hydrangea · locks' if name == BLUE[0] else '02 Kumquat · spun copper'
            lock, = (n for n in nodes if n['name'] == lock_name and n['extras']['rig'] == rig)
            attrs = doc['meshes'][lock['mesh']]['primitives'][0]['attributes']
            result[rig].update(check_locks(values(attrs['POSITION'], {5126: ('<f4', 3)}),
                                           values(attrs['_COMB'], {5122: ('<i2', 4)})))
        return result


if __name__ == '__main__':
    report = read(Path(sys.argv[1]))
    report['total'] = {key: sum(r[key] for r in report.values()) for key in
                       ('strands', 'failed_strands', 'open_edges', 'overused_edges',
                        'same_direction_pairs', 'degenerate_triangles', 'taper_checked',
                        'reversed_rings', 'folds_over_90', 'locks', 'reversed_edges', 'abrupt_locks')}
    print(json.dumps(report, indent=2))
    sys.exit(int(any(report['total'][k] for k in ('failed_strands', 'reversed_edges', 'abrupt_locks'))))
