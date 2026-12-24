"""Exercise the checkout boundary in a disposable Git repo, never the host repo."""
from pathlib import Path
import subprocess
import tempfile
import unittest


CHECK = Path(__file__).resolve().parents[1] / "ci/check-worktree.sh"


class CIWorktreeTests(unittest.TestCase):
    def test_allowlisted_directory_names_cannot_be_symlinks(self):
        with tempfile.TemporaryDirectory() as directory:
            outer = Path(directory)
            target = outer / "synthetic-outside"
            target.mkdir()
            for name, other in (("product", ".git"), (".git", "product")):
                with self.subTest(name=name):
                    root = outer / ("case-" + other)
                    root.mkdir()
                    (root / other).mkdir()
                    (root / name).symlink_to(target, target_is_directory=True)
                    result = subprocess.run(["bash", str(CHECK)], cwd=root,
                                            capture_output=True, text=True)
                    self.assertNotEqual(result.returncode, 0)
                    self.assertNotIn(str(target), result.stdout + result.stderr)

    def test_cone_includes_root_files_but_anchored_pattern_excludes_them(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            def git(*args):
                subprocess.run(["git", "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid",
                                "-c", "commit.gpgSign=false", "-c", "core.hooksPath=/dev/null", *args],
                               cwd=root, capture_output=True, check=True)
            def check():
                return subprocess.run(["bash", str(CHECK)], cwd=root, capture_output=True, text=True)
            git("init", "-q")
            for name in ("product/keep", "other/product/omit", ".synthetic-marker", "root-marker"):
                path = root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text("invented\n", encoding="ascii")
            git("add", "-f", ".")
            git("commit", "-qm", "synthetic checkout fixture")
            git("sparse-checkout", "set", "--cone", "product")
            self.assertTrue((root / ".synthetic-marker").exists())
            rejected = check()
            self.assertNotEqual(rejected.returncode, 0)
            self.assertNotIn("marker", rejected.stdout + rejected.stderr)
            git("sparse-checkout", "set", "--no-cone", "/product/")
            self.assertEqual(check().returncode, 0)
            self.assertTrue((root / "product/keep").is_file())
            self.assertFalse((root / "other").exists())
            (root / ".extra-hidden").touch()
            self.assertNotEqual(check().returncode, 0)
