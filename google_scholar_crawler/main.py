"""Read all-time profile metrics once; never publish a failed/partial response."""

import argparse
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
from urllib.parse import urlencode, urlparse
from urllib.request import Request, urlopen

SCHOLAR_ID = "77x1NdQAAAAJ"


class ProfileParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cells = []
        self.cell = None
        self.name = []
        self.reading_name = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "td" and "gsc_rsb_std" in attrs.get("class", "").split():
            self.cell = []
        if attrs.get("id") == "gsc_prf_in":
            self.reading_name = True

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)
        if self.reading_name:
            self.name.append(data)

    def handle_endtag(self, tag):
        if tag == "td" and self.cell is not None:
            self.cells.append("".join(self.cell).strip())
            self.cell = None
        if tag == "div":
            self.reading_name = False


def parse_metrics(html, scholar_id):
    parser = ProfileParser()
    parser.feed(html)
    name = "".join(parser.name).strip()
    if len(parser.cells) != 6 or not name:
        raise ValueError("Scholar did not return a complete public profile (possibly a verification page).")
    # Scholar orders the columns as All / Since [year]. Use only All.
    values = []
    for cell in parser.cells:
        if not re.fullmatch(r"(?:\d+|\d{1,3}(?:,\d{3})+)", cell):
            raise ValueError("A Scholar metric was missing or was not an integer.")
        values.append(int(cell.replace(",", "")))
    citedby, hindex, i10index = values[0], values[2], values[4]
    if hindex ** 2 > citedby or i10index * 10 > citedby:
        raise ValueError("Scholar metrics failed consistency checks.")
    return {
        "scholar_id": scholar_id,
        "name": name,
        "citedby": citedby,
        "hindex": hindex,
        "i10index": i10index,
    }


def fetch_metrics(scholar_id):
    if not re.fullmatch(r"[A-Za-z0-9_-]+", scholar_id):
        raise ValueError("Invalid Google Scholar profile ID.")
    url = "https://scholar.google.com/citations?" + urlencode({"user": scholar_id, "hl": "en"})
    request = Request(url, headers={"User-Agent": "AcademicProfileMetrics/1.0", "Accept-Language": "en"})
    # One bounded public request. No CAPTCHA solvers, proxies, or retry loops.
    with urlopen(request, timeout=30) as response:
        final = urlparse(response.geturl())
        if final.hostname != "scholar.google.com" or final.path != "/citations":
            raise ValueError("Scholar redirected to a verification or sign-in page.")
        data = parse_metrics(response.read(2_000_000).decode("utf-8"), scholar_id)
    data.update({
        "updated": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "source": url,
        "provenance": "Google Scholar public profile",
    })
    return data


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--output", type=Path, default=Path(__file__).parent / "results")
    args = cli.parse_args()
    data = fetch_metrics(os.environ.get("GOOGLE_SCHOLAR_ID", SCHOLAR_ID))
    # Write only after the full response has passed validation.
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / "gs_data.json").write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    badge = {"schemaVersion": 1, "label": "citations", "message": str(data["citedby"])}
    (args.output / "gs_data_shieldsio.json").write_text(json.dumps(badge) + "\n", encoding="utf-8")
    print(f"Verified Scholar metrics: citations={data['citedby']}, h-index={data['hindex']}, i10-index={data['i10index']}.")


if __name__ == "__main__":
    main()
