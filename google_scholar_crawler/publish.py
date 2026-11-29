"""Fast-forward the data branch without touching the checked-out source tree."""

import argparse
import os
from pathlib import Path
import subprocess
import tempfile

BRANCH = "refs/heads/google-scholar-stats"


def publish(directory, remote="origin", branch=BRANCH, files=("gs_data.json", "gs_data_shieldsio.json")):
    if not branch.startswith("refs/heads/"):
        raise ValueError("An explicit data branch ref is required.")
    for filename in files:
        if Path(filename).name != filename or not (directory / filename).is_file():
            raise ValueError(f"Missing or invalid generated file: {filename}")

    def git(*args, env=None):
        return subprocess.check_output(["git", *args], text=True, env=env).strip()

    existing = subprocess.run(["git", "ls-remote", "--exit-code", remote, branch], capture_output=True, text=True)
    if existing.returncode not in (0, 2):
        raise RuntimeError(f"Could not inspect the statistics branch; nothing was published. {existing.stderr.strip()}")
    parent = None
    if existing.returncode == 0:
        git("fetch", "--no-tags", remote, branch)
        parent = git("rev-parse", "FETCH_HEAD")

    with tempfile.TemporaryDirectory(prefix="scholar-index-") as temp:
        env = {**os.environ, "GIT_INDEX_FILE": str(Path(temp) / "index")}
        git("read-tree", parent if parent else "--empty", env=env)
        for filename in files:
            blob = git("hash-object", "-w", str(directory / filename))
            git("update-index", "--add", "--cacheinfo", f"100644,{blob},{filename}", env=env)
        tree = git("write-tree", env=env)
        if parent and tree == git("rev-parse", f"{parent}^{{tree}}"):
            print("Statistics already up to date.")
            return
        parents = ["-p", parent] if parent else []
        commit = git("commit-tree", tree, *parents, "-m", f"Update {branch.removeprefix('refs/heads/')} data")
        # A concurrent update fails safely instead of rewriting branch history.
        git("push", remote, f"{commit}:{branch}")
        print(f"Published statistics commit {commit[:7]}.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("directory", type=Path)
    cli.add_argument("--branch", default=BRANCH)
    cli.add_argument("--files", nargs="+", default=["gs_data.json", "gs_data_shieldsio.json"])
    args = cli.parse_args()
    publish(args.directory, branch=args.branch, files=args.files)
