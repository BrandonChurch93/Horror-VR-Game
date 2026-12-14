# Horror VR Game: open picture-to-3D models, compared (job 3, preparation only)

Creature builder, Dec 14, 2026, read between 7:55 AM and 8:10 AM MT.

Nothing was installed, no weights were downloaded and nothing was run. What was read: each project's README and licence file on GitHub, each model's record on Hugging Face (licence tag, access, file sizes), one example script and two issue threads. Every fact in the tables is STATED by the address beside it. The only thing MEASURED is my own machine.

## My machine, MEASURED

- 4 processor cores, 7 GB of memory (4 GB free at the time), no graphics card (`nvidia-smi` is absent), 12 GB of disk free.
- Linux.

## The short of it

The brief's rule for the licence: use in a published video and on a public site must be clearly allowed; if unclear, the model is out.

- In by that rule, and able to run without a graphics card by its makers' word: TripoSR alone. It takes one picture, so it would use the front view only. Its name is close to Tripo's because Tripo AI made it with Stability AI; it is an open MIT model with open weights, not the subscription service.
- In by that rule, but needing an NVIDIA card: TripoSG (8 GB), Hi3DGen (card memory not stated) and Direct3D-S2 (10 GB to 24 GB). All three give the shape without a texture.
- The only model read that takes exactly our three views is Hunyuan3D-2mv: a front, a left and a back picture (its example script names them so; our true side is the creature's left). It is out by the rule: its licence does not apply in the European Union, the United Kingdom and South Korea and forbids showing what the model gives outside the rest of the world, and a public site is seen there.
- TRELLIS also takes several pictures (its README: done without a model trained for it, "may not give the best results"). Its own code and weights are MIT, but it installs parts whose licences allow non-commercial use only (nvdiffrast, diffoctreerast). Unclear, so out, unless a mesh can be made without those parts; that would have to be read in its code.
- Out or unclear as well: Stable Fast 3D and SPAR3D (a licence with a revenue limit and a duty to register, and the weights ask for an account and a token, which the brief does not allow); Hunyuan3D-2, 2mini and 2.1 (as 2mv); TRELLIS.2, InstantMesh and Step1X-3D (each installs nvdiffrast); SAM 3D Objects (Meta's own licence, not read to the end, weights on manual approval); Unique3D (no licence stated for its weights where I read).
- The time on my machine is UNKNOWN for every model: no source states one for a machine like mine, and nothing was run.

## The table

Sizes of weights are the sums of the files listed by Hugging Face for the model's record; a record often holds several variants, and one run needs one of them.

| Model | Takes | Code: where, licence | Weights: where, licence, access, size | Memory STATED | Gives | Without a graphics card |
| --- | --- | --- | --- | --- | --- | --- |
| TripoSR | one picture | github.com/VAST-AI-Research/TripoSR; MIT ("Copyright (c) 2024 Tripo AI & Stability AI") | huggingface.co/stabilityai/TripoSR; MIT (the README: the MIT licence "includes the source code, pretrained models"); open; 1.68 GB | "about 6GB VRAM for a single image" | a mesh (obj or glb) with vertex colours, or a baked texture | Yes, STATED: `--device` "will fallback to 'cpu'" (run.py), and the makers' answer in issue 13. Time not stated by the source |
| TripoSG | one picture | github.com/VAST-AI-Research/TripoSG; MIT | huggingface.co/VAST-AI/TripoSG; MIT; open; 7.95 GB (largest file 5.76 GB). Also fetches briaai/RMBG-1.4, whose licence I did not read | "CUDA-enabled GPU with at least 8GB VRAM" | the shape only (glb, with a face count to ask for); no texture named | Not stated; the README names a CUDA card as required |
| Stable Fast 3D | one picture | github.com/Stability-AI/stable-fast-3d; Stability AI Community License (July 5, 2024) | huggingface.co/stabilityai/stable-fast-3d; the same licence; gated (login and access token); 4.03 GB | "about 6GB VRAM for a single image" | a glb with a texture and material values; remeshing to triangles or quads with a target count | Yes, STATED: "CPU backend will automatically be used if no GPU is detected". Time not stated |
| SPAR3D | one picture | github.com/Stability-AI/stable-point-aware-3d; the same Stability licence | huggingface.co/stabilityai/stable-point-aware-3d; the same; gated; 7.33 GB | 10.5 GB of card memory, about 7 GB in its low mode | a glb with a texture; a point cloud that can be edited before the mesh is made | Yes, STATED, with "Note that this will be really slow" |
| TRELLIS | one picture, or several (`example_multi_image.py`) | github.com/microsoft/TRELLIS; MIT, with parts under other licences: diffoctreerast, a changed FlexiCubes; its setup also installs kaolin and nvdiffrast | huggingface.co/microsoft/TRELLIS-image-large; MIT; open; 3.30 GB | "An NVIDIA GPU with at least 16GB of memory is necessary"; tested on Linux only | 3D Gaussians, a radiance field, a mesh; a glb with a texture | Not stated |
| TRELLIS.2 | one picture | github.com/microsoft/TRELLIS.2; MIT, with nvdiffrast and nvdiffrec under their own licences | huggingface.co/microsoft/TRELLIS.2-4B; MIT; open; 16.24 GB | "An NVIDIA GPU with at least 24GB of memory is necessary"; Linux only | a glb with full material maps | Not stated |
| Hunyuan3D-2mv | three views: front, left, back (`examples/shape_gen_multiview.py`) | github.com/Tencent-Hunyuan/Hunyuan3D-2; Tencent Hunyuan 3D 2.0 Community License (Jan 21, 2025) | huggingface.co/tencent/Hunyuan3D-2mv; the same licence; open; 29.58 GB for three variants, one variant's model file 4.93 GB | "6 GB VRAM for shape generation and 16 GB for shape and texture"; a low-memory mode; "supports Macos, Windows, Linux" | the shape (glb or obj); the texture from the separate paint model in huggingface.co/tencent/Hunyuan3D-2 | The shape only, STATED in issue 53 of the repository by a user: "took a very long time" on a Ryzen 5 5500. The texture needs a CUDA part (same thread) |
| Hunyuan3D-2, 2mini | one picture | as above | huggingface.co/tencent/Hunyuan3D-2 (74.89 GB, all variants and the paint models); huggingface.co/tencent/Hunyuan3D-2mini (25.26 GB; one model file 3.82 GB); the same licence; open | as above | shape and texture | as above |
| Hunyuan3D-2.1 | one picture | github.com/Tencent-Hunyuan/Hunyuan3D-2.1; Tencent Hunyuan 3D 2.1 Community License (June 13, 2025) | huggingface.co/tencent/Hunyuan3D-2.1; the same; open; 14.91 GB | "10 GB VRAM for shape generation, 21GB for texture generation and 29GB for shape and texture" | shape and a texture with material maps | Not stated by the source |
| InstantMesh | one picture; it makes six views of its own from it (`--view 4` or `6`) | github.com/TencentARC/InstantMesh; Apache-2.0 | huggingface.co/TencentARC/InstantMesh; Apache-2.0; open; 7.27 GB (four variants and a view model) | not stated in the README | a mesh (obj), with a texture map on request | No: `run.py` sets the device to CUDA |
| Step1X-3D | one picture (several views are on its to-do list) | github.com/stepfun-ai/Step1X-3D; Apache-2.0; its texture baker reuses two tools of Hunyuan3D 2.0 | huggingface.co/stepfun-ai/Step1X-3D; Apache-2.0; open; 19.64 GB | 27 GB to 29 GB of card memory, 152 seconds for 50 steps | the shape (glb) and a texture | Not stated |
| Hi3DGen (Stable3DGen) | one picture | github.com/Stable-X/Stable3DGen; MIT; the README says the NVIDIA libraries of TRELLIS were removed "to ensure this adapted version can be used commercially" | huggingface.co/Stable-X/trellis-normal-v0-1; MIT; open; 2.65 GB | not stated in the README | the shape, no texture named | Not stated |
| Direct3D-S2 | one picture | github.com/DreamTechAI/Direct3D-S2; MIT | huggingface.co/wushuang98/Direct3D-S2; MIT; open; 8.51 GB | "512 resolution requires at least 10GB of VRAM, and 1024 resolution needs around 24GB"; Ubuntu 22.04 | the shape (obj), no texture named | Not stated |
| SAM 3D Objects | one picture and a mask of the object | github.com/facebookresearch/sam-3d-objects; SAM License (Nov 19, 2025), for code and checkpoints | huggingface.co/facebook/sam-3d-objects; the same; gated (manual approval); 13.17 GB | not in the README (its setup page was not read) | shape, texture and pose of an object in a photograph | Not stated |
| Unique3D | one picture, front view, at rest | github.com/AiuniAI/Unique3D; MIT | in a Hugging Face Space (huggingface.co/spaces/Wuvin/Unique3D/tree/main/ckpt) or a university cloud drive; licence of the weights not stated where I read; size not read | not stated in the README | a mesh with a texture, "in 30 seconds" | Not stated |

## Triangle counts, as far as STATED

- TripoSR: no count is stated. The mesh comes from a grid of 256 cells a side by default (`--mc-resolution`, run.py).
- TripoSG: a count can be asked for (`--faces 5000` in the README's example).
- Stable Fast 3D and SPAR3D: a target count of vertices (SPAR3D: or faces) can be asked for with the remesher; "not a hard constraint".
- TRELLIS: the export removes a share of the triangles (`simplify=0.95` in the README's example).
- The others: no count is stated in what I read.

## The licences, the lines that matter

- MIT and Apache-2.0 (TripoSR, TripoSG, TRELLIS, TRELLIS.2, InstantMesh, Step1X-3D, Hi3DGen, Direct3D-S2, the code of Unique3D): use, change and sale are allowed; the notice must be kept.
- The parts some of them install, each read at its licence file: nvdiffrast is under the "Nvidia Source Code License (1-Way Commercial)", which says the work "may be used or intended for use non-commercially" (https://github.com/NVlabs/nvdiffrast/blob/main/LICENSE.txt). nvdiffrec says the same and adds: "non-commercially" means for research or evaluation purposes only (https://github.com/NVlabs/nvdiffrec/blob/main/LICENSE.txt). diffoctreerast: "THE USER CANNOT USE, EXPLOIT OR DISTRIBUTE THE SOFTWARE FOR COMMERCIAL PURPOSES" (https://github.com/JeffreyXiang/diffoctreerast/blob/master/LICENSE). kaolin and FlexiCubes are Apache-2.0.
- Which install them, by their `requirements.txt` or setup line: TRELLIS (nvdiffrast, diffoctreerast, kaolin), TRELLIS.2 (nvdiffrast, nvdiffrec), InstantMesh (nvdiffrast), Step1X-3D (nvdiffrast). Not named in the `requirements.txt` of TripoSR, TripoSG, Stable Fast 3D or Hunyuan3D-2. Hi3DGen's README says it removed them "to ensure this adapted version can be used commercially". Whether the project counts as commercial is not mine to say; by the brief's rule, unclear is out.
- Stability AI Community License (Stable Fast 3D, SPAR3D), https://github.com/Stability-AI/stable-fast-3d/blob/main/LICENSE.md: free for research, non-commercial use and commercial use by those with less than USD 1,000,000 of yearly revenue, counted with affiliates; commercial use must be registered with Stability AI; "You own any outputs generated from the Models".
- Tencent Hunyuan 3D 2.0 and 2.1 Community License, https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE: "THIS LICENSE AGREEMENT DOES NOT APPLY IN THE EUROPEAN UNION, UNITED KINGDOM AND SOUTH KOREA"; "You must not use, reproduce, modify, distribute, or display the Tencent Hunyuan 3D 2.0 Works, Output or results ... outside the Territory"; a licensee with more than 1 million monthly users must ask Tencent; what the model gives must not be used to improve another AI model; "Tencent claims no rights in Outputs You generate".
- SAM License (SAM 3D Objects), https://github.com/facebookresearch/sam-3d-objects/blob/main/LICENSE: Meta's own licence for code and checkpoints, with limits on military and trade-controlled uses. I read its headings and the lines on use, not every clause; so it is unclear, and out.

## In or out by the brief's licence rule

| Model | Rule | Why |
| --- | --- | --- |
| TripoSR | in | MIT for code and weights, STATED by the README and the licence file; no part with another licence in its requirements |
| TripoSG | in | MIT for code and weights. It also fetches a background remover (briaai/RMBG-1.4) whose licence I did not read; the background can be cut another way |
| Hi3DGen | in | MIT for code and weights; the NVIDIA parts removed, by its README. I found no `requirements.txt` at the top of its repository, so its installed parts were not read |
| Direct3D-S2 | in | MIT for code and weights. I found no `requirements.txt` at the top of its repository, so its installed parts were not read |
| TRELLIS | unclear, so out | MIT, but installs nvdiffrast and diffoctreerast (non-commercial) |
| TRELLIS.2 | unclear, so out | MIT, but installs nvdiffrast and nvdiffrec (non-commercial) |
| InstantMesh | unclear, so out | Apache-2.0, but installs nvdiffrast |
| Step1X-3D | unclear, so out | Apache-2.0, but installs nvdiffrast and reuses two tools of Hunyuan3D 2.0 |
| Stable Fast 3D, SPAR3D | unclear, so out | revenue limit and registration; gated weights |
| Hunyuan3D-2, 2mv, 2mini, 2.1 | out | the territory line |
| SAM 3D Objects | unclear, so out | own licence, not read to the end; gated |
| Unique3D | unclear, so out | no licence stated for the weights where I read |

"In" here is my reading of the licence texts against the brief's rule. It is not legal advice.

## What is not in this file

- No time for my machine: no source states one for four cores and no card, and nothing was run. Pages of third parties give 30 seconds to "minutes" for TripoSR on a processor (agentbus.sh, nexgpu.net, a README at github.com/datasci4fun/roguelike-dungeon-crawler); they are not the makers', name other machines, and I read only the search excerpts of them.
- No judgement of quality: I looked at no result of any model.
- The memory a run needs on a processor is stated by none of the sources; the table gives card memory. My machine has 7 GB. TripoSR's weights are 1.68 GB; every other record read holds 2.65 GB or more in all. Whether any of them fits is UNKNOWN until tried.
- The space the programs themselves need (PyTorch and the rest) was not read.
- Models I did not read: CraftsMan3D (the address I tried gave "Not Found"), Wonder3D, CRM, LGM, OpenLRM, Era3D, PartCrafter.

## If a run is allowed later

1. TripoSR on the processor of my machine, from the front view: the only model that is in by the licence rule and that its makers say runs without a card. The side and the back view would serve to check the mesh, not to make it.
2. If the three views are to go into the model itself, the choice read here is Hunyuan3D-2mv, and it is out by the licence rule as the brief words it. That is a point for Brandon: either the rule stands and the mesh comes from one view, or another way for step 2 is taken.
3. TripoSG, Hi3DGen and Direct3D-S2 are in by the rule and need an NVIDIA card. My machine has none, and the brief allows no cloud card.

## Addresses read

- GitHub, README and licence file of each: VAST-AI-Research/TripoSR, VAST-AI-Research/TripoSG, Stability-AI/stable-fast-3d, Stability-AI/stable-point-aware-3d, microsoft/TRELLIS, microsoft/TRELLIS.2, Tencent-Hunyuan/Hunyuan3D-2, Tencent-Hunyuan/Hunyuan3D-2.1, TencentARC/InstantMesh, stepfun-ai/Step1X-3D, Stable-X/Stable3DGen, DreamTechAI/Direct3D-S2, facebookresearch/sam-3d-objects, AiuniAI/Unique3D (each under https://github.com/).
- Licence files of installed parts: NVlabs/nvdiffrast, NVlabs/nvdiffrec, JeffreyXiang/diffoctreerast, NVIDIAGameWorks/kaolin, nv-tlabs/FlexiCubes (each under https://github.com/). The `requirements.txt` of TripoSR, TripoSG, InstantMesh, Step1X-3D, Stable Fast 3D and Hunyuan3D-2.
- Scripts: https://github.com/VAST-AI-Research/TripoSR/blob/main/run.py, https://github.com/Stability-AI/stable-fast-3d/blob/main/run.py, https://github.com/TencentARC/InstantMesh/blob/main/run.py, https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/examples/shape_gen_multiview.py.
- Issue threads: https://github.com/VAST-AI-Research/TripoSR/issues/13, https://github.com/Tencent-Hunyuan/Hunyuan3D-2/issues/53.
- Hugging Face records (licence tag, access, file sizes), each under https://huggingface.co/: stabilityai/TripoSR, VAST-AI/TripoSG, stabilityai/stable-fast-3d, stabilityai/stable-point-aware-3d, microsoft/TRELLIS-image-large, microsoft/TRELLIS.2-4B, tencent/Hunyuan3D-2, tencent/Hunyuan3D-2mv, tencent/Hunyuan3D-2mini, tencent/Hunyuan3D-2.1, TencentARC/InstantMesh, stepfun-ai/Step1X-3D, Stable-X/trellis-normal-v0-1, wushuang98/Direct3D-S2, facebook/sam-3d-objects.
