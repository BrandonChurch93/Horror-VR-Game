# Trial mesh of the Statue with TripoSR: the measures

Dec 14, 2026, Mountain Time. All MEASURED on the build machine (4 cores, 7,957 MB memory, no graphics card), unless a line says otherwise.

## Time and memory

| What | Measure |
| --- | --- |
| Install, first try (stopped by an error of the build of torchmcubes) | 14 seconds |
| Install, second try, to the end of the install | 92 seconds |
| The same with the first import of all packages after it (rembg prepares itself at its first import) | 143 seconds |
| Fetch of the weights (1,677,246,742 bytes), the settings file (454 bytes) and the background model (175,997,641 bytes), with the check of the hash | 39.7 seconds |
| Size on disk of all that was installed and fetched | about 3.5 GB (`du`: 1.7 GB, 1.6 GB, 168 MB, 71 MB) |
| The first start of the run, which died before the model was loaded | 3.1 seconds |
| **The run alone, wall time** (start 8:22:27 AM MT) | **129.8 seconds** |
| of which, by TripoSR's own log: loading the model | 55.8 seconds |
| the background step and the preparing of the picture | 1.5 seconds |
| the model itself | 12.1 seconds |
| cutting the surface (resolution 256) | 57.0 seconds |
| writing the mesh | 0.07 seconds |
| **Peak memory of the run** (`ru_maxrss` of the process) | **4,097,104 kB, about 4.1 GB** |
| Expected before the run (the low note of 8:17 AM MT) | the run alone 10 minutes, stopped at 20 |

The memory fits this machine: 7,133 MB were free before the run.

## The mesh

| What | Measure |
| --- | --- |
| File | `mesh.obj`, 1,429,118 bytes, SHA-256 `39b87b86b1766f8924ba8086d2069604c37e6eedd3519142e7dfe0539770bd2f` |
| Vertices | 13,643 |
| Triangles | 27,236 |
| Colour | one colour at each vertex; no texture picture, no UV layout |
| Pieces | 1 |
| Closed surface (trimesh `is_watertight`, read without processing) | no |
| Box, in the file's own units | 0.2069 (front to back) by 0.3111 (side to side) by 0.9501 (height). The file has no real size: a scale would be set at the build |
| Axes in the file | up is Z, the front looks along +X |

## The outline, mesh against picture

Widths of the parts cut by a level line, as parts of the whole height, counted from the top. Picture: `input-after-background-step.png`. Mesh: its vertices near that level, seen from the front.

| Level from the top | Picture | Mesh |
| --- | --- | --- |
| 0.05 | 0.081 | 0.078 |
| 0.10 | 0.065 | 0.065 |
| 0.16 | 0.065 | 0.108 |
| 0.20 | 0.181 | 0.196 |
| 0.30 | 0.044, 0.113, 0.041 | 0.043, 0.168 (one arm is joined to the trunk at this level) |
| 0.45 | 0.044, 0.135, 0.041 | 0.041, 0.136, 0.041 |
| 0.50 | 0.043, 0.124, 0.043 | 0.042, 0.124, 0.043 |
| 0.60 | 0.031, 0.052, 0.053, 0.030 | 0.031, 0.055, 0.053, 0.033 |
| 0.70 | each hand in three or four thin parts | each hand one part: 0.071 and 0.074 |
| 0.80 | 0.052, 0.053 | 0.052, 0.054 |
| 0.90 | 0.053, 0.053 | 0.052, 0.053 |
| 0.97 | 0.051, 0.052 | 0.052, 0.052 |

Whole width over whole height: picture 0.335, mesh 0.327. The lowest point of the hands: picture 0.760 of the height from the top (both hands), mesh 0.750.

Front to back, as a part of the height (mesh only; the front picture cannot give it): 0.099 at the head, 0.064 at the neck, 0.084 to 0.104 at the trunk, 0.059 at the lower legs, 0.141 at the feet.

## Sheet

`Horror VR Game - Phase 4 Statue trial mesh TripoSR - 1600x1559.jpg`: 1,600 by 1,559, 197,812 bytes, JPG quality 88. Upper row: four views, each 380 by 760. Lower row: three views, each 512 by 683.
