import './scripts/unpack-assets.mjs';
import {mkdir,copyFile,cp} from 'node:fs/promises';
import {resolve} from 'node:path';
const target=resolve(process.argv[2]||'dist');
await mkdir(target,{recursive:true});
for(const f of ['index.html','app.js','styles.css','world.css','report.css','reviews.css','realism.css','orbit.css','orbit.js','header-360-fix.css','compatibility.js','compatibility.css','auth.css','world.js','audio.js','commerce.js','invoice-pdf.js','pwa.js','sw.js','manifest.webmanifest'])await copyFile(f,resolve(target,f));
for(const f of ['vendor','public'])await cp(f,resolve(target,f),{recursive:true});
console.log('Static build ready: '+target);
