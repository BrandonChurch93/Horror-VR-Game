# Trial mesh of the Statue with TripoSR: how it was made

Dec 14, 2026, Mountain Time. One trial run, ruled by the lead (mail 226), to learn what the free fallback gives from one picture. It is not the creature. The game does not load it and nothing of it ships. Not approved.

## Tool

| What | Address | Commit or revision | Licence, read at the source Dec 14, 2026 |
| --- | --- | --- | --- |
| TripoSR, the code | https://github.com/VAST-AI-Research/TripoSR | commit `107cefdc244c39106fa830359024f6a2f1c78871` (Jun 4, 2026) | MIT (file `LICENSE`) |
| TripoSR, the weights: `model.ckpt` (1,677,246,742 bytes, SHA-256 `429e2c6b22a0923967459de24d67f05962b235f79cde6b032aa7ed2ffcd970ee`, MEASURED after the fetch: as the source states) and `config.yaml` | https://huggingface.co/stabilityai/TripoSR | revision `5b521936b01fbe1890f6f9baed0254ab6351c04a` | MIT (model card). Not gated |
| The settings file of the picture reader inside TripoSR: `config.json`, 454 bytes. No weights of that model | https://huggingface.co/facebook/dino-vitb16 | revision `f205d5d8e640a89a2b8ef0369670dfc37cc07fc2` | Apache-2.0 (model card) |
| The background step of the makers' example: the package rembg 2.0.69 with its model `u2net.onnx` (175,997,641 bytes; MD5 `60024c5c889badc19c04ad937298a77b`, as rembg's code states; SHA-256 `8d10d2f3bb75ae3b6d527c77944fc5e7dcd94b29809d47a739a7a728a912b491`, MEASURED) | https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2net.onnx ; rembg names the model's source as https://github.com/xuebinqin/U-2-Net | release v0.0.0 | rembg: MIT (`LICENSE.txt`). U-2-Net: Apache-2.0 (`LICENSE`) |
| torchmcubes, the library that cuts the surface | https://github.com/tatsy/torchmcubes | commit `a9ac95aa329957ba646e7bb057f825f5dfa77f38` | MPL-2.0 (`LICENSE`); used unchanged |

All of it sits in `out/work/triposr/` on the build machine, a folder git does not track (`out/work/` is in `.gitignore`): `TripoSR/` 71 MB, `venv/` 1.7 GB, `hf/` 1.6 GB, `rembg/` 168 MB (MEASURED with `du`). None of it is committed. The lines in `ASSETS.md` were written and committed (7c58e69) before anything was fetched.

## Machine

