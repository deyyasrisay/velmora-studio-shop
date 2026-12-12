"""Complete source handover with individual public media; private/runtime files excluded."""
from pathlib import Path
import argparse, hashlib, json, shutil, zipfile
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser()
parser.add_argument('--stage',help='Copy sanitized source to a NEW directory for clean verification.')
parser.add_argument('--output',default=str(ROOT/'deliverables/VELMORA-Studio-Final-2026-12-12.zip'))
args=parser.parse_args()
root_files=['README.md','DOWNLOAD.md','.gitignore','.env.example','package.json','package-lock.json','vercel.json','index.html','app.js','styles.css','world.css','report.css','reviews.css','realism.css','orbit.css','orbit.js','header-360-fix.css','compatibility.js','compatibility.css','auth.css','world.js','audio.js','commerce.js','invoice-pdf.js','pwa.js','sw.js','manifest.webmanifest','build.mjs','.openai/hosting.json']
blocked={'.git','.private','.android-signing','.tooling','.tmp','node_modules','.next','.cache','__pycache__','dist','build','coverage'}
files={ROOT/name for name in root_files}
for folder in ['assets','public','vendor','server','drizzle','docs','screenshots','tests','scripts','android']:
 for p in (ROOT/folder).rglob('*'):
  if not p.is_file() or p.is_symlink():continue
  rel=p.relative_to(ROOT)
  if any(part in blocked for part in rel.parts):continue
  if p.name.startswith('.env') and p.name!='.env.example':continue
  if p.suffix.lower() in {'.zip','.tar','.gz','.jks','.keystore','.idsig','.sqlite','.db','.pyc','.log'}:continue
  if folder=='assets' and p.name=='manifest.json':continue
  if rel.as_posix()=='server/assets.mjs':continue
  if folder=='scripts' and p.name in {'apply-report.py','finish-report.py','tidy-report.py'}:continue
  files.add(p)
files=sorted(files,key=lambda p:p.relative_to(ROOT).as_posix())
for p in files:
 assert p.is_file(),'Required source missing: '+str(p)
 assert p.resolve().is_relative_to(ROOT.resolve()),'Source escaped workspace'
 assert not any(part in blocked for part in p.relative_to(ROOT).parts)
if args.stage:
 stage=Path(args.stage).resolve()
 assert not stage.exists(),'Use a NEW staging directory; existing directories are never deleted.'
 stage.mkdir(parents=True)
 for p in files:
  dest=stage/p.relative_to(ROOT);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest)
 print(json.dumps({'staged':str(stage),'files':len(files),'publicFiles':sum(p.relative_to(ROOT).parts[0]=='public' for p in files)}))
else:
 dest=Path(args.output).resolve();dest.parent.mkdir(parents=True,exist_ok=True)
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for p in files:z.write(p,'VELMORA-Studio/'+p.relative_to(ROOT).as_posix())
 with zipfile.ZipFile(dest) as z:
  assert z.testzip() is None,'ZIP integrity failure'
  names=set(z.namelist())
  for name in root_files:assert 'VELMORA-Studio/'+name in names
  assert sum('/public/catalog-real/' in name for name in names)==3200
  assert not any('/node_modules/' in n or '/.private/' in n or '/.git/' in n or n.endswith('/.env') for n in names)
 print(json.dumps({'zip':str(dest),'files':len(files),'bytes':dest.stat().st_size,'MiB':round(dest.stat().st_size/1024**2,2),'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'publicFiles':sum(p.relative_to(ROOT).parts[0]=='public' for p in files)}))
