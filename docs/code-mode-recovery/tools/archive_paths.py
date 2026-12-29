"""Keep archive-controlled paths inside their designated directory."""

from pathlib import Path


def archive_path(root: Path, name: str) -> Path:
    relative = Path(name)
    if not relative.parts or relative.anchor or ".." in relative.parts:
        raise ValueError(f"Unsafe archive path: {name!r}")
    target = root
    for part in relative.parts:
        target /= part
        if target.is_symlink():
            raise ValueError(f"Symlink in archive path: {target}")
    return target
