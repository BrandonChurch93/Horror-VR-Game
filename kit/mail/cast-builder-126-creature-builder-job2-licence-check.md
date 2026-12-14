# Creature builder: job 2, the licence check of the mounted skeleton (step 1 only)

Written 8:14 AM MT, Dec 14, 2026. Begun 8:11 AM MT, expected 15 minutes. Everything below is STATED by the page named, read today, unless it says MEASURED.

No mesh was made and no scan file was fetched. Three small record files were read and are kept in `out/work/job2/` (not committed): `document.json` (22,436 bytes, the viewer's scene record), `files.json` (the list of files), `info.txt` (1,465 bytes, the source's own metadata sheet).

## The result

The 3D files of the mount are **CC0 (public domain) at the source**. Clear by four readings that agree, and one line that reads otherwise and is explained below.

| # | Where read | What it says |
| --- | --- | --- |
| 1 | The Smithsonian's record page of the object, the block of the 3D package 341c96cd-f967-4540-8ed1-d3fc56d31f12: https://www.si.edu/object/mammuthus-primigenius-blumbach:nmnhpaleobiology_3447777 | The block is marked open access and carries the CC0 mark. Text: "This media file is in the public domain (free of copyright restrictions). You can copy, modify, and distribute this work without contacting the Smithsonian. For more information and to review the 3D disclaimer, visit the Smithsonian's Terms of Use page." The download list sits in the same block. "Metadata Usage: CC0". |
| 2 | The source's metadata sheet for the 3D scene: https://edan.si.edu/content/si:edan:3d_package:341c96cd-f967-4540-8ed1-d3fc56d31f12/info.txt | "Media Usage: CC0", then the same sentence as in line 1. "Metadata Usage: CC0". |
| 3 | The Smithsonian's Terms of Use, part 2a: https://www.si.edu/termsofuse | "Content marked with the Creative Commons Zero icon is made available under the Creative Commons Zero (CC0) license. This Content is not protected by copyright and may be used for commercial and noncommercial purposes without fee or copyright restriction". It adds that the mark speaks of copyright only and that rights of third parties are not promised away. |
| 4 | The Smithsonian's Open Access questions page: https://www.si.edu/openaccess/faq | 3D models are named as part of Open Access; "you may use Smithsonian Open Access assets designated as CC0 for commercial purposes without any attribution, permission, or fee". Credit is asked for as a courtesy, not as a duty. The Smithsonian's name and marks are not part of the release. |

