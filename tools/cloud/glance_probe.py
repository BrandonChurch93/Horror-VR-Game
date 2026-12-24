"""R645–673. Sealed games. One detached call, no public endpoint or audio.
Stop on a failure of the card, player display or GL readback. Each completed
visit is committed separately, including full-resolution diagnostic deltas.
"""
from hashlib import sha256
import json
import os
from pathlib import Path
import modal

# The trial uses its own mount, never the installed game's output directory.
# Check the requested name again at both entry points before writing anything.
run = os.environ.get("HORROR_XR_CHECK", "glance492")
destinations = {
    "glance492": ("job-horror-vr-glance", "horror-vr-glance-492"),
    "ink493": ("job-horror-vr-ink", "horror-vr-ink-493"),
    "rail494": ("job-horror-vr-rail", "horror-vr-rail-494"),
    "focus495": ("job-horror-vr-focus", "horror-vr-focus-495"),
    "hunt496": ("job-horror-vr-hunt", "horror-vr-hunt-496"),
    "stride497": ("job-horror-vr-stride", "horror-vr-stride-497"),
    "coat498": ("job-horror-vr-coat", "horror-vr-coat-498"),
    "drape499": ("job-horror-vr-drape", "horror-vr-drape-499"),
    "impact500": ("job-horror-vr-impact", "horror-vr-impact-500"),
    "slip501": ("job-horror-vr-slip", "horror-vr-slip-501"),
    "veil502": ("job-horror-vr-veil", "horror-vr-veil-502"),
    "flood503": ("job-horror-vr-flood", "horror-vr-flood-503"),
    "refuge504": ("job-horror-vr-refuge", "horror-vr-refuge-504"),
    "shroud505": ("job-horror-vr-shroud", "horror-vr-shroud-505"),
    "relay506": ("job-horror-vr-relay", "horror-vr-relay-506"),
    "glass507": ("job-horror-vr-glass", "horror-vr-glass-507"),
    "portico508": ("job-horror-vr-portico", "horror-vr-portico-508"),
    "daybreak509": ("job-horror-vr-daybreak", "horror-vr-daybreak-509"),
    "folio510": ("job-horror-vr-folio", "horror-vr-folio-510"),
    "parallax511": ("job-horror-vr-parallax", "horror-vr-parallax-511"),
    "stoop512": ("job-horror-vr-stoop", "horror-vr-stoop-512"),
    "shrine513": ("job-horror-vr-shrine", "horror-vr-shrine-513"),
    "threshold514": ("job-horror-vr-threshold", "horror-vr-threshold-514"),
    "jamb515": ("job-horror-vr-jamb", "horror-vr-jamb-515"),
    "lattice516": ("job-horror-vr-lattice", "horror-vr-lattice-516"),
    "fuse517": ("job-horror-vr-fuse", "horror-vr-fuse-517"),
    "flue518": ("job-horror-vr-flue", "horror-vr-flue-518"),
    "chiller519": ("job-horror-vr-chiller", "horror-vr-chiller-519"),
    "spill520": ("job-horror-vr-spill", "horror-vr-spill-520"),
}
job, name = destinations[run]
trial = run != "glance492"
stride = run == "stride497"
veil = run == "veil502"
flood = run == "flood503"
refuge = run == "refuge504"
shroud = run == "shroud505"
relay = run == "relay506"
glass = run == "glass507"
portico = run == "portico508"
folio = run == "folio510"
stoop = run == "stoop512"
shrine = run == "shrine513"
threshold = run == "threshold514"
jamb = run == "jamb515"
fuse = run == "fuse517"
flue = run == "flue518"
chiller = run == "chiller519"
spill = run == "spill520"
lattice = run == "lattice516" or fuse or flue or chiller or spill
parallax = run == "parallax511" or stoop
daybreak = run == "daybreak509" or folio or parallax or shrine or threshold or jamb
slip = run == "slip501" or veil
impact = run == "impact500"
drape = run == "drape499"
coat = run == "coat498" or drape or impact
paired = run == "focus495" or stride or coat or shroud or glass or folio or threshold or jamb
chase = run == "hunt496" or stride or coat or slip or shroud
app = modal.App(job)
volume = modal.Volume.from_name(name, create_if_missing=True)
folder = Path("out/work") / (run + "-stage")
driver = "954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844"


