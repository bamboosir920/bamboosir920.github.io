import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from main import SCHOLAR_ID, fetch_metrics, main, parse_metrics
from publish import publish


def profile(cells=(353, 302, 11, 9, 12, 8), name="Houcheng Su"):
    return '<div id="gsc_prf_in">' + name + '</div><table>' + ''.join(
        f'<td class="gsc_rsb_std"><span>{value}</span></td>' for value in cells
    ) + '</table>'


class MetricsTests(unittest.TestCase):
    def test_all_time_not_recent_column(self):
        data = parse_metrics(profile(), SCHOLAR_ID)
        self.assertEqual((data["citedby"], data["hindex"], data["i10index"]), (353, 11, 12))

    def test_thousands_and_zero_are_valid(self):
        self.assertEqual(parse_metrics(profile(("1,353", 302, 11, 9, 12, 8)), SCHOLAR_ID)["citedby"], 1353)
        self.assertEqual(parse_metrics(profile((0,) * 6), SCHOLAR_ID)["hindex"], 0)

    def test_missing_or_malformed_data_is_rejected(self):
        for html in ("<p>CAPTCHA</p>", profile((353, 302)), profile((353, 302, "—", 9, 12, 8)),
                     profile((353, 302, -1, 9, 12, 8)), profile((10, 9, 11, 9, 12, 8)), profile(name="")):
            with self.subTest(html=html), self.assertRaises(ValueError):
                parse_metrics(html, SCHOLAR_ID)

    def test_invalid_profile_id_is_rejected_before_network(self):
        with patch("main.urlopen") as request, self.assertRaises(ValueError):
            fetch_metrics("invalid&id=1")
        request.assert_not_called()

    def test_failure_does_not_overwrite_existing_output(self):
        with tempfile.TemporaryDirectory() as temp:
            target = Path(temp) / "gs_data.json"
            target.write_text('{"citedby":353}', encoding="utf-8")
            with patch("main.fetch_metrics", side_effect=ValueError("Verification required")), \
                 patch("sys.argv", ["main.py", "--output", temp]), self.assertRaises(ValueError):
                main()
            self.assertEqual(target.read_text(encoding="utf-8"), '{"citedby":353}')


class PublicationTests(unittest.TestCase):
    def test_create_and_fast_forward_without_touching_source(self):
        # Ephemeral local repositories only; no network or real profile updates.
        with tempfile.TemporaryDirectory(prefix="scholar-test-") as temp:
            root = Path(temp)
            remote, checkout, results = root / "remote.git", root / "source", root / "results"
            checkout.mkdir()
            results.mkdir()
            subprocess.run(["git", "init", "--bare", str(remote)], check=True, capture_output=True)
            subprocess.run(["git", "init", "-b", "main", str(checkout)], check=True, capture_output=True)
            identity = {"GIT_AUTHOR_NAME": "Test", "GIT_AUTHOR_EMAIL": "test@example.invalid",
                        "GIT_COMMITTER_NAME": "Test", "GIT_COMMITTER_EMAIL": "test@example.invalid"}
            previous = Path.cwd()
            try:
                os.chdir(checkout)
                with patch.dict(os.environ, identity):
                    def git(*args):
                        return subprocess.check_output(["git", *args], text=True).strip()
                    git("remote", "add", "origin", str(remote))
                    (checkout / "keep.txt").write_text("Source stays unchanged.", encoding="utf-8")
                    git("add", "keep.txt")
                    git("commit", "-m", "Source")
                    source = git("rev-parse", "HEAD")
                    for value in (353, 354):
                        (results / "gs_data.json").write_text(json.dumps({"citedby": value}), encoding="utf-8")
                        (results / "gs_data_shieldsio.json").write_text('{}', encoding="utf-8")
                        publish(results)
                    latest = git("ls-remote", "origin", "refs/heads/google-scholar-stats").split()[0]
                    self.assertEqual(git("rev-list", "--count", latest), "2")
                    self.assertEqual(git("rev-parse", "HEAD"), source)
                    self.assertEqual(git("status", "--porcelain"), "")
                    self.assertEqual(git("ls-tree", "--name-only", latest).splitlines(), ["gs_data.json", "gs_data_shieldsio.json"])
                    publish(results)
                    self.assertEqual(git("ls-remote", "origin", "refs/heads/google-scholar-stats").split()[0], latest)
            finally:
                os.chdir(previous)


if __name__ == "__main__":
    unittest.main()