The address the brief gave (https://3d.si.edu/object/3d/mammuthus-primigenius-blumbach:341c96cd-f967-4540-8ed1-d3fc56d31f12): a direct read at 8:12 AM MT came back as the Smithsonian's "site temporarily unavailable" page (MEASURED: 24,705 bytes, then status 403 on a second try). A stored copy of that page, read through the fetch tool, shows "Metadata Usage: CC0" and "This image is in the public domain (free of copyright restrictions)". Lines 1 and 2 above are the same institution's live pages for the same package.

## The one line that reads otherwise

The viewer's scene record (https://3d-api.si.edu/content/document/3d_package:341c96cd-f967-4540-8ed1-d3fc56d31f12/document.json) has, in its header, `"copyright": "(c) Smithsonian Institution. All rights reserved."`, and carries an older copy of the collection record (last modified Dec 20, 2018, before Open Access began in February 2020) in which three photographs of the specimen and the metadata are marked "Usage conditions apply".

How I read it: the header is the fixed header of the viewer's scene file, and the old copy speaks of photographs and of the record as it stood in 2018, not of the 3D files. The record page and the metadata sheet, both dated Sep 3, 2026, say CC0 for the media file itself. I take the 3D files as clearly CC0. If the lead reads this line as a doubt, it is the lead's to rule; nothing has been fetched.

The three photographs of the specimen are a different matter and are not used.

## The two copies the brief names (opened now)

| Copy | Address | Licence there | Size |
| --- | --- | --- | --- |
| Wikimedia Commons, STL | https://commons.wikimedia.org/wiki/File:Woolly-mammoth-150k_(Smithsonian_Institution).stl | CC0 ("Creative Commons Zero, Public Domain Dedication"; attribution required: false) | 5,000,084 bytes; SHA-1 26b88f761d2ab40b977b76cdcb6522d3d4c07c14; uploaded Aug 14, 2023 by a Commons user, not by the Smithsonian; no surface colour (STL) |
| Sketchfab, the Smithsonian's own account | https://sketchfab.com/3d-models/mammuthus-primigenius-blumbach-229976b3db4646b39c44e57a7e3d8744 | "CC0 Public Domain", "Credit is not mandatory. Commercial use is allowed." | 149,999 faces, 74,578 vertices; a download there asks for an account, so it is not a way for us |

## The files the source offers

From the list at https://3d-api.si.edu/api/v1.0/content/file/search?q=341c96cd-f967-4540-8ed1-d3fc56d31f12 and the download list of the record page. No file below was fetched. The source gives sizes but no hashes; the fetch script would lock its own SHA-256 at the first fetch and refuse any other file after that.

| File (under https://3d-api.si.edu/content/document/3d_package:341c96cd-f967-4540-8ed1-d3fc56d31f12/resources/) | Kind | Bytes |
| --- | --- | --- |
| woolly-mammoth-100k-4096_std.glb | low resolution, GLB, 100,000 faces, picture 4,096 | 8,136,248 |
| woolly-mammoth-100k-4096_std_draco.glb | the same, packed | 4,994,264 |
| woolly-mammoth-100k-4096-gltf_std.zip | the same, glTF | 6,843,350 |
| woolly-mammoth-100k-4096-obj_std.zip | the same, OBJ | 7,201,574 |
| woolly-mammoth-full_resolution-obj_std.zip | full resolution, OBJ | 646,029,560 |
| woolly-mammoth-150k.usdz | for Apple devices | 3,815,521 |

The record page says of each: "scale in m". The viewer also has 150,000-face copies (packed GLB, pictures 1,024 to 4,096; 986,452 to 4,968,208 bytes).

Which one to fetch is for the next step of job 2. My plan: the 100,000-face GLB first (8,136,248 bytes); the full-resolution file only if ribs and tusks come out too coarse in the Film copy, and it stays out of git either way (it is over 50 MB).

## The real size of the mount

Not stated in words on any page read. The viewer's scene record gives the model's box in millimetres: 1,920.9 by 5,079.9 by 3,444.9 (STATED by the record). Which of the three is length, height and width is UNKNOWN until the file is opened; the record also turns the model by a quarter turn about one axis. No factor is named here: it would be a guess.

Other facts of the record: USNM V23792; collected 1952, Alaska, collector "Otto (?) Geist"; "Skeleton. Complete Skeleton. Mounted; Updated"; an older note says "Specimen Count: 2".

## The line for ASSETS.md (proposed; not committed yet)

It goes in before the fetch, in the bundle of job 2:

```
| `assets/src/statues/mammoth.glb` (not committed; fetched by `pipeline/assets/smithsonian.mjs`, size and hash in `pipeline/assets/statues.json` or a file beside it) | Mounted skeleton of a woolly mammoth, Mammuthus primigenius (Blumbach), USNM V23792, National Museum of Natural History (for the dais of the Great Hall) | [Smithsonian: 3D package 341c96cd-f967-4540-8ed1-d3fc56d31f12](https://www.si.edu/object/mammuthus-primigenius-blumbach:nmnhpaleobiology_3447777), file `woolly-mammoth-100k-4096_std.glb` | CC0 ("This media file is in the public domain (free of copyright restrictions)", read at the source Dec 14, 2026). Credit is not required; given as a courtesy: Smithsonian Institution. The Smithsonian's name and marks are not used. | Dec 14, 2026 |
```

## Time

Expected 15 minutes; begun 8:11 AM MT, done 8:14 AM MT, with mail 226 read in between.
