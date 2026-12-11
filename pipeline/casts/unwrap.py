# Unwraps a cast's game model: every part of its surface gets its own place on one square sheet.
#
#   python3 pipeline/casts/unwrap.py <in.npz> <out.npz> [size]
#
# Called by pipeline/blender/statue.py (Blender's own unwrap of a scan left four fifths of the sheet empty: 6,002
# pieces, 19.7 % in use, MEASURED on John the Baptist; xatlas packs the same model into about 1,200 pieces, 70 % in use).
# in: `co` (vertices x 3) and `tri` (triangles x 3). out: `uv` (triangles x 3 x 2, each corner's place on the sheet,
# 0..1, v upward), `charts`, `used`. Needs numpy and xatlas (pip). xatlas gives the same answer every run.
import sys
import numpy as np
import xatlas

src, dst = sys.argv[1], sys.argv[2]
size = int(sys.argv[3]) if len(sys.argv) > 3 else 2048
d = np.load(src)
atlas = xatlas.Atlas()
atlas.add_mesh(d['co'].astype(np.float32), d['tri'].astype(np.uint32))
pack = xatlas.PackOptions()
pack.resolution = size
pack.padding = 4          # pixels between two pieces at the film's size, so the half-size sheet keeps them apart too
pack.bilinear = True
atlas.generate(xatlas.ChartOptions(), pack)
vmap, tri, uv = atlas[0]
assert (vmap[tri] == d['tri']).all(), 'xatlas changed the order of the triangles'
np.savez(dst, uv=uv[tri].astype(np.float32), charts=atlas.chart_count, used=atlas.utilization)
print(f'UNWRAP {atlas.chart_count} pieces, {100 * float(atlas.utilization):.1f} % of the sheet in use')
