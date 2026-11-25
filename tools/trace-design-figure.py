"""Trace the original finger diagram's four ink layers from a 24-bit BMP.

Export assets/images/FingerDrawing.JPG losslessly to BMP first. No geometry is
redrawn: pixel boundaries are traced and simplified within 0.65 source pixels.
Usage: python tools/trace-design-figure.py input.bmp output.svg
"""
from pathlib import Path
import sys

raw = Path(sys.argv[1]).read_bytes()
offset = int.from_bytes(raw[10:14], 'little')
w = int.from_bytes(raw[18:22], 'little', signed=True)
h = int.from_bytes(raw[22:26], 'little', signed=True)
assert raw[:2] == b'BM' and int.from_bytes(raw[28:30], 'little') == 24 and h > 0
stride = ((w * 3 + 3) // 4) * 4
layers = [set() for _ in range(4)]
for y in range(h):
    row = offset + (h - 1 - y) * stride
    for x in range(w):
        b, g, r = raw[row + x * 3:row + x * 3 + 3]
        layer = None
        if max(r, g, b) - min(r, g, b) < 65 and min(r, g, b) < 170:
            layer = 3
        elif r > 140 and r > g * 1.8 and r > b * 1.8:
            layer = 0
        elif g > 130 and g > r * 1.6 and g > b * 1.6:
            layer = 1
        elif b > 130 and b > r * 1.8 and b > g * 1.8:
            layer = 2
        if layer is not None:
            layers[layer].add(y * w + x)

def simplify(points, tolerance=.65):
    if len(points) <= 2:
        return points
    ax, ay = points[0]; bx, by = points[-1]
    dx, dy = bx - ax, by - ay
    length = (dx * dx + dy * dy) ** .5
    distances = [abs(dy * (x - ax) - dx * (y - ay)) / length if length else ((x - ax) ** 2 + (y - ay) ** 2) ** .5 for x, y in points]
    farthest = max(range(len(points)), key=distances.__getitem__)
    if distances[farthest] <= tolerance:
        return [points[0], points[-1]]
    return simplify(points[:farthest + 1])[:-1] + simplify(points[farthest:])

def trace(mask):
    edges = {}
    def edge(a, b): edges.setdefault(a, []).append(b)
    for pixel in mask:
        y, x = divmod(pixel, w)
        if y == 0 or pixel - w not in mask: edge((x, y), (x + 1, y))
        if x == w - 1 or pixel + 1 not in mask: edge((x + 1, y), (x + 1, y + 1))
        if y == h - 1 or pixel + w not in mask: edge((x + 1, y + 1), (x, y + 1))
        if x == 0 or pixel - 1 not in mask: edge((x, y + 1), (x, y))
    paths = []
    while edges:
        start = next(iter(edges)); point = start; loop = [point]
        while True:
            destinations = edges[point]; following = destinations.pop()
            if not destinations: del edges[point]
            loop.append(following); point = following
            if point == start: break
        area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(loop, loop[1:]))) / 2
        if area < 4: continue
        middle = len(loop) // 2
        outline = simplify(loop[:middle + 1])[:-1] + simplify(loop[middle:])[:-1]
        paths.append('M' + 'L'.join(f'{x},{y}' for x, y in outline) + 'Z')
    return ''.join(paths)

colors = ['var(--design-tendon-red, #f00)', 'var(--design-tendon-green, #00dc00)', 'var(--design-tendon-blue, #00f)', 'currentColor']
paths = [f'  <path class="design-ink design-ink-{i}" fill="{color}" d="{trace(mask)}"/>\n' for i, (mask, color) in enumerate(zip(layers, colors))]
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 {w + 48} {h + 48}" class="design-linework" aria-hidden="true" focusable="false">
  <!-- Faithful vector trace of assets/images/FingerDrawing.JPG; transparent background. -->
  <g fill-rule="evenodd" stroke-linejoin="round">
{''.join(paths)}  </g>
</svg>
'''
Path(sys.argv[2]).write_text(svg, encoding='utf-8')
print(f'Traced {w} x {h} source into {len(svg):,} SVG bytes, with four separate ink layers.')
