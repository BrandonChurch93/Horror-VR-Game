"""Wait on one submitted call. Only write files listed in its checked receipt."""
import hashlib
import json
from pathlib import Path
import re
import shutil
import modal

app = modal.App("wait-horror-vr-glance")


@app.local_entrypoint()
def main(call_id: str, timeout: int = 585, trial: bool = False, rail: bool = False,
         focus: bool = False, hunt: bool = False, stride: bool = False, coat: bool = False, drape: bool = False,
         impact: bool = False, slip: bool = False, veil: bool = False, flood: bool = False,
         refuge: bool = False, shroud: bool = False, relay: bool = False, glass: bool = False, portico: bool = False,
         daybreak: bool = False, folio: bool = False, parallax: bool = False, stoop: bool = False,
         shrine: bool = False, threshold: bool = False, jamb: bool = False, lattice: bool = False,
         fuse: bool = False, flue: bool = False, chiller: bool = False, spill: bool = False):
    selected = [trial, rail, focus, hunt, stride, coat, drape, impact, slip, veil, flood, refuge, shroud, relay, glass, portico, daybreak, folio, parallax, stoop, shrine, threshold, jamb, lattice, fuse, flue, chiller, spill]
    assert sum(selected) <= 1
    names = ["ink493", "rail494", "focus495", "hunt496", "stride497",
             "coat498", "drape499", "impact500", "slip501", "veil502", "flood503", "refuge504", "shroud505", "relay506", "glass507", "portico508", "daybreak509", "folio510", "parallax511", "stoop512", "shrine513", "threshold514", "jamb515", "lattice516", "fuse517", "flue518", "chiller519", "spill520"]
    run = names[selected.index(True)] if any(selected) else "glance492"
    folder = Path("out/work") / (run + "-cloud")
    stage = Path("out/work") / (run + "-stage")
    assert not folder.exists() and not folder.is_symlink()
    ident = json.loads((stage / "site.json").read_bytes())["game"]["summary"]["game"]
    try:
        result = modal.FunctionCall.from_id(call_id).get(timeout=timeout)
    except TimeoutError:
        print("Still running", call_id, flush=True)
        return
    raw, files = result["receipt"], result["data"]
    report = json.loads(raw)
    sha = lambda b: hashlib.sha256(b).hexdigest()
    root = ident
    assert report["game"] == ident and report["receipt"] == f"/{root}/receipt.json"
    assert report["volume"] == {"glance492": "horror-vr-glance-492",
                                "ink493": "horror-vr-ink-493",
                                "rail494": "horror-vr-rail-494",
                                "focus495": "horror-vr-focus-495",
                                "hunt496": "horror-vr-hunt-496",
                                "stride497": "horror-vr-stride-497",
                                "coat498": "horror-vr-coat-498",
                                "drape499": "horror-vr-drape-499",
                                "impact500": "horror-vr-impact-500",
                                "slip501": "horror-vr-slip-501",
                                "veil502": "horror-vr-veil-502",
                                "flood503": "horror-vr-flood-503",
                                "refuge504": "horror-vr-refuge-504",
                                "shroud505": "horror-vr-shroud-505",
                                "relay506": "horror-vr-relay-506",
                                "glass507": "horror-vr-glass-507",
                                "portico508": "horror-vr-portico-508",
                                "daybreak509": "horror-vr-daybreak-509",
                                "folio510": "horror-vr-folio-510",
                                "parallax511": "horror-vr-parallax-511",
                                "stoop512": "horror-vr-stoop-512",
                                "shrine513": "horror-vr-shrine-513",
                                "threshold514": "horror-vr-threshold-514",
                                "jamb515": "horror-vr-jamb-515",
                                "lattice516": "horror-vr-lattice-516",
                                "fuse517": "horror-vr-fuse-517",
                                "flue518": "horror-vr-flue-518",
                                "chiller519": "horror-vr-chiller-519",
                                "spill520": "horror-vr-spill-520"}[run]
    assert report["stage"] == sha((stage / "site.json").read_bytes())
    assert report["programs"] == sha((stage / "tests.json").read_bytes())
    assert sorted(files) == report["returned"] and set(files) <= set(report["entries"])
    # Do not store a second physical copy of an unchanged, lossless witness.
    # Compare the returned bytes before linking, and read every result back.
    # Neither tree is opened for writing except when creating a new file.
    stock = folder.with_name("rail494-cloud" if focus else "glance492-cloud")
    total, first, reused = 0, {}, {}
    names = r"[A-Za-z]+/(visit\.json\.gz|step-[0-9]+-[a-zA-Z]+\.webp)"
    pooled = glass or portico or daybreak or folio or parallax or stoop or shrine or threshold or jamb or lattice or fuse or flue or chiller or spill
    if pooled:
        # Reuse unchanged frames by content, not by the camera or input
        # label. A link is allowed only after comparing the actual bytes.
        stock = folder.with_name("jamb515-cloud" if lattice else "threshold514-cloud" if jamb else "shrine513-cloud" if threshold else "stoop512-cloud" if shrine else "parallax511-cloud" if parallax else "daybreak509-cloud" if folio else "portico508-cloud" if daybreak
                                 else "glass507-cloud" if portico else "relay506-cloud")
        if fuse:
            stock = folder.with_name("lattice516-cloud")
        if flue:
            stock = folder.with_name("fuse517-cloud")
        if chiller:
            stock = folder.with_name("flue518-cloud")
        if spill:
            stock = folder.with_name("chiller519-cloud")
        seal = (stock / "receipt.json").read_bytes()
        assert sha(seal) == ("4c2f24e5a0c6987f670243d0cea052ddaf583dda698be94336b0a64a7e30daec" if spill
                             else "af35c99055bd53d2597785cedb28c73b123b1c12b3cb3c5370baf4f94bab26d3" if chiller
                             else "88c75950b8a951045fc46223028f3e01d7a772fbba9f9a5f5522a2e5d449f7d3" if flue
                             else "21028594e15b24c4f99118936e57e38da814c11082146287b2a6d4003d985c10" if fuse
                             else "4b7e20867f04b1d998b2dc92643a7cd061536da1d05e05243c69f7ddfdef1bd5" if lattice
                             else "0bd89190b9f32667a815742a20e867e9917ebcd77a3cd85c6d8f302562855339" if jamb
                             else "077dcac13654a1738596df3900369f9c83ba7343ec1e63afd0ba9b695717f935" if threshold
                             else "b5e6775709acb18bfa49985dcd50c36795aefbd5f08fff0caf737343d2fb2a89" if shrine
                             else "adef82e1993b495cdb4e55e966aca0374f4de031003bcb8e78792be254a1719d" if stoop
                             else "64cb7027329c9b6df3707455e1f196b2a4fb531ab3ded83a21e85e6f09a86d13" if parallax
                             else "05020e291062f315af7222aee5f8e57411a4f379a7931c9cfdecb1df87461cea" if folio
                             else "3882a915cafade3dacbee1b5ae310cd07816d1be9a290cbec0d2f858c9d13826" if daybreak
                             else "d93684f14e5c359d89120ff216653cf6226cec76c362e5262ddf57d2b961a183" if portico
                             else "c1416e2756c8c33bd8a97ba5b29504cd37bcf111ce514b7472588b683495237a")
        pool = {digest: stock / k for k, (_, digest) in json.loads(seal)["entries"].items()
                if re.fullmatch(names, k) and k.endswith(".webp")}
    assert set(files) == set(report["entries"])
    for k, b in files.items():
        assert re.fullmatch(names, k) and report["entries"][k] == [len(b), sha(b)]
        if sha(b) not in first:
            first[sha(b)] = k
            prior = stock / k
            if stride:
                label, filename = k.split("/")
                if label.startswith("old"):
                    label = label[3].lower() + label[4:]
                bank = "focus495" if label.startswith(("edge", "dry")) else "hunt496"
                prior = folder.with_name(bank + "-cloud") / label / filename
            if coat:
                prior = folder.with_name("stride497-cloud") / k
            if drape or impact:
                label, filename = k.split("/")
                if label.startswith("old"):
                    label = label[3].lower() + label[4:]
                prior = folder.with_name("drape499-cloud" if impact else "coat498-cloud") / label / filename
            if slip:
                prior = folder.with_name("impact500-cloud") / k
            if veil:
                prior = folder.with_name("slip501-cloud") / k
            if flood:
                prior = folder.with_name("veil502-cloud") / k
            if refuge:
                prior = folder.with_name("flood503-cloud") / "walk" / Path(k).name
            if shroud:
                label, filename = k.split("/")
                if label.startswith("old"):
                    label = label[3].lower() + label[4:]
                bank = "impact500" if label in ("probe", "flight", "again") else "refuge504"
                prior = folder.with_name(bank + "-cloud") / label / filename
            if relay:
                prior = folder.with_name("refuge504-cloud") / ("probe" if k.startswith("probe/") else "hide") / Path(k).name
            if pooled:
                prior = pool.get(sha(b), prior)
            if (any(selected) and k.endswith(".webp") and prior.is_file()
                    and prior.resolve() == prior.absolute() and prior.read_bytes() == b):
                reused[k] = prior
            else:
                total += (len(b) + 4095) // 4096 * 4096
        else:
            assert files[first[sha(b)]] == b
    print("Receipt", call_id, report["volume"], report["receipt"], sha(raw), len(files), total, flush=True)
    print("Existing identical images", len(reused), flush=True)
    print("Card", report.get("host"), report.get("test"), report.get("browser"), flush=True)
    for t in report["passes"]:
        print("Pair", t["label"], t["step"], t["packets"], t["rgb"], t["seconds"], flush=True)
    print("Result", report["ok"], report["errors"] if "errors" in report else [],
          report.get("active"), report.get("line"), report.get("error"), flush=True)
    assert shutil.disk_usage(".").free > 2101248*1024 + total + 524288
    folder.mkdir()
    with (folder / "receipt.json").open("xb") as f:
        f.write(raw)
    for k, b in files.items():
        path = folder / k
        path.parent.mkdir(exist_ok=True)
        orig = first[sha(b)]
        if k in reused:
            path.hardlink_to(reused[k])
        elif orig == k:
            with path.open("xb") as f:
                f.write(b)
        else:
            assert (folder / orig).read_bytes() == b
            path.hardlink_to(folder / orig)
        assert path.read_bytes() == b