def verified(seal, root):
    doc = json.loads(seal)
    assert set(doc) == ({"game", "old"} if paired else {"game"}) and root.resolve() == root
    if chiller or spill:
        assert doc["game"]["summary"]["game"] == "33f1b91360ae041a4860302f910ad46532788985"
        assert doc["game"]["summary"]["tree"] == "05adbe3bb7e1c59ea2122dc3a985e2ff09909e04"
        assert doc["game"]["summary"]["manifest"] == "c76d76af5b79322fc1aa34ef33075bc4b546c472a200dcee99268623543c8a62"
    elif lattice:
        assert doc["game"]["summary"]["game"] == "4fba1ddfbad12b6c7bd16346b87737934d281e48"
        assert doc["game"]["summary"]["manifest"] == "2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f"
    elif stoop or shrine:
        assert doc["game"]["summary"]["game"] == "1e3f521ee0d002ef647d46b7a566087bfe79f9d5"
        assert doc["game"]["summary"]["manifest"] == "e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3"
    elif parallax:
        assert doc["game"]["summary"]["game"] == "d97697293451c16bdeada28d222782673ca4d8fb"
        assert doc["game"]["summary"]["manifest"] == "5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9"
    if portico or run == "daybreak509":
        assert doc["game"]["summary"]["game"] == "da3dbcd4b1168befa57a5d65c0e06099e1c55837"
        assert doc["game"]["summary"]["manifest"] == "ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca"
    if relay:
        assert doc["game"]["summary"]["game"] == "a5f56aa1f0fb20e343b3d86032b6e30066597c2d"
        assert doc["game"]["summary"]["manifest"] == "74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c"
    if slip or flood or refuge:
        assert doc["game"]["summary"]["game"] == "9b1e0e6375258ff765344459ca96b6fbe2dfdfc0"
        assert doc["game"]["summary"]["manifest"] == "cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f"
    if paired:
        old = doc["old"]["summary"]
        if jamb:
            assert doc["game"]["summary"]["game"] == "4fba1ddfbad12b6c7bd16346b87737934d281e48"
            assert doc["game"]["summary"]["manifest"] == "2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f"
            assert old["game"] == "1863b3e33fb48ca0385e12bf7f40ece9888bad67"
            assert old["manifest"] == "a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63"
        elif threshold:
            assert doc["game"]["summary"]["game"] == "1863b3e33fb48ca0385e12bf7f40ece9888bad67"
            assert doc["game"]["summary"]["manifest"] == "a99cdc19ae59589e0f4b1b14dda7f76df0d60118a28bdcedc53a9a4bf9fbcb63"
            assert old["game"] == "1e3f521ee0d002ef647d46b7a566087bfe79f9d5"
            assert old["manifest"] == "e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3"
        elif folio:
            assert doc["game"]["summary"]["game"] == "d97697293451c16bdeada28d222782673ca4d8fb"
            assert doc["game"]["summary"]["manifest"] == "5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9"
            assert old["game"] == "da3dbcd4b1168befa57a5d65c0e06099e1c55837"
            assert old["manifest"] == "ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca"
        elif glass:
            assert doc["game"]["summary"]["game"] == "da3dbcd4b1168befa57a5d65c0e06099e1c55837"
            assert doc["game"]["summary"]["manifest"] == "ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca"
            assert old["game"] == "a5f56aa1f0fb20e343b3d86032b6e30066597c2d"
            assert old["manifest"] == "74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c"
        elif shroud:
            assert doc["game"]["summary"]["game"] == "a5f56aa1f0fb20e343b3d86032b6e30066597c2d"
            assert doc["game"]["summary"]["manifest"] == "74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c"
            assert old["game"] == "9b1e0e6375258ff765344459ca96b6fbe2dfdfc0"
            assert old["manifest"] == "cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f"
        elif impact:
            assert doc["game"]["summary"]["game"] == "9b1e0e6375258ff765344459ca96b6fbe2dfdfc0"
            assert doc["game"]["summary"]["manifest"] == "cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f"
            assert old["game"] == "cd5c423d4b609d2d4312d95a6908b4c5e4896cde"
            assert old["manifest"] == "3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af"
        elif drape:
            assert doc["game"]["summary"]["game"] == "cd5c423d4b609d2d4312d95a6908b4c5e4896cde"
            assert doc["game"]["summary"]["manifest"] == "3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af"
            assert old["game"] == "532231b90a811ee03efe9712913ad5e2ee7f4452"
            assert old["manifest"] == "39ee0fbc4b7d99a1f41d13cc63caab962173fe2494a7908a3ec718086a14d652"
        elif coat:
            assert old["game"] == "fc787920007ec57d7235a2b499d0cb0d387a3215"
            assert old["manifest"] == "6bfe033a6a8ec1c6bb41f56948ecfa8a9a36e934b5b186b94ed6b02fcde1f67a"
            assert doc["game"]["summary"]["game"] == "532231b90a811ee03efe9712913ad5e2ee7f4452"
            assert doc["game"]["summary"]["manifest"] == "39ee0fbc4b7d99a1f41d13cc63caab962173fe2494a7908a3ec718086a14d652"
        elif stride:
            assert old["game"] == "82c96802666ec059e19caafeb5dc7e7aeef6cf25"
            assert old["manifest"] == "b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9"
            assert doc["game"]["summary"]["game"] == "fc787920007ec57d7235a2b499d0cb0d387a3215"
        else:
            assert old["game"] == "c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72"
            assert old["manifest"] == "e49e4156668df81a2ee8fa378d6fd98e47e11b598eb27a54e101cdc6a277f247"
        assert old["game"] != doc["game"]["summary"]["game"]
    files = {}
    keys = set()
    for side, rec in doc.items():
        listed = {}
        for key, n, h, t in rec["rows"]:
            own = key in ("index.html", rec["summary"]["asset"])
            f = "old/" + key if side == "old" and own else key
            file = root / f
            assert file.resolve() == file and file.is_relative_to(root) and file.stat().st_size == n
            assert sha256(file.read_bytes()).hexdigest() == h, key
            listed[key] = (f, n, h, t)
            keys.add(f)
        assert len(listed) == len(rec["rows"]) == 135
        files[side] = listed
    assert len(keys) == (137 if paired else 135)
    assert keys == {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    return files


image = (modal.Image.from_registry("mcr.microsoft.com/playwright/python:v1.55.0-noble")
         .apt_install("libvulkan1", "vulkan-tools", "libglvnd0", "libegl1", "libgl1",
                      "libglx0", "libgles2", "libgl1-mesa-dri", "fonts-dejavu-core")
         .pip_install("playwright==1.55.0", "Pillow==11.3.0")
         .env({"NVIDIA_DRIVER_CAPABILITIES": "all", "TZ": "America/Boise", "HORROR_XR_CHECK": run}))
if modal.is_local():
    verified((folder / "site.json").read_bytes(), folder.absolute() / "site")
    image = image.add_local_dir(folder / "site", remote_path="/game")


# One bounded call, with a live read before the long walks.
@app.function(image=image, gpu="T4", cpu=2, memory=6144, timeout=1200 if threshold or jamb else 840 if paired or portico or daybreak else 585,
              max_containers=1, retries=0, allow_pickle=False, volumes={"/proof": volume})
def examine(seal: bytes, iwer: bytes, programs: bytes, pin: str, code: str,
            target: str, manifest: str, selected: str):
    import base64
    import gzip
    import io
    import re
    import os
    import subprocess
    import threading
    import time
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
    from urllib.parse import urlencode, urlsplit
    from PIL import Image, ImageChops
    from playwright.sync_api import sync_playwright

    sha = lambda b: sha256(b).hexdigest()
    assert sha(seal) == pin and sha(programs) == code and sha(iwer) == driver
    doc, tests = json.loads(seal), json.loads(programs)
    ident = doc["game"]["summary"]["game"]
    assert run == selected and ident == target and re.fullmatch("[a-f0-9]{40}", ident)
    assert doc["game"]["summary"]["manifest"] == manifest and re.fullmatch("[a-f0-9]{64}", manifest)
    dest = Path("/proof") / ident
    dest.mkdir()
    entries, payload = {}, {}
    report = {"game": ident, "stage": pin, "programs": code, "ok": False, "entries": entries,
              "volume": name, "receipt": f"/{dest.name}/receipt.json", "passes": []}

    def compact(obj):
        return (json.dumps(obj, separators=(",", ":"), allow_nan=False) + "\n").encode()

    def checkpoint():
        report["returned"] = sorted(payload)
        b = compact(report)
        part = dest / "receipt.next"
        part.write_bytes(b)
        os.replace(part, dest / "receipt.json")
        volume.commit()
        return b

    def store(k, b, send=True):
        if k in entries:
            assert payload[k] == b
            return
        f = dest / k
        f.parent.mkdir(exist_ok=True)
        with f.open("xb") as out:
            out.write(b)
        entries[k] = [len(b), sha(b)]
        if send:
            payload[k] = b

    def png(text):
        assert text.startswith("data:image/png;base64,")
        return base64.b64decode(text.split(",", 1)[1], validate=True)

    def first_check(im, probes, n):
        assert len(probes) == 2 and im.size == (2*n, n)
        for e, probe in enumerate(probes):
            assert probe["eye"] == ("left", "right")[e]
            assert probe["width"] == probe["height"] == n
            image = im.crop((e*n, 0, (e+1)*n, n)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            h, light, total = 2166136261, 0, 0
            for p in image.getdata():
                value = sum(p)
                h = ((h ^ value) * 16777619) & 0xffffffff
                light += int(value > 24)
                total += value
            assert hex(h)[2:] == probe["hash"] and light > 0
            assert abs(total / (n*n) / 3 - probe["mean"]) < 1e-8
            assert abs(light / (n*n) - probe["lit"]) < 1e-8
        lo, hi = im.convert("L").getextrema()
        assert hi - lo > 30
        return [lo, hi]

    try:
        root = Path("/game")
        allow = verified(seal, root)
        cases = ["probe", "rail", "closed", "shelf", "shelfLook", "short", "angled",
                 "left", "tablet", "right", "swap", "beam", "catch"]
        if spill:
            assert code == "8483a20ef8a88ece7f3eaf39c33db6d3d04a5bdd6740819c592cc4eddc1c6615"
            cases = ["probe", "sprint", "later", "shallow", "restore", "walk"]
            for key, end, length, count in (("probe", 4384, 1, 94), ("sprint", 18826, 12, 727),
                                            ("later", 19171, 10, 713), ("shallow", 22403, 5, 842),
                                            ("restore", 22403, 25, 842), ("walk", 20805, 5, 805)):
                p = tests["cases"][key]
                assert p["query"] == dict(mode="live", tier="quest", seed=12, sound=0, xrlight="right")
                assert p["last"] == p["marks"][-1] == end and p["packets"] == count
                assert p["eye"] == 640 and len(p["marks"]) == length
                assert p["caught"] == (key in ("sprint", "later"))
                assert p["marks"].count(end) == (5 if p["caught"] else 1)
                if p["caught"]:
                    assert p["marks"][-6] == end - 1
                if key == "restore":
                    assert {7964, 17476, 17477, 17584, 17610, 17611, 17626, 17671} <= set(p["marks"])
                if key in ("restore", "shallow"):
                    assert {21741, 21981, 22216, 22356, 22403} <= set(p["marks"])
        elif chiller:
            assert code == "ce28aab3595eb14c1a96760c15622142ab7d598f204f26dc42d03f91b85f8981"
            cases = ["probe", "sprint", "wait", "check", "lit", "miss"]
            for key, end, length, count in (("probe", 4384, 1, 94), ("sprint", 7964, 23, 434),
                                            ("wait", 7366, 10, 428), ("check", 7366, 18, 428),
                                            ("lit", 7366, 11, 428), ("miss", 7381, 11, 433)):
                p = tests["cases"][key]
                assert p["query"] == dict(mode="live", tier="quest", seed=12, sound=0, xrlight="right")
                assert p["last"] == p["marks"][-1] == end and p["packets"] == count
                assert p["eye"] == 640 and len(p["marks"]) == length
                assert p["caught"] == (key not in ("sprint", "probe"))
                assert p["marks"].count(end) == (5 if p["caught"] else 1)
                assert p["marks"][0] == (4384 if key == "probe" else 7043)
                if key in ("check", "lit", "miss"):
                    assert {7089, 7119, 7355, 7356} <= set(p["marks"])
                if key == "sprint":
                    assert {7186, 7278, 7279, 7291, 7365, 7366, 7771} <= set(p["marks"])
        elif flue:
            assert code == "75c03791a0b8eba944558d9aba550e3fbf5402def6491d71e6463df5df8c3653"
            cases = ["probe", "sprint", "wait", "check", "lit", "miss"]
            for key, end, length, count in (("probe", 4384, 1, 94), ("sprint", 7186, 21, 376),
                                            ("wait", 8041, 8, 444), ("check", 8041, 31, 444),
                                            ("lit", 7381, 22, 436), ("miss", 7546, 18, 442)):
                p = tests["cases"][key]
                assert p["query"] == dict(mode="live", tier="quest", seed=12, sound=0, xrlight="right")
                assert p["last"] == p["marks"][-1] == end and p["packets"] == count
                assert p["eye"] == 640 and len(p["marks"]) == length
                assert p["caught"] == (key in ("sprint", "lit", "miss"))
                assert p["marks"].count(end) == (9 if p["caught"] else 1)
                assert p["marks"][0] == (4384 if key == "probe" else 7043)
                if key in ("check", "lit", "miss"):
                    assert {7089, 7119, 7345, 7355, 7356} <= set(p["marks"])
                if key in ("check", "wait"):
                    assert {7156, 7171, 7356, 7441, 7816, 8041} <= set(p["marks"])
        elif fuse:
            assert code == "b8268c2bc1879a7edb16addc6bdd0843294af5fec57dbd2602d9339e951502af"
            cases = ["probe", "rush", "hold", "open"]
            for key, end, length, count in (("probe", 4384, 1, 94), ("rush", 5626, 25, 235),
                                            ("hold", 7119, 20, 318), ("open", 7119, 7, 318)):
                p = tests["cases"][key]
                assert p["query"] == dict(mode="live", tier="quest", seed=12, sound=0, xrlight="right")
                assert p["last"] == p["marks"][-1] == end and p["packets"] == count
                assert p["eye"] == 640 and len(p["marks"]) == length and p["caught"] == (key == "rush")
                if key in ("hold", "open"):
                    assert {5221, 6738, 6788, 6898, 6991, 7089, 7119} <= set(p["marks"])
                if key == "rush":
                    assert {5221, 5248, 5249, 5296, 5501, 5566} <= set(p["marks"])
                    assert p["marks"].count(end) == 9
        elif lattice:
            assert code == "03d8da8557a4d0defc86933a8507295413a5dbb16588a54a780b90967deff30a"
            cases = ["probe", "dark", "read", "wait"]
            for key, end, length, count in (("probe", 4384, 1, 94), ("dark", 5221, 64, 181),
                                            ("read", 4891, 27, 173), ("wait", 5221, 15, 181)):
                p = tests["cases"][key]
                assert p["query"] == dict(mode="live", tier="quest", seed=12, sound=0, xrlight="right")
                assert p["last"] == p["marks"][-1] == end and p["packets"] == count
                assert p["eye"] == 640 and len(p["marks"]) == length and p["caught"] == (key == "read")
                if key != "probe":
                    assert {4576, 4756, 4800, 4876, 4891} <= set(p["marks"])
        elif jamb:
            assert code == "a64297f99ecaa8c412082a531a2bd25b3f2ecd05781b6741101c702bc7670d99"
            cases = ["probe"]
            first = tests["cases"]["probe"]
            assert first["marks"] == [7637] and first["last"] == 7637 and first["packets"] == 319
            assert first["query"]["seed"] == 1180 and first["eye"] == 640 and not first["caught"]
            for key, end, length, count in (("early", 41911, 17, 1388), ("miss", 41926, 29, 1403),
                                             ("save", 43186, 25, 1624), ("seen", 41911, 22, 1522)):
                previous = "old" + key.title()
                cases.extend([previous, key])
                p = tests["cases"][key]
                assert p == tests["cases"][previous] and p["query"] == first["query"]
                assert p["eye"] == 640 and p["last"] == end and p["caught"] == (key != "save")
                assert len(p["marks"]) == length and p["packets"] == count
                assert p["marks"][:3] == [41073, 41103, 41149] and p["marks"][-4:] == [end, end, 0, 15]
                assert p["marks"][p["marks"].index(end)-1] == end-1
                if key == "miss":
                    assert p["marks"][8:19] == list(range(41915, 41926))
        elif threshold:
            assert code == "967e3cd7ab2fe9bb6b3b743a766753a1cd0d34c305e895bf33740924b62c3547"
            cases = ["probe"]
            first = tests["cases"]["probe"]
            assert first["marks"] == [7637] and first["last"] == 7637 and first["packets"] == 319
            assert first["query"]["seed"] == 1180 and first["eye"] == 640 and not first["caught"]
            for key, end, length, count in (("early", 41911, 44, 1409), ("miss", 41926, 47, 1424),
                                             ("save", 43186, 45, 1624), ("seen", 41911, 37, 1522)):
                previous = "old" + key.title()
                cases.extend([previous, key])
                p = tests["cases"][key]
                assert p == tests["cases"][previous] and p["query"] == first["query"]
                assert p["eye"] == 640 and p["last"] == end and p["caught"] == (key != "save")
                assert len(p["marks"]) == length and p["packets"] == count
                assert p["marks"][:3] == [41073, 41103, 41149] and p["marks"][-4:] == [end, end, 0, 15]
                assert p["marks"][p["marks"].index(end)-1] == end-1
                if key in ("early", "miss"):
                    assert p["marks"][-32:] == [end-1] + [end]*29 + [0, 15]
        elif folio:
            assert code == "1c0c204821cc52bf03bbeca32407d441de213976ed4bfc557c467c91a8ce3bfa"
            cases = ["probe"]
            first = tests["cases"]["probe"]
            assert first["marks"] == [7637] and first["last"] == 7637 and first["eye"] == 640
            assert first["query"]["seed"] == 1180 and not first["caught"]
            for key, end, length in (("run", 41476, 14), ("near", 42961, 14), ("bull", 43186, 18)):
                previous = "old" + key.title()
                cases.extend([previous, key])
                p = tests["cases"][key]
                assert p == tests["cases"][previous] and p["query"] == first["query"]
                assert p["eye"] == 640 and p["last"] == end and p["caught"] == (key != "bull")
                assert p["marks"] == [41073, 41103, 41149, end-1] + [end]*(length-6) + [0, 15]
        elif daybreak:
            if shrine:
                assert code == "509ccb94170b8df193f78d56b868e898ac19db4fae81bd73859f25c4409d6c43"
                cases = ["probe", "early", "miss", "save", "seen"]
                ends = [7637, 41911, 41926, 43186, 41911]
                assert [len(t["marks"]) for t in tests["cases"].values()] == [1, 23, 26, 45, 37]
                assert [t["packets"] for t in tests["cases"].values()] == [319, 1388, 1403, 1624, 1522]
            elif parallax:
                assert code == "ef076cc974ccccbc44b6025203049b747872da5eeeb6c4d73adf0a115daad24f"
                cases = ["probe", "hold", "sneak", "tomb", "near"]
                ends = [7637, 42091, 41776, 41926, 42961]
                assert sum(len(t["marks"]) for t in tests["cases"].values()) == 89
            else:
                assert code == "0707332311fe6dc685cb01f4a712bd902558f17c1002ef0980f3b0726c7c6329"
                cases = ["probe", "hold", "look", "run", "sneak", "tomb", "near", "bull"]
                ends = [7637, 42091, 42091, 41476, 41776, 41926, 42961, 43186]
            for key, end in zip(cases, ends, strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key not in ("probe", "save" if shrine else "bull")) and p["last"] == end
                if key == "probe":
                    assert p["marks"] == [7637]
                else:
                    assert p["marks"][:3] == [41073, 41103, 41149]
                    assert p["marks"][-4:] == [end, end, 0, 15]
                    assert p["marks"][p["marks"].index(end)-1] == end-1
        elif portico:
            assert code == "a5e522d9a63da49bfb8b6d117b8b514787a2f64e8c0969190acb19cadd435a6f"
            cases = ["probe", "short", "locker", "miss", "dash", "quiet", "early", "secure"]
            ends = [7637, 26656, 32282, 32503, 32791, 34666, 39466, 41149]
            for key, end in zip(cases, ends, strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key in ("short", "dash", "quiet", "early"))
                assert p["last"] == p["marks"][-1] == end
            assert tests["cases"]["probe"]["marks"] == [7637]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 195
        elif glass:
            assert code == "d5369e93e28c466177b99e8e66f1ae359720112299dae059562389e0c8a19074"
            cases = ["probe", "oldRestart", "restart", "motion", "oldMotion", "short", "locker",
                     "open", "soft", "walk", "sprint", "trolley", "shallow"]
            ends = [7637, 21722, 21722, 17882, 17882, 26656, 32282, 10320, 10320, 10230, 9631, 20596, 21722]
            for key, end in zip(cases, ends, strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key in ("sprint", "trolley", "short"))
                assert p["last"] == p["marks"][-1] == end
            for key in ("restart", "motion"):
                assert tests["cases"][key] == tests["cases"]["old"+key.title()]
            assert tests["cases"]["probe"]["marks"] == [7637]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 204
        elif relay:
            assert code == "b00cff88ac8625384e4681e58cacad042c3e5b5b4325846adef2f5854a994df8"
            cases = ["probe", "open", "soft", "walk", "sprint", "trolley", "shallow", "restart"]
            for key, end in zip(cases, [7637, 10320, 10320, 10230, 9631, 20596, 21722, 21722], strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key in ("sprint", "trolley"))
                assert p["last"] == p["marks"][-1] == end
            assert tests["cases"]["probe"]["marks"] == [7637]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 83
        elif shroud:
            assert code == "87c6617009fe66486925d59ad5231b30357042d2a73faf2c68385af63e827b03"
            paths = ["probe", "early", "sprint", "hide", "palm", "flight", "again"]
            cases = list(paths)
            for key, end in zip(paths, [2640, 8611, 8086, 9436, 9436, 2716, 2716], strict=True):
                p = tests["cases"][key]
                old = "old" + key[0].upper() + key[1:]
                assert p == tests["cases"][old]
                assert p["query"]["seed"] == (666 if key == "probe" else 1180) and p["eye"] == 640
                assert p["caught"] == (key in ("early", "sprint", "flight", "again"))
                assert p["last"] == p["marks"][-1] == end
                cases.append(old)
            assert tests["cases"]["probe"]["marks"] == [2640]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 134
        elif refuge:
            assert code == "a3762fed04fdeb7e000c792469e9ff3565725d9a15c3bb10f051e1e6fc21d322"
            cases = ["probe", "sprint", "early", "hide", "palm"]
            for key, end in zip(cases, [7637, 8086, 8611, 9436, 9436], strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key in ("sprint", "early"))
                assert p["last"] == p["marks"][-1] == end and min(p["marks"]) >= 7637
            assert tests["cases"]["probe"]["marks"] == [7637]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 72
        elif flood:
            assert code == "54816f976ee7d117648efd064385021a32d43935a3301d64b0e97c24e2391200"
            cases = ["probe", "run", "back", "walk", "palm"]
            for key, end in zip(cases, [4729, 6766, 6766, 7833, 7833], strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == 1180 and p["eye"] == 640
                assert p["caught"] == (key in ("run", "back"))
                assert p["last"] == p["marks"][-1] == end and min(p["marks"]) >= 4729
            assert tests["cases"]["probe"]["marks"] == [4729]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 52
        elif slip:
            # One installed game. Flight is the unchanged failed sprint,
            # not footage from the other seed or an earlier installation.
            if veil:
                assert code == "168e7c5bf7c445b057d3b53f2f9164c3cae5adec41cbfdb44e127bc23bef59e1"
            else:
                assert code == "629e7fd2130461a00134e13547df4a35228d36b9be041d27f2f15263a42a2d8d"
            cases = ["probe", "flight", "sweep", "escape", "hurry", "search", "palm", "avoid", "lower"]
            ends = [2640, 2716, 3120, 4609, 4021, 3181, 4609, 4609, 4609]
            for key, end in zip(cases, ends, strict=True):
                p = tests["cases"][key]
                assert p["query"]["seed"] == (666 if key == "probe" else 1180)
                assert p["caught"] == (key in ("flight", "hurry", "search"))
                assert p["last"] == p["marks"][-1] == end and p["eye"] == 640
            assert tests["cases"]["probe"]["marks"] == [2640]
            assert sum(len(t["marks"]) for t in tests["cases"].values()) == 95
        elif coat:
            controls = ["probe", "warn", "edgeRight"]
            pursue = ["flight", "gap", "again", "miss", "short", "late", "lunge"]
            watch = ["easyLeft", "easyRight", "rightGap", "patrol", "reverse", "near", "nearReverse", "right",
                     "rightReverse", "rightNear", "rightNearReverse"]
            matched = ["flight", "gap", "again", "empty", "rightGap", "patrol"]
            if impact:
                assert code == "7304be553cb3ea11b44ecc43f66630af22ff3bd5eb3c7ae9c7cb9e228929bdda"
                pursue = ["flight", "again", "lunge", "releaseLeft"]
                watch = ["patrol"]
                matched = pursue + ["empty"] + watch
            elif drape:
                assert code == "670b2e99ec4f694dac912a9fddebc8c2df921dafe377ecdb87169e9b71087441"
                pursue = ["flight", "again", "lunge", "releaseLeft", "releaseRight"]
                watch = ["patrol", "rightNear"]
                matched = pursue + ["empty"] + watch
            cases = controls + pursue + ["empty"] + watch
            for label in matched:
                key = "old" + label[0].upper() + label[1:]
                assert tests["cases"][label] == tests["cases"][key]
                cases.append(key)
            for key in cases:
                label = key[3].lower()+key[4:] if key.startswith("old") else key
                p = tests["cases"][key]
                assert p["query"]["seed"] == (1180 if label in pursue else 621 if label in watch else 666)
                assert p["eye"] == (320 if label == "edgeRight" else 640)
                assert p["caught"] == (label in pursue + ["empty", "warn"])
                if label in pursue:
                    assert p["last"] == 2716
            assert tests["cases"]["probe"]["marks"] == [2640]
        elif chase:
            cases = ["probe", "control", "straight", "look", "reach", "quiet", "warn", "expiry"]
            if stride:
                cases.extend(["slide", "pivot", "mirror"])
            else:
                assert ident == "82c96802666ec059e19caafeb5dc7e7aeef6cf25"
                assert manifest == "b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9"
            assert all(tests["cases"][k]["eye"] == 640 for k in cases)
        if paired and not (coat or shroud or glass or folio or threshold or jamb):
            turns = ["edgeRight", "edgeLeft", "dryRight", "dryLeft"]
            cases.extend(turns)
            assert all(tests["cases"][k]["eye"] == 320 for k in turns)
            paired_labels = ["warn", "slide", "pivot", "mirror"] if stride else turns
            for label in paired_labels:
                key = "old" + label[0].upper() + label[1:]
                cases.append(key)
                assert tests["cases"][label] == tests["cases"][key]
        assert (ident != "03fa13168ff738a2bad1ede7984aa93237279b02") == trial
        assert (manifest != "81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c") == trial
        assert tests["driver"] == driver and list(tests["cases"]) == cases
        listed = {}
        report["host"] = subprocess.check_output(
            ["nvidia-smi", "--query-gpu=name", "--format=csv,noheader"], text=True).strip()
        assert "T4" in report["host"], report["host"]
        seen, errors = [], []
        report["errors"] = errors

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_GET(self):
                key = urlsplit(self.path).path[1:] or "index.html"
                if key == "favicon.ico":
                    self.send_response(204)
                    self.end_headers()
                    return
                if key not in listed:
                    errors.append("Unexpected path " + key[:160])
                    self.send_error(404)
                    return
                f, n, digest, mime = listed[key]
                payload = (root / f).read_bytes()
                assert len(payload) == n and sha(payload) == digest
                seen.append(key)
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(n))
                self.end_headers()
                self.wfile.write(payload)

        with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server, sync_playwright() as pw:
            threading.Thread(target=server.serve_forever, daemon=True).start()
            try:
                flags = ["--enable-gpu", "--use-gl=angle", "--ignore-gpu-blocklist",
                         "--disable-software-rasterizer", "--disable-background-networking",
                         "--disable-component-update", "--disable-default-apps", "--disable-extensions",
                         "--no-first-run", "--disable-dev-shm-usage", "--use-angle=vulkan",
                         "--enable-features=Vulkan", "--disable-vulkan-surface"]
                keys = ("HOME", "PATH", "LD_LIBRARY_PATH", "XDG_RUNTIME_DIR", "TMPDIR", "TZ", "VK_ICD_FILENAMES")
                browser = pw.chromium.launch(channel="chromium", headless=True, args=flags,
                    env={k: os.environ[k] for k in keys if k in os.environ}, timeout=25000)
                report.update(browser=browser.version, flags=flags)
                probe = browser.new_page()
                preflight = probe.evaluate("""() => {
                    const c = document.createElement('canvas'); c.width=c.height=8;
                    const errors=[];
                    c.addEventListener('webglcontextcreationerror',e=>errors.push(e.statusMessage));
                    const g=c.getContext('webgl2',{powerPreference:'high-performance',antialias:false});
                    if(!g)return {errors};
                    const x=g.getExtension('WEBGL_debug_renderer_info');
                    g.clearColor(1,0,1,1);g.clear(g.COLOR_BUFFER_BIT);
                    g.scissor(4,0,4,8);g.enable(g.SCISSOR_TEST);
                    g.clearColor(0,1,0,1);g.clear(g.COLOR_BUFFER_BIT);
                    const a=new Uint8Array(8*8*4);
                    g.readPixels(0,0,8,8,g.RGBA,g.UNSIGNED_BYTE,a);
                    return {name:x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):null,
                      valid:g.getError()===g.NO_ERROR&&!g.isContextLost(),bytes:[...a],errors};
                }""")
                probe.close()
                pixels = preflight.pop("bytes", [])
                report["test"] = preflight
                assert preflight.get("valid"), preflight
                card = preflight["name"] or ""
                assert all(x in card for x in ("Vulkan", "NVIDIA", "T4")), card
                assert not re.search("swiftshader|llvmpipe|softpipe", card, re.I), card
                assert pixels == ([255, 0, 255, 255]*4 + [0, 255, 0, 255]*4)*8
                report["test"]["readback"] = sha(bytes(pixels))
                assert not seen
                origin = f"http://127.0.0.1:{server.server_port}/"
                for mode, p in tests["cases"].items():
                    assert sha(p["code"].encode()) == p["program"]
                    n, query = p["eye"], p["query"]
                    assert n in (320, 640) and query["sound"] == 0 and query["tier"] == "quest"
                    assert query["seed"] in ((12,) if lattice else (1180,) if flood or refuge or relay or glass or portico or daybreak else (666, 1180) if slip or shroud else (621, 666, 1180) if coat else (666,))
                    label = mode
                    report["active"] = label
                    print("Starting", label, flush=True)
                    side = "old" if mode.startswith("old") else "game"
                    summary = doc[side]["summary"]
                    listed = allow[side]
                    seen.clear()
                    page = browser.new_page(viewport={"width": n*2, "height": n},
                                            device_scale_factor=1, service_workers="block")
                    page.add_init_script(script=iwer.decode()+"\n"+tests["init"])
                    page.on("pageerror", lambda e: errors.append(str(e)[:320]))
                    page.on("console", lambda m: errors.append(m.text[:320]) if m.type == "error" else None)
                    page.on("requestfailed", lambda r: errors.append(r.url[:180]))
                    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(
                        (origin, "data:", "blob:")) else r.abort())
                    page.goto(origin + "?" + urlencode(query), wait_until="load", timeout=60000)
                    page.wait_for_function("() => !!window.__game || !!window.__gameError", timeout=20000)
                    loaded = page.evaluate("""async () => {
                        const g = window.__game;
                        const info=await Promise.race([g.ready,new Promise((_,reject)=>
                          setTimeout(()=>reject(Error('Game load exceeded 90 s')),90000))]);
                        const c=document.getElementById('view'), gl=c.getContext('webgl2');
                        const ext=gl.getExtension('WEBGL_debug_renderer_info');
                        const name=ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
                        return {name,commit:info.commit,card:info.gl.card,webgl2:info.gl.webgl2,
                                tier:info.tier,seed:info.seed,lost:gl.isContextLost(),losses:info.gl.losses,
                                glError:gl.getError()};
                    }""")
                    assert loaded["webgl2"] and loaded["name"] == loaded["card"] == card
                    assert loaded["commit"] == summary["game"][:7] and loaded["tier"] == "quest"
                    assert loaded["seed"] == query["seed"] and not loaded["lost"]
                    assert loaded["losses"] == loaded["glError"] == 0 and not errors, errors
                    # One real game visit at a time. Diagnostic draws follow the player frame.
                    start = time.monotonic()
                    raw = page.evaluate("""async () => {
                      const gl = document.getElementById('view').getContext('webgl2');
                      const x = await Promise.race([(""" + p["code"] + """),new Promise((_,reject)=>
                           setTimeout(()=>reject(new Error('visit exceeded its limit')),VISIT_LIMIT))]);
                      const ext=gl.getExtension('WEBGL_debug_renderer_info');
                      return JSON.stringify({x,renderer:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
                        err:gl.getError(),lost:gl.isContextLost(),losses:window.__game.info().gl.losses});
                    }""".replace("VISIT_LIMIT", "185000" if threshold or jamb else "155000" if folio or parallax or shrine else "110000"))
                    elapsed = time.monotonic()-start
                    answer = json.loads(raw)
                    v = answer.pop("x")
                    page.close()
                    assert answer == {"renderer": card, "err": 0, "lost": False, "losses": 0}, answer
                    assert seen.count(summary["asset"]) == seen.count("index.html") == 1 and not errors, errors
                    if v.get("stop") or errors:
                        raise RuntimeError(str(v.get("stop"))+" "+str(errors[:2]))
                    ending = daybreak and mode != "probe"
                    assert v["device"] == "Meta Quest 3" and v["final"]["phase"] == ("caught" if p["caught"] and not ending else "night")
                    assert len(v["log"]) == p["packets"] and v["log"][-1]["game"]["steps"] == (15 if ending else p["last"])
                    assert [s["step"] for s in v["shots"]] == p["marks"]
                    assert bool(v["interruption"]) == (p["caught"] or ending) and seen.count("props/rack.glb") == 1
                    if ending:
                        cut = v["interruption"]
                        assert cut["step"] == p["last"] and cut["phase"] == ("caught" if p["caught"] else "dawn")
                        assert cut["result"]["win"] == (not p["caught"]) and cut["result"]["jobsFixed"] == 3
                        assert [r["phase"] for r in v["log"][-4:]] == ["title", "title", "night", "night"]
                        assert v["final"]["night"] == 2 and v["final"]["seed"] == 1181 and len(v["nextBeats"]) == 1
                        assert [r["game"]["steps"] for r in v["log"][-2:]] == [0, 15]
                        assert [r["controls"]["left"]["buttons"][0] for r in v["log"][-3:]] == [0, 1, 0]
                        assert len(v["log"][-1]["reports"]) == 1
                    assert v["first"]["player"]["room"] == "office" and v["first"]["seed"] == query["seed"]
                    v.update(summary=summary, script=summary["js"], version=browser.version, card=card,
                             iwer=driver, init=sha(tests["init"].encode()), query=query, eye=n, mode=mode,
                             program=p["program"], commands=p["commands"], errors=[], failed=[], blocked=[],
                             assets=sorted(seen))
                    record = dict(label=label, gl=answer, load=loaded, seconds=elapsed,
                                  shots=len(v["shots"]), packets=len(v["log"]), ticks=len(v["beats"]))
                    for s in v["shots"]:
                        k = s["step"]
                        row = v["log"][s["index"]]
                        assert row["game"]["steps"] == k
                        if "age" in s:
                            # Store by elapsed steps; never advance the night
                            # to give two views of one contact different names.
                            if ending:
                                limit = 180 if p["caught"] else 390
                                assert 0 < s["age"] <= limit + 75
                                if row["night"] == 2:
                                    assert row["phase"] == "night" and s["age"] == limit + 60 + k
                                elif s["age"] >= limit:
                                    assert row["phase"] == "title" and k == p["last"]
                                else:
                                    assert row["phase"] == cut["phase"] and k == p["last"]
                                    if p["caught"]:
                                        assert row["catch"]["steps"] == s["age"]
                            else:
                                assert (impact or refuge or shroud or relay or glass or portico or lattice) and 0 < s["age"] <= 85
                                assert row["phase"] == "caught" and row["catch"]["steps"] == s["age"]
                            assert s["clock"] == v["interruption"]["clock"] + s["age"]
                            k += s["age"]
                        assert s["frames"][0]["mode"] == "live" and s["frames"][0]["frame"] == row["count"]
                        moving, prior, bases = None, {}, {}
                        planes = ("shell", "scenery", "both", "loose", "structure")
                        if spill and mode != "probe":
                            modes = [f["mode"] for f in s["frames"]]
                            assert {"held", "again"} <= set(modes)
                            if mode in ("sprint", "later"):
                                assert s["parts"] == 19 and len(s["head"]) == 2 and "enemy" in modes
                                assert not s["draw"]["drawn"]
                                if row["phase"] == "caught":
                                    assert row["caught"]["who"] == "listener"
                            if row["game"]["tablet"]:
                                assert s["draw"]["drawn"] and "clear" in modes
                                face = "card" if row["outage"] else "picture"
                                assert [q[1] for q in s["draw"]["calls"] if q[0] == face] == [0, 1]
                        elif lattice:
                            assert s["actor"] == 1 and s["parts"] > 0 and s["source"]["light"] == s["source"]["bulb"]
                            modes = [f["mode"] for f in s["frames"]]
                            assert {"held", "pursuer", "bulb", "again"} <= set(modes)
                            assert ("slot" in modes) == (mode == "dark" and k in (4546, 4576, 4756, 4876, 4936))
                        if jamb:
                            watched = ((mode in ("early", "oldEarly") and k == 41910) or
                                       (mode in ("miss", "oldMiss") and 41915 <= k <= 41925))
                            assert ("hands" in s) == watched
                            if watched:
                                assert s["hands"] == 2 and s["actor"] == 0 and row["phase"] == "night"
                                assert [f["mode"] for f in s["frames"]] == [
                                    "live", "held", "bare", "pursuer", "bareHands", "bareGrip", "barePursuer", "again"]
                        if shroud:
                            assert ("audit" in s) == (mode in ("hide", "oldHide") and k in (9166, 9256, 9436))
                        if parallax:
                            compare = row["phase"] == "night" and s["step"] > 41149
                            assert ("audit" in s) == compare
                            if compare:
                                assert row["game"]["phase"] == "free" and not row["game"]["torch"]
                                assert s["actor"] == 0 and s["omitted"] > 0 and s["audit"]["reads"] == 2
                                assert [f["mode"] for f in s["frames"][-4:]] == [
                                    "pursuer", "scenery", "sceneryEnemy", "again"]
                        elif "audit" in s:
                            assert (veil or shroud) and row["game"]["phase"] == "hidden"
                            assert row["hide"]["i"] == (3 if shroud else 20)
                            assert [frame["mode"] for frame in s["frames"][-11:-1]] == [
                                key + suffix for key in planes for suffix in ("", "Enemy")]
                        for f in s["frames"]:
                            key = f["mode"]
                            assert key not in prior and re.fullmatch("[a-zA-Z]+", key)
                            assert len(f["gl"]) == 2 and not f["draws"]["omit"] and not f["draws"]["error"]
                            assert f["draws"]["canvas"] > 0 and not f["draws"]["skipped"]
                            url = f.pop("url")
                            if f["copy"]:
                                prev = prior[f["copy"]]
                                assert url is None and prev["gl"] == f["gl"]
                                f["rgb"] = prev["rgb"]
                                prior[key] = f
                                if "audit" in s and key in planes:
                                    bases[key] = bases[f["copy"]]
                                continue
                            im = Image.open(io.BytesIO(png(url))).convert("RGB")
                            assert im.size == (2*n, n)
                            f["rgb"] = sha(im.tobytes())
                            # R655. Do not store the room twice. With the set gone
                            # the image is mostly black. Difference each absent
                            # Listener against its own backdrop, never a new pose.
                            reference = "live"
                            if "audit" in s:
                                if key in ("scenery", "both", "structure"):
                                    reference = None
                                elif key.endswith("Enemy") and key[:-5] in planes:
                                    reference = key[:-5]
                                bases[key] = im
                            if key == "live":
                                moving, reference = im, None
                                if k == p["marks"][0]:
                                    if mode == "probe" and lattice:
                                        assert k == 4384 and not s["draw"]["drawn"] and row["game"]["torch"]
                                        assert row["game"]["focus"] == {"kind": "hide", "i": 19}
                                        assert row["cur"]["code"] == "H20" and row["cur"]["open"]
                                        assert "Confessional" in row["prompt"] and row["actors"][1]["id"] == "lamp"
                                    elif mode == "probe" and (refuge or relay or glass or portico or daybreak):
                                        assert k == 7637 and s["draw"]["drawn"] and row["game"]["tablet"]
                                        assert row["water"] == [] and row["tabletWords"]["jobs"] == []
                                        assert row["tabletWords"]["lines"][1] == "Nothing broken right now."
                                        assert row["alerts"][0]["code"] == "J4" and row["alerts"][0]["fixedAt"] == 125.25
                                        assert row["actors"][2]["mode"] == "hunt"
                                    elif mode == "probe" and flood:
                                        assert k == 4729 and s["draw"]["drawn"] and row["game"]["tablet"]
                                        assert row["water"] == ["storage", "corridor"]
                                        assert row["tabletWords"]["lines"][1] == "Broken: Burst pipe (Storage)"
                                        assert row["tabletWords"]["jobs"][0]["code"] == "J4"
                                        assert row["alerts"][0]["brokeAt"] == 51.75 and row["alerts"][0]["fixedAt"] == -1
                                    elif mode == "probe" or (shroud and mode == "oldProbe"):
                                        assert k == (2640 if chase else 440) and not s["draw"]["drawn"]
                                        assert "rail empty" in row["prompt"]
                                        if chase:
                                            assert row["actors"][2]["mode"] == "hunt"
                                            assert row["game"]["focus"] == {"kind": "hide", "i": 20}
                                    record.update(step=k, rgb=f["rgb"], span=first_check(im, f["gl"], n))
                            base = moving if reference == "live" else bases.get(reference)
                            assert (base is None) == (reference is None)
                            encoded = ImageChops.subtract_modulo(im, base) if reference else im
                            buf = io.BytesIO()
                            encoded.save(buf, "WEBP", lossless=True, method=3)
                            data = buf.getvalue()
                            decoded = Image.open(io.BytesIO(data)).convert("RGB")
                            rebuilt = ImageChops.add_modulo(base, decoded) if reference else decoded
                            assert rebuilt.tobytes() == im.tobytes()
                            fn = f"step-{k}-{key}.webp"
                            f["image"] = dict(file=fn, webp=sha(data), delta=(reference is not None))
                            if reference and reference != "live":
                                f["image"]["base"] = reference
                            store(label+"/"+fn, data)
                            prior[key] = f
                        if "held" in prior:
                            assert prior["held"]["rgb"] == prior["again"]["rgb"]
                        if "audit" in s:
                            assert prior["live"]["rgb"] == prior["again"]["rgb"]
                    assert "span" in record and not errors, errors
                    store(label+"/visit.json.gz", gzip.compress(compact(v), compresslevel=6, mtime=0))
                    report["passes"].append(record)
                    checkpoint()
                    print(label, "verified", record["step"], record["packets"], record["rgb"], flush=True)
                browser.close()
                report["active"] = None
                report["ok"] = True
            finally:
                server.shutdown()
    except Exception as e:
        import traceback
        report["error"] = type(e).__name__ + ": " + str(e)[:480]
        report["line"] = traceback.extract_tb(e.__traceback__)[-1].lineno
        report["ok"] = False
    receipt = checkpoint()
    print("Committed", name, report["receipt"], report["ok"], report.get("error"), flush=True)
    return {"receipt": receipt, "data": payload}


@app.local_entrypoint()
def launch(pin: str, code: str, target: str = "03fa13168ff738a2bad1ede7984aa93237279b02",
           manifest: str = "81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c"):
    seal = (folder / "site.json").read_bytes()
    iwer, programs = (folder / "iwer.js").read_bytes(), (folder / "tests.json").read_bytes()
    assert sha256(iwer).hexdigest() == driver and sha256(programs).hexdigest() == code
    assert sha256(seal).hexdigest() == pin
    summary = json.loads(seal)["game"]["summary"]
    assert target == summary["game"] and manifest == summary["manifest"]
    assert (target != "03fa13168ff738a2bad1ede7984aa93237279b02") == trial
    assert (manifest != "81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c") == trial
    verified(seal, folder.absolute() / "site")
    call = examine.spawn(seal, iwer, programs, pin, code, target, manifest, run)
    print(f"Function call ID: {call.object_id}", flush=True)
