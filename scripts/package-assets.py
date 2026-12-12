"""Package original public media into browser-uploadable, reproducible release archives."""
from pathlib import Path
import zipfile,hashlib,json
root=Path(__file__).resolve().parent.parent;assets=root/'assets';assets.mkdir(exist_ok=True)
manifest=[]
for name,include in [('catalog-webp.zip',lambda p:p.suffix.lower()!='.avif'),('catalog-avif.zip',lambda p:p.suffix.lower()=='.avif')]:
 files=[p for p in (root/'public').rglob('*') if p.is_file() and p.name!='VELMORA-Studio-App.zip' and not p.name.endswith('-v1.png') and include(p)]
 target=assets/name
 with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for p in sorted(files):z.write(p,p.relative_to(root).as_posix())
 manifest.append({'file':name,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'files':len(files),'bytes':target.stat().st_size})
(assets/'manifest.json').write_text(json.dumps(manifest,indent=2))
print(json.dumps(manifest,indent=2))
