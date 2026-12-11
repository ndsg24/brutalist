"""Compare the browser snapshots with authorized PNG exports of the Maximalista design."""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops, ImageStat

parser = argparse.ArgumentParser()
parser.add_argument("references", type=Path, help="Folder containing web0/web1, night0/night1, cat0/cat1 and darkcat0/darkcat1 PNGs")
parser.add_argument("--previews", type=Path, default=Path("docs/previews"))
parser.add_argument("--output", type=Path, default=Path("docs/comparaciones"))
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
rows = []
for scope in ("home", "catalog"):
    for device in ("desktop", "mobile"):
        for theme in ("light", "dark"):
            stem = "-".join([scope, device, theme])
            family = {("home", "light"): "web", ("home", "dark"): "night",
                      ("catalog", "light"): "cat", ("catalog", "dark"): "darkcat"}[scope, theme]
            ref = args.references / (family + ("0" if device == "desktop" else "1") + ".png")
            live = Image.open(args.previews / (stem + ".png")).convert("RGB")
            box = ((1440, 5492) if device == "desktop" else (390, 6314)) if scope == "home" else ((1440, 1048) if device == "desktop" else (390, 1214))
            if live.size != box:
                raise ValueError(f"{stem}: expected {box}, captured {live.size}")
            design = Image.open(ref).convert("RGB").resize(box, Image.Resampling.LANCZOS)
            thumb_w = 480 if device == "desktop" else 250
            thumb = (thumb_w, round(thumb_w * box[1] / box[0]))
            a, b = (im.resize(thumb, Image.Resampling.LANCZOS) for im in (design, live))
            panel = Image.new("RGB", (2 * thumb_w + 12, thumb[1] + 34), "#18181a")
            panel.paste(a, (0, 34))
            panel.paste(b, (thumb_w + 12, 34))
            draw = ImageDraw.Draw(panel)
            draw.text((8, 9), "FIGMA", fill="white")
            draw.text((thumb_w + 20, 9), "NEXT.JS", fill="white")
            panel.save(args.output / (stem + ".jpg"), quality=90, optimize=True)
            error = sum(ImageStat.Stat(ImageChops.difference(a, b)).mean) / 3
            rows.append(f"{stem}: {live.width}x{live.height}, mean absolute RGB difference at preview size {error:.2f} / 255")
print("\n".join(rows))
