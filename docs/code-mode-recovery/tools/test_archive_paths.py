import tempfile
import unittest
from pathlib import Path

from archive_paths import archive_path


class ArchivePathTest(unittest.TestCase):
    def test_nested_module(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.assertEqual(archive_path(root, "src/app.js"), root / "src/app.js")

    def test_invalid_names(self):
        for name in ("", ".", "../file", "src/../../file", "/tmp/file"):
            with self.subTest(name=name), self.assertRaises(ValueError):
                archive_path(Path("archive"), name)

    def test_symlink_in_parent_or_target(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "link").symlink_to(root.parent)
            for name in ("link", "link/file"):
                with self.subTest(name=name), self.assertRaises(ValueError):
                    archive_path(root, name)
