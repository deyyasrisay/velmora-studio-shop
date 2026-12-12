import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
const source=await readFile('app.js','utf8');
const urls=[...new Set([...source.matchAll(/image\('([^']+)'\)/g)].map(m=>m[1]))];
await mkdir('public/catalog',{recursive:true});
await Promise.all(urls.map(async id=>{const path='public/catalog/'+id+'.jpg';try{const r=await fetch('https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=800&q=82',{signal:AbortSignal.timeout(20000)});if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error('unavailable');await writeFile(path,new Uint8Array(await r.arrayBuffer()));console.log('Bundled '+id)}catch{await copyFile('public/assets/velmora-campaign.png',path);console.log('Original campaign fallback: '+id)}}));
