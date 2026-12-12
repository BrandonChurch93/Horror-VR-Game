#!/usr/bin/env python3
"""One sheet of pictures for the hand-play check: python3 tools/play-sheet.py spec.json

The spec: { "out": "out/play/sheet-cameras.jpg", "cols": 3, "title": "...", "note": "...",
            "cells": [ { "file": "out/play/camera-1-dark.png", "words": "plain words under the picture",
                         "crop": [x0, y0, x1, y1] (parts of the frame, 0 to 1; optional), "gain": 4 (times brighter; optional) } ] }
The sheet is 1,600 pixels wide, JPG quality 88. Words go under each picture; nothing is drawn over a picture.
With "--looks" it also writes the three ways a sheet is looked at before it is sent: NAME-480.jpg (reduced to 480 wide),
NAME-x4.jpg (brightened four times) and NAME-part-N.jpg (full size, part by part)."""
import json, sys, os, textwrap
from PIL import Image, ImageDraw, ImageFont

W, PAD, GAP, BG, INK, DIM = 1600, 24, 16, (245, 245, 242), (20, 20, 20), (90, 90, 90)

def font(size, bold=False):
    for p in (f"/usr/share/fonts/truetype/dejavu/DejaVuSans{'-Bold' if bold else ''}.ttf", "/Library/Fonts/Arial.ttf", "C:/Windows/Fonts/arial.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def wrap(draw, text, f, width):
    out = []
    for para in str(text).split("\n"):
        line = ""
        for word in para.split(" "):
            t = (line + " " + word).strip()
            if draw.textlength(t, font=f) <= width or not line:
                line = t
            else:
                out.append(line); line = word
        out.append(line)
    return out

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    spec = json.load(open(args[0]))
    cols = spec.get("cols", 3)
    cw = (W - 2 * PAD - (cols - 1) * GAP) // cols
    ft, fw, fn = font(34, True), font(spec.get("size", 22)), font(22)
    probe = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    cells = []
    for c in spec["cells"]:
        if c.get("blank"):
            cells.append((Image.new("RGB", (cw, 1), BG), [])); continue
        im = Image.open(c["file"]).convert("RGB")
        if c.get("crop"):
            x0, y0, x1, y1 = c["crop"]; im = im.crop((round(x0 * im.width), round(y0 * im.height), round(x1 * im.width), round(y1 * im.height)))
        if c.get("gain"):
            g = c["gain"]; im = im.point(lambda v: min(255, round(v * g)))
        im = im.resize((cw, round(im.height * cw / im.width)), Image.LANCZOS)
        cells.append((im, wrap(probe, c.get("words", ""), fw, cw)))
    lh = fw.size + 7
    title = wrap(probe, spec.get("title", ""), ft, W - 2 * PAD)
    note = wrap(probe, spec.get("note", ""), fn, W - 2 * PAD) if spec.get("note") else []
    rows = [cells[i:i + cols] for i in range(0, len(cells), cols)]
    heights = [max(im.height for im, _ in r) + 10 + max(len(w) for _, w in r) * lh for r in rows]
    top = PAD + len(title) * 44 + (len(note) * 30 + 8 if note else 0) + 12
    H = top + sum(heights) + GAP * (len(rows) - 1) + PAD
    sheet = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(sheet)
    y = PAD
    for l in title: d.text((PAD, y), l, font=ft, fill=INK); y += 44
    for l in note: d.text((PAD, y + 4), l, font=fn, fill=DIM); y += 30
    y = top
    for r, h in zip(rows, heights):
        ph = max(im.height for im, _ in r)
        for k, (im, words) in enumerate(r):
            x = PAD + k * (cw + GAP)
            sheet.paste(im, (x, y))
            for j, l in enumerate(words): d.text((x, y + ph + 10 + j * lh), l, font=fw, fill=INK)
        y += h + GAP
    out = spec["out"]; os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    sheet.save(out, quality=88)
    print(out, sheet.size, os.path.getsize(out))
    if H > 2100: print(f"TOO TALL: {H} pixels; a sheet is at most 2,100 tall (the lead, Dec 11 5:32 PM): split it")
    if "--looks" in sys.argv:
        base = out[:-4]
        sheet.resize((480, round(H * 480 / W)), Image.LANCZOS).save(base + "-480.jpg", quality=88)
        sheet.point(lambda v: min(255, v * 4)).save(base + "-x4.jpg", quality=80)
        n = 0
        for py in range(0, H, 900):
            for px in (0, 800):
                n += 1; sheet.crop((px, py, min(W, px + 800), min(H, py + 900))).save(f"{base}-part-{n}.jpg", quality=88)
        print("looks:", n, "parts")

main()
