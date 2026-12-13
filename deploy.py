"""Приём сборки через отдельный SSH-ключ. Требуется Python 3.12+."""
import os
import shutil
import sys
import tarfile
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parent / "www"
release = Path(tempfile.mkdtemp(dir=root))
try:
    remaining = 64 * 1024 * 1024
    with tarfile.open(fileobj=sys.stdin.buffer, mode="r|gz") as archive:
        for i, member in enumerate(archive):
            remaining -= member.size
            if i > 2000 or remaining < 0 or not (member.isfile() or member.isdir()):
                raise ValueError("Недопустимый архив")
            archive.extract(member, release, filter="data")
    if not (release / "index.html").is_file() or not list(release.glob("assets/*.js")):
        raise ValueError("Нет сборки Vite")
    release.chmod(0o755)
except Exception:
    shutil.rmtree(release)
    raise

current = root / "current"
previous = root / "previous"
old = previous.resolve() if previous.is_symlink() else None
for link, target in [(previous, current.readlink() if current.is_symlink() else None),
                     (current, release.name)]:
    if target:
        temp = root / (link.name + ".new")
        temp.unlink(missing_ok=True)
        temp.symlink_to(target)
        os.replace(temp, link)
if old and old.parent == root and old != previous.resolve():
    shutil.rmtree(old)
