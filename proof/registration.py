"""Measure six orthographic shell renders. Usage: python3 proof/registration.py ."""
import json
import sys
from pathlib import Path

import cv2
import numpy as np


def silhouette(path, pixels, pitch, expected_mm):
    rgba = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if rgba is None or rgba.shape != (pixels, pixels, 4) or rgba.dtype != np.uint8:
        raise ValueError(f'Expected an {pixels} × {pixels} RGBA8 render at {path}')
    alpha = rgba[:, :, 3]
    mask = alpha >= 128
    if not mask.any() or alpha[[0, -1], :].any() or alpha[:, [0, -1]].any():
        raise ValueError(f'Empty or clipped shell at {path}')
    x, y, w, h = cv2.boundingRect(mask.astype(np.uint8))
    size = np.array([w, h])
    drift = [x, y] + (size - pixels) / 2
    error = size * pitch - expected_mm
    # Each rasterised edge has one pixel of uncertainty. The 3D extents
    # in the camera report have already been rounded to 0.01 mm.
    if np.max(abs(drift)) > 1 or np.max(abs(error)) > 2 * pitch + .005:
        raise ValueError(f'Misregistered shell at {path}, offset {drift} px, size error {error} mm')
    return mask, dict(bbox_px=[x, y, w, h], center_offset_px=drift.tolist(),
                      measured_mm=(size * pitch).round(3).tolist(),
                      expected_mm=expected_mm, size_error_mm=error.round(3).tolist())


def compare(a, b, pair):
    # Only the projected outline should coincide. The light and surface
    # normals of opposite faces are different by design.
    def gap(src, dst):
        outside = src & ~dst
        if not outside.any():
            return 0.
        distances = cv2.distanceTransform((~dst).astype(np.uint8), cv2.DIST_L2, cv2.DIST_MASK_PRECISE)
        return float(distances[outside].max())

    different = int(np.count_nonzero(a ^ b))
    iou = 1 - different / np.count_nonzero(a | b)
    maximum = max(gap(a, b), gap(b, a))
    if maximum > np.sqrt(2) + 1e-6 or iou < .999:
        raise ValueError(f'{pair} opposite silhouettes disagree, gap {maximum} px, IoU {iou}')
    return dict(different_pixels=different, iou=round(iou, 8), max_gap_px=round(maximum, 4))


def inspect(root, actor):
    name = actor + '-shell'
    data = json.loads((root / '验收' / (name + '.json')).read_text(encoding='utf-8'))
    if data['actor'] != actor or data['mode'] != 'shell':
        raise ValueError(f'Unexpected capture metadata for {name}')
    stats, cameras = data['stats'], data['cameras']
    center, basis = np.array(stats['center']), np.array(stats['basis'])
    if not np.allclose(basis @ basis.T, np.eye(3), atol=1e-6, rtol=0) or np.linalg.det(basis) < 0:
        raise ValueError(f'Invalid local head axes for {name}')
    front, left, up = basis
    w, d, h = stats['width'], stats['depth'], stats['height']
    lens = cameras['front']
    pixels, span = lens['pixels'], lens['span']
    distance = np.linalg.norm(lens['position'] - center)
    if not all(np.isfinite(v) and v > 0 for v in (distance, pixels, span, w, d, h)):
        raise ValueError(f'Invalid camera scale or head dimensions for {name}')
    views, pairs = {}, {}
    for first, second, normal, expected, flip in (
        ('front', 'back', front, [w, h], 1),
        ('side-left', 'side-right', left, [d, h], 1),
        ('top', 'bottom', up, [w, d], 0),
    ):
        masks = []
        for view, sign in ((first, 1), (second, -1)):
            camera = cameras[view]
            view_up = up if flip == 1 else -sign * front
            position = center + sign * distance * normal
            if (camera['pixels'] != pixels or camera['span'] != span
                    or not np.allclose(camera['position'], position, atol=1e-6, rtol=0)
                    or not np.allclose(camera['up'], view_up, atol=1e-6, rtol=0)):
                raise ValueError(f'Camera axis, center or scale changed for {name}/{view}')
            path = root / '对照' / '六向' / name / (view + '.png')
            mask, views[view] = silhouette(path, pixels, span / pixels, expected)
            masks.append(mask)
        pair = first + '/' + second
        pairs[pair] = compare(masks[0], np.flip(masks[1], axis=flip), name + '/' + pair)
    return dict(span_mm=span, pixels=pixels, views=views, pairs=pairs)


if __name__ == '__main__':
    root = Path(sys.argv[1])
    reports = {name: inspect(root, name) for name in ('claude', 'ds')}
    if len({(r['span_mm'], r['pixels']) for r in reports.values()}) != 1:
        raise ValueError('The two actors were captured at different scales')
    print(json.dumps(reports, indent=2, allow_nan=False))