MEASURED: 4 processor cores, 7,957 MB memory, no graphics card (`torch.cuda.is_available()` gave False, so TripoSR's own code chose the processor), Linux. Python 3.11.17 (fetched by `uv`), torch 2.2.2+cpu.

## Input

`references/drafts/phase4/statue/S22-front-t1.png`, 1,086 by 1,448, SHA-256 `90eb971afbb6570c978c35eb7f3489a002da0bdc71e947b692e57b45290bc679`. Passed as it is. Only this one picture: TripoSR reads one picture for one object (STATED by its README).

`input-after-background-step.png` in this folder is what the makers' own background step made of it and what the model read: the figure cut from its ground, set on plain grey, 1,697 by 1,697. The model reads it at 512 by 512 (STATED by `config.yaml`: `cond_image_size: 512`).

## Commands, exactly

Install (in `out/work/triposr/`):

```
git clone -q https://github.com/VAST-AI-Research/TripoSR.git TripoSR
git -C TripoSR checkout -q 107cefdc244c39106fa830359024f6a2f1c78871
uv venv -q --python 3.11 venv
. venv/bin/activate
uv pip install -q --index-url https://download.pytorch.org/whl/cpu torch==2.2.2
# TripoSR's requirements.txt, without gradio and without torchmcubes:
uv pip install -q -r req_pypi.txt "numpy<2" onnxruntime
uv pip install -q scikit-build-core pybind11 cmake ninja
uv pip install -q --no-build-isolation "git+https://github.com/tatsy/torchmcubes.git@a9ac95aa329957ba646e7bb057f825f5dfa77f38"
```

`req_pypi.txt`: `omegaconf==2.3.0`, `Pillow==10.1.0`, `einops==0.7.0`, `transformers==4.35.0`, `trimesh==4.0.5`, `rembg`, `huggingface-hub`, `imageio[ffmpeg]`, `xatlas==0.0.9`, `moderngl==5.10.0`.

Fetch, before the run, so that the run alone could be timed (a small script, `fetch.py`, with `HF_HOME=out/work/triposr/hf` and `U2NET_HOME=out/work/triposr/rembg`): `hf_hub_download('stabilityai/TripoSR', 'config.yaml' and 'model.ckpt', revision=5b52...)`, `hf_hub_download('facebook/dino-vitb16', 'config.json', revision=f205...)`, `rembg.new_session()`.

The run, in `out/work/triposr/TripoSR/`:

```
export HF_HOME=$PWD/../hf U2NET_HOME=$PWD/../rembg
python run.py /home/user/workspace/Horror-VR-Game/references/drafts/phase4/statue/S22-front-t1.png --output-dir ../output/
```

The makers' example is `python run.py examples/chair.png --output-dir output/`. The run was wrapped in a 20-minute stop (`timeout 1200`) and in a small script that reads the wall time and the peak memory.

## Settings

The makers' own, none changed (STATED by `run.py`): marching cubes resolution 256, foreground ratio 0.85, chunk size 8192, background removed by rembg, vertex colours (no texture baked), format OBJ, no video.

What differs from the makers' example, and why:

1. Processor instead of a graphics card. Not a setting of mine: the default is `cuda:0`, and `run.py` falls to the processor by itself when it finds no card.
2. gradio was not installed: only the makers' demo page uses it, `run.py` does not.
3. torch was taken from the processor-only index, version 2.2.2: the makers name no version ("Install PyTorch according to your platform"), and the processor-only build spares about 2 GB of card libraries.
4. numpy below 2: torch 2.2.2 and transformers 4.35.0 were built against numpy 1.
5. torchmcubes pinned to a commit and built with `--no-build-isolation`: its own README asks for that way of building. Version of the commit: 0.1.0.
6. rembg: the makers name no version; the newest one that runs on Python 3.11 was taken by the installer, 2.0.69. onnxruntime was added because rembg needs it to run its model.

## Said as it is

- The install took two tries. The first stopped after 14 seconds: torchmcubes refused to build inside a closed build room. The second went through.
- The run was started twice, and the model ran once. The first start died after 3.1 seconds, before the model was loaded, at the lookup of the weights: I had set `HF_HUB_OFFLINE=1`, and the store on disk held the weights under their revision only, not under the name `main` (`run-failed-start-log.txt`). No model was loaded, no picture was read, no mesh was made. I took the flag away and started the run; that start ran through (`run-log.txt`). I did not ask the lead between the two; it is said in the mail.
- `imageio[ffmpeg]` brings a copy of the program ffmpeg with it. It was not called: no video was asked for.

## The sheet and the views

```
blender -b --python references/drafts/phase4/trial-mesh-statue/render.py -- references/drafts/phase4/trial-mesh-statue/mesh.obj out/work/trial/views --front-deg -90 --samples 48 --w 800 --h 1600
blender -b --python references/drafts/phase4/trial-mesh-statue/render.py -- references/drafts/phase4/trial-mesh-statue/mesh.obj out/work/trial/views --front-deg -90 --samples 48 --w 800 --h 1600 --clay
python3 references/drafts/phase4/trial-mesh-statue/sheet.py
```

Blender 4.5.3, Cycles on the processor. The mesh is read as it came: nothing merged, smoothed, cleaned, sculpted or painted. It is only turned as a whole (in the file its up is Z and its front looks along +X; MEASURED by looking at the first render) and set on a plain ground. One lamp, 40 degrees to the camera's left and 50 degrees up, and a weak even light; a camera without perspective. `views/raw-*.jpg` show the mesh with its own vertex colours; `views/clay-*.jpg` show it in one plain grey, made only so that the shape can be read. The PNG renders were saved as JPG, quality 92, 800 by 1,600. Each set of four views took 66 seconds (MEASURED).

The sheet: `Horror VR Game - Phase 4 Statue trial mesh TripoSR - 1600x1559.jpg`. Above, the raw mesh with its own colours from front, side, back and three-quarter; below, the three kept views of the picture set. Pictures only made smaller; none cut, turned or changed.

## Files in this folder

`mesh.obj` (the raw mesh, as TripoSR wrote it), `input-after-background-step.png`, `run-log.txt`, `run-failed-start-log.txt`, `packages-freeze.txt`, `render.py`, `sheet.py`, `views/` (eight pictures), the sheet, `RECIPE.md`, `MEASURES.md`, `CHECKLIST.md`.

## The packages installed, with the licence each states in its own package data

MEASURED from the installed packages (59). All are tools on the build machine, used unchanged, not committed, not shipped.

| Package | Version | Licence as the package states it |
| --- | --- | --- |
| antlr4-python3-runtime | 4.9.3 | BSD |
| attrs | 26.1.0 | MIT |
| certifi | 2026.11.20 | MPL-2.0 |
| charset-normalizer | 3.5.3 | MIT |
| cmake | 4.5.1 | Apache-2.0 AND BSD-3-Clause |
| einops | 0.7.0 | MIT |
| filelock | 4.2.4 | MIT |
| flatbuffers | 26.12.11 | Apache 2.0 |
| fsspec | 2026.9.0 | BSD-3-Clause |
| glcontext | 2.5.0 | MIT |
| huggingface-hub | 0.17.3 | Apache |
| idna | 3.22 | BSD-3-Clause |
| ImageIO | 2.38.2 | BSD-2-Clause |
| imageio-ffmpeg | 0.8.2 | BSD-2-Clause |
| Jinja2 | 3.1.6 | BSD License |
| jsonschema | 4.26.0 | MIT |
| jsonschema-specifications | 2025.9.1 | MIT |
| lazy-loader | 0.6 | BSD-3-Clause |
| llvmlite | 0.50.0 | BSD-2-Clause AND Apache-2.0 WITH LLVM-exception |
| MarkupSafe | 3.0.3 | BSD-3-Clause |
| moderngl | 5.10.0 | MIT |
| mpmath | 1.3.0 | BSD |
| networkx | 3.6.1 | BSD-3-Clause |
| ninja | 1.13.2 | Apache-2.0 |
| numba | 0.68.1 | BSD |
| numpy | 1.26.4 | BSD License |
| omegaconf | 2.3.0 | BSD License |
| onnxruntime | 1.32.0 | MIT License |
| opencv-python-headless | 4.11.0.86 | Apache 2.0 |
| packaging | 26.4 | Apache-2.0 OR BSD-2-Clause |
| pathspec | 1.1.1 | Mozilla Public License 2.0 (MPL 2.0) |
| Pillow | 10.1.0 | HPND |
| platformdirs | 4.14.10 | MIT |
| pooch | 1.9.0 | BSD-3-Clause |
| protobuf | 7.37.0 | BSD-3-Clause |
| psutil | 7.2.2 | BSD-3-Clause |
| pybind11 | 3.1.0 | BSD-3-Clause |
| PyMatting | 1.1.16 | MIT |
| PyYAML | 6.0.4 | MIT |
| referencing | 0.37.0 | MIT |
| regex | 2026.12.10 | Apache-2.0 AND CNRI-Python |
| rembg | 2.0.69 | MIT License |
| requests | 2.34.2 | Apache-2.0 |
| rpds-py | 2026.9.1 | MIT |
| safetensors | 0.8.0 | Apache Software License |
| scikit-image | 0.26.0 | BSD-3-Clause |
| scikit_build_core | 1.2.0 | Apache-2.0 |
| scipy | 1.17.1 | BSD License |
| sympy | 1.14.0 | BSD |
| tifffile | 2026.3.3 | BSD-3-Clause |
| tokenizers | 0.14.1 | Apache Software License |
| torch | 2.2.2+cpu | BSD-3 |
| torchmcubes | 0.1.0 | MPL-2.0 |
| tqdm | 4.70.1 | MPL-2.0 AND MIT |
| transformers | 4.35.0 | Apache 2.0 License |
| trimesh | 4.0.5 | The MIT License (MIT) |
| typing_extensions | 4.16.0 | PSF-2.0 |
| urllib3 | 2.8.0 | MIT |
| xatlas | 0.0.9 | MIT License |
