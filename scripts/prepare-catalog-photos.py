"""Split approved generated sheets, preserve color, and encode responsive WebP/AVIF."""
import sys,json,pathlib
sys.path.insert(0,str(pathlib.Path('.tooling/python').resolve()))
from PIL import Image,ImageOps,features
root=pathlib.Path('public/catalog-real'); manifest_path=pathlib.Path('server/photo-manifest.json')
manifest=json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
plan=json.loads(pathlib.Path('server/catalog-plan.json').read_text(encoding='utf-8'))
def save_frame(frame,stem):
    ready=root/(stem+'-480.webp')
    if ready.exists() and (root/(stem+'-240.webp')).exists() and (root/(stem+'-480.avif')).exists():return '/'+ready.as_posix()
    frame=ImageOps.exif_transpose(frame).convert('RGB')
    urls={}
    for width in (240,480):
        img=frame.copy();img.thumbnail((width,width*2),Image.Resampling.LANCZOS)
        dest=root/(stem+f'-{width}.webp');img.save(dest,'WEBP',quality=85,method=6)
        urls[str(width)]='/'+dest.as_posix()
        if features.check('avif'):
            img.save(root/(stem+f'-{width}.avif'),'AVIF',quality=76,speed=6)
    return urls['480']
raw_root=pathlib.Path('.tmp/catalog-sheets/catalog-real')
for src in sorted([*root.glob('p??-v1.png'),*raw_root.glob('p??-v1.png')]):
    pid=src.name[:3];image=Image.open(src);w,h=image.size; galleries={}
    for row in range(2):
        galleries[str(row)]=[save_frame(image.crop((round(c*w/4),round(row*h/2),round((c+1)*w/4),round((row+1)*h/2))),f'{pid}-c{row}-g{c}') for c in range(4)]
    manifest[pid]=galleries
for sheet in plan['sheets']:
    src=root/(sheet['id']+'-v1.png')
    if not src.exists():src=raw_root/(sheet['id']+'-v1.png')
    if not src.exists():continue
    image=Image.open(src);w,h=image.size
    for row,p in enumerate(sheet['products']):
        pics=[save_frame(image.crop((round(c*w/5),round(row*h/4),round((c+1)*w/5),round((row+1)*h/4))),f'{p["id"]}-g{c}') for c in range(5)]
        manifest[p['id']]={'0':pics[:4],'1':[pics[4]],'all':pics}
pathlib.Path('server/photo-manifest.json').write_text(json.dumps(manifest,indent=2))
files=list(root.glob('*.webp'))+list(root.glob('*.avif'))
editorial=pathlib.Path('public/editorial')
for src in editorial.glob('*-v1.png'):
    image=Image.open(src).convert('RGB');image.thumbnail((1400,1000),Image.Resampling.LANCZOS)
    image.save(editorial/(src.stem.replace('-v1','')+'.webp'),'WEBP',quality=85,method=6)
print(json.dumps({'products':len(manifest),'optimizedFiles':len(files),'bytes':sum(p.stat().st_size for p in files),'avif':features.check('avif')}))
