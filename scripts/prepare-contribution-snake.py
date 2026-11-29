"""Create an accessible still companion to the generated contribution SVG."""

import argparse
from pathlib import Path
import xml.etree.ElementTree as ET

SVG = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG)


def prepare(source, still):
    root = ET.fromstring(source.read_text(encoding="utf-8"))
    if root.tag != f"{{{SVG}}}svg" or not root.findall(f".//{{{SVG}}}rect"):
        raise ValueError("The snake generator did not return a contribution SVG.")
    # Generated SVGs are images only: do not publish scripts or external resources.
    allowed = {"svg", "desc", "style", "g", "rect", "path", "circle", "title"}
    for element in root.iter():
        if element.tag.removeprefix(f"{{{SVG}}}") not in allowed:
            raise ValueError("Unexpected content in generated SVG.")
        for name, value in element.attrib.items():
            if name.lower().startswith("on") or "href" in name.lower():
                raise ValueError("Active content is not allowed in generated SVG.")
            if "url(" in value.lower():
                raise ValueError("External SVG resources are not allowed.")
        if element.tag == f"{{{SVG}}}style" and any(token in (element.text or "").lower() for token in ("url(", "@import")):
            raise ValueError("External CSS resources are not allowed.")
    # An embedded image must also respect OS motion settings without parent CSS.
    style = ET.SubElement(root, f"{{{SVG}}}style")
    style.text = "@media(prefers-reduced-motion:reduce){*{animation:none!important}}"
    source.write_text(ET.tostring(root, encoding="unicode"), encoding="utf-8")
    style.text = "*{animation:none!important}"
    still.write_text(ET.tostring(root, encoding="unicode"), encoding="utf-8")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    cli.add_argument("still", type=Path)
    args = cli.parse_args()
    prepare(args.source, args.still)
