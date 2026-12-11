"""Compare browser snapshots with authorized PNG exports of the Maximalist design."""

import argparse
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageStat


REFERENCE_PREFIXES = {
    ("home", "light"): "web",
    ("home", "dark"): "night",
    ("catalog", "light"): "cat",
    ("catalog", "dark"): "darkcat",
}

CAPTURE_SIZES = {
    "home": {"desktop": (1440, 5492), "mobile": (390, 6314)},
    "catalog": {"desktop": (1440, 1048), "mobile": (390, 1214)},
}


def read_arguments():
    paths_file = Path(__file__).resolve().parents[1] / "docs/preview-paths.json"
    preview_paths = json.loads(paths_file.read_text())

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "references",
        type=Path,
        help="Folder containing web0/web1, night0/night1, cat0/cat1 and darkcat0/darkcat1 PNGs",
    )
    parser.add_argument("--previews", type=Path, default=Path("docs/previews"))
    parser.add_argument("--output", type=Path, default=Path(preview_paths["comparisons"]))
    return parser.parse_args()


def compare_capture(args, scope, device, theme):
    stem = f"{scope}-{device}-{theme}"
    prefix = REFERENCE_PREFIXES[scope, theme]
    device_index = 0 if device == "desktop" else 1
    size = CAPTURE_SIZES[scope][device]

    with Image.open(args.previews / f"{stem}.png") as capture:
        if capture.size != size:
            raise ValueError(f"{stem}: expected {size}, captured {capture.size}")

        live = capture.convert("RGB")

    with Image.open(args.references / f"{prefix}{device_index}.png") as reference:
        design = reference.convert("RGB").resize(size, Image.Resampling.LANCZOS)

    width = 480 if device == "desktop" else 250
    thumbnail_size = (width, round(width * size[1] / size[0]))
    design_preview = design.resize(thumbnail_size, Image.Resampling.LANCZOS)
    live_preview = live.resize(thumbnail_size, Image.Resampling.LANCZOS)

    panel = Image.new("RGB", (2 * width + 12, thumbnail_size[1] + 34), "#18181a")
    panel.paste(design_preview, (0, 34))
    panel.paste(live_preview, (width + 12, 34))

    labels = ImageDraw.Draw(panel)
    labels.text((8, 9), "FIGMA", fill="white")
    labels.text((width + 20, 9), "NEXT.JS", fill="white")
    panel.save(args.output / f"{stem}.jpg", quality=90, optimize=True)

    difference = ImageChops.difference(design_preview, live_preview)
    mean_error = sum(ImageStat.Stat(difference).mean) / 3
    return (
        f"{stem}: {live.width}x{live.height}, "
        f"mean absolute RGB difference at preview size {mean_error:.2f} / 255"
    )


def main():
    args = read_arguments()
    args.output.mkdir(parents=True, exist_ok=True)

    results = [
        compare_capture(args, scope, device, theme)
        for scope, devices in CAPTURE_SIZES.items()
        for device in devices
        for theme in ("light", "dark")
    ]
    print("\n".join(results))


if __name__ == "__main__":
    main()
