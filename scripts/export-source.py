"""Create a portable source archive without Git identity, credentials, or generated files."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parents[1]
out = root / 'dist/downloads/teamtrail-source.zip'
out.parent.mkdir(parents=True, exist_ok=True)
paths = ['frontend', 'backend', 'database', 'docs', 'tests', 'scripts', 'README.md', 'package.json', '.gitignore']
with ZipFile(out, 'w', ZIP_DEFLATED) as archive:
    for entry in paths:
        path = root / entry
        for item in sorted(path.rglob('*')) if path.is_dir() else [path]:
            if item.is_file():
                archive.write(item, 'TeamTrail/' + str(item.relative_to(root)))
print(out)
