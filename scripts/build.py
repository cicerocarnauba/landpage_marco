"""Monta a página estática a partir das seções e componentes HTML."""
from hashlib import sha256
from pathlib import Path
from shutil import copytree
from string import Template

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = ROOT / "dist"


def build():
    fragments = {
        path.stem: path.read_text(encoding="utf-8").rstrip()
        for folder in ("components", "sections")
        for path in (SOURCE / folder).glob("*.html")
    }
    assets = {
        "base_css": "assets/css/base.css",
        "marco_css": "assets/css/marco.css",
        "sections_css": "assets/css/sections.css",
        "navigation_js": "assets/js/navigation.js",
        "demo_js": "assets/js/demo.js",
    }
    for name, path in assets.items():
        version = sha256((SOURCE / path).read_bytes()).hexdigest()[:12]
        fragments[name] = f"{path}?v={version}"

    OUTPUT.mkdir(exist_ok=True)
    copytree(SOURCE / "assets", OUTPUT / "assets", dirs_exist_ok=True)

    for source_name, output_name in (("index.html", "index.html"), ("metria.html", "Metria.html")):
        template = Template((SOURCE / source_name).read_text(encoding="utf-8"))
        (OUTPUT / output_name).write_text(template.substitute(fragments), encoding="utf-8")


if __name__ == "__main__":
    build()
