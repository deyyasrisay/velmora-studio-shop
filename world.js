import * as THREE from './vendor/three.module.js';
// Original realtime silk. Oversized surface prevents exposed diagonal edges.
const host=document.createElement('div');host.id='world';host.setAttribute('aria-hidden','true');document.body.prepend(host);
const mobile=matchMedia('(max-width:760px)').matches,motion=matchMedia('(prefers-reduced-motion:reduce)');
let renderer,frame,last=0,elapsed=0,px=0,py=0,scroll=0;
try{
if(navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2))throw Error('Adaptive fabric poster');
renderer=new THREE.WebGLRenderer({antialias:!mobile,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1:1.5,Math.sqrt(2400000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,60);camera.position.z=10;
scene.add(new THREE.HemisphereLight('#f6ddba','#24180f',.4));const key=new THREE.PointLight('#ffe4bb',55,40,1.4);key.position.set(-3,4,5);scene.add(key);const fill=new THREE.DirectionalLight('#b49a7e',.65);fill.position.set(4,-3,4);scene.add(fill);
const geo=new THREE.PlaneGeometry(44,36,mobile?64:112,mobile?48:88),base=Float32Array.from(geo.attributes.position.array);
const silk=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:'#98714c',roughness:.48,metalness:0,sheen:1,sheenRoughness:.65,sheenColor:new THREE.Color('#f1d7b6'),side:THREE.DoubleSide}));silk.rotation.z=-.16;silk.position.z=-2;scene.add(silk);
function draw(now){frame=requestAnimationFrame(draw);if(document.hidden)return;if(now-last<(mobile?50:33))return;const dt=Math.min((now-last)/1000,.08);last=now;if(!motion.matches)elapsed+=dt;const t=elapsed*Math.PI*2/16,pos=geo.attributes.position;
for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1],fold=x*.94+y*.35;pos.array[i*3+2]=Math.sin(fold+t)*1.35+Math.sin(fold*2.05-t*.7)*.3+Math.cos(y*.52-x*.16+t*.65)*.4;}
pos.needsUpdate=true;geo.computeVertexNormals();const progress=Math.min(scroll/Math.max(1,document.documentElement.scrollHeight-innerHeight),1);camera.position.x=THREE.MathUtils.lerp(camera.position.x,motion.matches?0:px*.18+progress*.45,.045);camera.position.y=THREE.MathUtils.lerp(camera.position.y,motion.matches?0:py*.12-progress*.35,.045);camera.lookAt(0,0,0);key.position.x=-3+Math.sin(t*.8)*3;key.position.y=3+Math.cos(t*.6)*1.5;renderer.render(scene,camera);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1:1.5,Math.sqrt(2400000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight)});addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});addEventListener('scroll',()=>scroll=scrollY,{passive:true});document.addEventListener('visibilitychange',()=>last=performance.now());
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);host.classList.add('fabric-fallback')});
let active='';const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting&&e.target.dataset.scene!==active){active=e.target.dataset.scene;window.StudioSound?.play('scroll')}},{threshold:.3});addEventListener('studio:view',e=>{host.dataset.mode=e.detail.mode;observer.disconnect();document.querySelectorAll('[data-scene]').forEach(el=>observer.observe(el))});
window.worldInfo={renderer:'Three.js WebGLRenderer',version:THREE.REVISION,webgl:true,mobile,reduced:motion.matches,cycleSeconds:16,scene:'Deforming silk mesh, physical sheen, moving light, scroll camera parallax'};frame=requestAnimationFrame(draw);dispatchEvent(new CustomEvent('world:ready',{detail:{webgl:true}}));
}catch{host.classList.add('fabric-fallback');window.worldInfo={webgl:false,scene:'Fabric poster fallback'};dispatchEvent(new CustomEvent('world:ready',{detail:{webgl:false}}))}

