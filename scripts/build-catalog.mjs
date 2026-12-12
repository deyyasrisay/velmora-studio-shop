import fs from 'node:fs';
import vm from 'node:vm';
import '../commerce.js';
const src=fs.readFileSync('app.js','utf8'),section=src.slice(src.indexOf('  const image ='),src.indexOf('  const freshState'));
const products=vm.runInNewContext('(function(){'+section+';return seedProducts})()');
const night=['p01','p08','p11','p13','p18','p24','p25'],essentials=['p02','p03','p05','p09','p12','p17','p20','p22','p23'];
fs.mkdirSync('public/designs',{recursive:true});
for(const p of products){
 const color=p.hex,paths={
 hoodie:'M255 180Q235 125 265 100Q320 68 375 100Q405 125 385 180L447 195 525 390 465 414 414 290 422 570Q320 590 218 570L226 290 175 414 115 390 193 195Z',
 bomber:'M250 175L278 150Q320 170 362 150L390 175 452 198 520 390 462 415 416 300 418 550Q320 570 222 550L224 300 178 415 120 390 188 198Z',
 blazer:'M255 140L282 125 320 225 358 125 385 140 445 170 520 365 462 390 416 270 430 585 320 615 210 585 224 270 178 390 120 365 195 170Z',
 coat:'M235 140L185 165 105 310 155 340 218 250 194 625Q320 660 446 625L422 250 485 340 535 310 455 165 405 140 365 125 275 125Z',
 shirt:'M245 155L185 180 110 325 169 353 224 260 215 565Q320 585 425 565L416 260 471 353 530 325 455 180 395 155 360 140 280 140Z',
 knit:'M255 155Q320 192 385 155L443 180 530 390 465 413 414 292 422 570Q320 593 218 570L226 292 175 413 110 390 197 180Z',
 pants:'M225 145Q320 165 415 145L442 590 337 610 320 295 303 610 198 590Z',
 skirt:'M250 175L390 175Q400 350 460 590Q320 635 180 590Q240 350 250 175Z',
 dress:'M265 135L285 135 285 190Q320 210 355 190L355 135 375 135 390 245 365 310Q390 450 465 620Q320 665 175 620Q250 450 275 310L250 245Z',
 vest:'M260 160L285 150 320 245 355 150 380 160Q377 220 414 260L408 530 320 563 232 530 226 260Q263 220 260 160Z',
 tank:'M258 155L290 155 290 200Q320 230 350 200L350 155 382 155 395 300 405 535Q320 560 235 535L245 300Z',
 shorts:'M220 200Q320 220 420 200L440 470 337 480 320 335 303 480 200 470Z',
 bag:'M202 300Q320 275 438 300L465 550Q320 605 175 550Z',
 scarf:'M240 140L345 150Q280 340 410 540L315 595Q175 365 240 140Z'
 };
 let kind=/Hoodie/.test(p.name)?'hoodie':/Bomber/.test(p.name)?'bomber':/Blazer/.test(p.name)?'blazer':/Coat/.test(p.name)?'coat':/Trouser|Denim|Cargo/.test(p.name)?'pants':/Short$/.test(p.name)?'shorts':/Skirt/.test(p.name)?'skirt':/Dress/.test(p.name)?'dress':/Vest/.test(p.name)?'vest':/Tank/.test(p.name)?'tank':/Tote|Weekender|Crossbody/.test(p.name)?'bag':/Scarf|Wrap/.test(p.name)?'scarf':/Shirt|Overshirt|Poplin|Bomber|Blazer/.test(p.name)?'shirt':'knit';
 const details=kind==='hoodie'?'<path d="M272 170Q265 105 320 102Q375 105 368 170M290 185L294 285M350 185L346 285M266 430Q320 410 374 430L382 510Q320 525 258 510Z"/>':kind==='bomber'?'<path d="M320 160V557M224 520Q320 540 418 520M245 350L275 420M395 350L365 420M283 163Q320 190 357 163"/>':kind==='blazer'?'<path d="M282 130L252 220 320 275 386 220 358 130M320 225V602M242 390L285 395M355 395L398 390"/><circle cx="328" cy="345" r="5" fill="#cab697"/>':kind==='bag'?'<path d="M250 310V245Q250 160 320 160Q390 160 390 245V310" fill="none" stroke="url(#fabric)" stroke-width="22"/><path d="M202 350Q320 330 438 350"/>':kind==='pants'?'<path d="M220 170Q320 190 420 170M320 175V295M258 205L245 580M382 205L395 580"/>':kind==='coat'||kind==='shirt'||kind==='vest'?'<path d="M280 140L260 218 320 275 380 218 360 140M320 245V575M245 410L290 415M350 415L395 410"/><g fill="#c0a98d"><circle cx="326" cy="310" r="4"/><circle cx="326" cy="365" r="4"/><circle cx="326" cy="420" r="4"/></g>':'<path d="M255 177Q320 210 385 177M235 550Q320 575 405 550M267 260Q245 385 260 500M375 255Q395 385 380 505"/>';
 const extra=/Cargo/.test(p.name)?'<g fill="none" stroke="#28251e" stroke-opacity=".3" stroke-width="2"><path d="M210 320H285V405H210ZM355 320H430V405H355M210 338H285M355 338H430"/></g>':/Crossbody/.test(p.name)?'<path d="M215 340Q180 80 320 90Q470 85 430 340" fill="none" stroke="'+color+'" stroke-width="12"/>':/Weekender/.test(p.name)?'<path d="M180 370H460M205 345V548M435 345V548" fill="none" stroke="#30291f" stroke-opacity=".3" stroke-width="3"/>':'';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" viewBox="0 0 640 800"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e9e2d8"/><stop offset="1" stop-color="#c4b9a8"/></linearGradient><linearGradient id="fabric"><stop stop-color="${color}"/><stop offset=".22" stop-color="${color}"/><stop offset=".4" stop-color="#d2c7b8"/><stop offset=".49" stop-color="${color}"/><stop offset=".7" stop-color="${color}"/><stop offset="1" stop-color="#302a25"/></linearGradient><filter id="shadow"><feDropShadow dx="8" dy="18" stdDeviation="14" flood-color="#42382c" flood-opacity=".28"/></filter><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="640" height="800" fill="url(#bg)"/><ellipse cx="320" cy="665" rx="175" ry="15" fill="#8b7c68" opacity=".12"/><g filter="url(#shadow)"><path d="${paths[kind]}" fill="url(#fabric)" stroke="${color}" stroke-width="2"/><g fill="none" stroke="#272019" stroke-opacity=".22" stroke-width="2">${details}</g>${extra}</g><rect width="640" height="800" filter="url(#grain)" opacity=".025"/><text x="36" y="52" fill="#6a5944" font-family="Arial" font-size="12" letter-spacing="3">VELMORA / STUDIO STUDY</text><text x="36" y="754" fill="#6a5944" font-family="Arial" font-size="13">${p.name.toUpperCase()}</text><text x="604" y="754" text-anchor="end" fill="#6a5944" font-family="Arial" font-size="10">ORIGINAL ILLUSTRATION</text></svg>`;
 fs.writeFileSync('public/designs/'+p.id+'.svg',svg);p.image='public/designs/'+p.id+'.svg';p.images=[p.image];p.rating=0;p.collections=[...new Set([p.collection,...(night.includes(p.id)?['Night Shift']:[]),...(essentials.includes(p.id)?['Studio Essentials']:[])])];p.tags=[kind,p.fabric.split(' ')[0],p.collection];globalThis.Commerce.normalize(p);
}
fs.writeFileSync('server/seed.json',JSON.stringify(products,null,2));console.log('25 original, garment-specific catalog illustrations and server seed ready');
