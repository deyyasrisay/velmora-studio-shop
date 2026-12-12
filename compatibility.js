/* ES5 boot guard and small platform shims for older, updated Android WebViews. */
(function(){
  var supported=true;try{new Function('var a; a ||= {}; return a?.value ?? 0;');}catch(e){supported=false;}
  if(!window.globalThis)window.globalThis=window;
  if(!window.structuredClone)window.structuredClone=function(value){return JSON.parse(JSON.stringify(value));};
  if(window.crypto&&!window.crypto.randomUUID&&window.crypto.getRandomValues)window.crypto.randomUUID=function(){var b=new Uint8Array(16);window.crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;var h=[];for(var i=0;i<16;i++)h.push(('0'+b[i].toString(16)).slice(-2));return h.slice(0,4).join('')+'-'+h.slice(4,6).join('')+'-'+h.slice(6,8).join('')+'-'+h.slice(8,10).join('')+'-'+h.slice(10).join('');};
  supported=supported&&!!window.fetch&&!!window.Promise&&!!window.ResizeObserver&&!!(window.crypto&&window.crypto.getRandomValues);
  if(!supported)document.addEventListener('DOMContentLoaded',function(){var box=document.createElement('section');box.setAttribute('role','alert');box.className='browser-compatibility';box.innerHTML='<h1>A newer browser is needed</h1><p>Update Chrome or Android System WebView, or open VELMORA in a current version of Chrome, Edge, Firefox, or Safari.</p><p>Your device can keep using the shop once its browser engine supports the required features.</p><a href="https://www.google.com/chrome/">Chrome browser information</a>';document.body.appendChild(box);});
})();
