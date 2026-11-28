"""Fast-forward the data branch without touching the checked-out source tree."""

import argparse
import os
from pathlib import Path
import subprocess
import tempfile

BRANCH = "refs/heads/google-scholar-stats"


def publish(directory, remote="origin"):
    def git(*args, env=None):
        return subprocess.check_output(["git", *args], text=True, env=env).strip()

    existing = subprocess.run(["git", "ls-remote", "--exit-code", remote, BRANCH], capture_output=True, text=True)
    if existing.returncode not in (0, 2):
        raise RuntimeError(f"Could not inspect the statistics branch; nothing was published. {existing.stderr.strip()}")
    parent = None
    if existing.returncode == 0:
        git("fetch", "--no-tags", remote, BRANCH)
        parent = git("rev-parse", "FETCH_HEAD")

    with tempfile.TemporaryDirectory(prefix="scholar-index-") as temp:
        env = {**os.environ, "GIT_INDEX_FILE": str(Path(temp) / "index")}
        git("read-tree", parent if parent else "--empty", env=env)
        for filename in ("gs_data.json", "gs_data_shieldsio.json"):
            blob = git("hash-object", "-w", str(directory / filename))
            git("update-index", "--add", "--cacheinfo", f"100644,{blob},{filename}", env=env)
        tree = git("write-tree", env=env)
        if parent and tree == git("rev-parse", f"{parent}^{{tree}}"):
            print("Statistics already up to date.")
            return
        parents = ["-p", parent] if parent else []
        commit = git("commit-tree", tree, *parents, "-m", "Update Google Scholar metrics")
        # A concurrent update fails safely instead of rewriting branch history.
        git("push", remote, f"{commit}:{BRANCH}")
        print(f"Published statistics commit {commit[:7]}.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("directory", type=Path)
    publish(cli.parse_args().directory)
