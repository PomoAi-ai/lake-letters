"""Read the exported GLB in physical units and check both front/rear joins."""
import json
import struct
import sys
from pathlib import Path

import numpy as np


def shell(stream, doc, offset, rig, frame):
    active = (doc['nodes'][i] for i in doc['nodes'][2]['children'])
    node, = [n for n in active if n['extras']['rig'] == rig
             and n['name'].startswith('03 Silk skin')]
    primitive, = doc['meshes'][node['mesh']]['primitives']
    attr = doc['accessors'][primitive['attributes']['POSITION']]
    view = doc['bufferViews'][attr['bufferView']]
    if attr['componentType'] != 5122 or not attr['normalized'] or view['byteStride'] != 8:
        raise ValueError('Expected packed 16-bit coordinates for ' + rig)
    stream.seek(offset + view['byteOffset'])
    packed = np.frombuffer(stream.read(view['byteLength']), dtype='<i2').reshape(attr['count'], 4)
    points = packed[:, :3] / 32767. * node['scale'] + node['translation']
    bind = np.array(doc['scenes'][0]['extras'][frame]).reshape(4, 4).T
    basis = bind[:3, :3]
    return 1000 * (points - bind[:3, 3]) @ (basis / np.linalg.norm(basis, axis=0))


def inspect(points, stride, split):
    # Exclude the two fan centres. The nearest samples on either side of the
    # left/right temple have to run in order from face to ear to occiput.
    loops = points[:-2].reshape(-1, stride, 3)
    axial = loops[:, :, 0]
    margins = np.stack([axial[:, 1] - axial[:, 0], axial[:, 0] - axial[:, -1],
                        axial[:, split-1] - axial[:, split],
                        axial[:, split] - axial[:, split+1]], axis=1)
    bad = (margins <= 0.).any(axis=1)
    mirror = loops[:, (split - np.arange(stride)) % stride] * [1., -1., 1.]
    error = np.linalg.norm(mirror - loops, axis=2)
    widths = np.ptp(loops[:, :, 1], axis=1)
    section = {}
    for t in [10, 25, 50, 65, 75, 85, 90, 95, 98]:
        z = points[:, 2]
        row = np.abs(loops[:, 0, 2] - (z.max() - np.ptp(z)*t/100.)).argmin()
        section[t] = round(float(widths[row]), 2)
    return dict(rings=len(loops), reversed_or_flat_rows=int(bad.sum()),
                min_arc_step_mm=round(float(margins.min()), 5),
                maximum_mirror_error_mm=round(float(error.max()), 5),
                widths_mm_by_percent_down_from_crown=section)


def read(path):
    with path.open('rb') as stream:
        magic, version, length, size, kind = struct.unpack('<4sIII4s', stream.read(20))
        if magic != b'glTF' or version != 2 or kind != b'JSON' or length != path.stat().st_size:
            raise ValueError('Incomplete GLB ' + str(path))
        doc = json.loads(stream.read(size))
        return {actor: inspect(shell(stream, doc, 28+size, rig, frame), stride, split)
                for actor, rig, frame, stride, split in (
                    ('claude', 'jaw', 'portrait', 432, 332),
                    ('ds', 'dsHead', 'passenger', 352, 258))}


if __name__ == '__main__':
    report = read(Path(sys.argv[1]))
    print(json.dumps(report, indent=2))
    for name, data in report.items():
        if data['reversed_or_flat_rows'] or data['maximum_mirror_error_mm'] > .02:
            raise ValueError('Check the facial seam or bilateral symmetry of ' + name)
