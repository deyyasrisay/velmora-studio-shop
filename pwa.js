(() => {
  if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol)) {
    addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
  let installPrompt;
  const button=document.createElement('button');
  button.textContent='Install app';button.className='btn app-install';button.hidden=true;
  button.setAttribute('aria-label','Install VELMORA Studio app');
  document.body.appendChild(button);
  addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;button.hidden=false});
  function showInstallHelp(){const message='Chrome/Edge: open the browser menu → Install app or Add to Home screen. iPhone/iPad: Safari → Share → Add to Home Screen. If installation is unavailable, keep using VELMORA in your browser. Internet is required for checkout and shared updates.';const help=document.querySelector('[data-install-help]');if(help){help.hidden=false;help.textContent=message;}window.dispatchEvent(new CustomEvent('studio:install-help',{detail:{message}}));}
  window.VelmoraInstall=async()=>{const prompt=installPrompt;installPrompt=null;button.hidden=true;if(!prompt){showInstallHelp();return}try{await prompt.prompt();const choice=await prompt.userChoice;if(choice?.outcome!=='accepted')showInstallHelp()}catch{showInstallHelp()}};
  button.addEventListener('click',()=>window.VelmoraInstall());
  addEventListener('appinstalled',()=>{button.hidden=true;installPrompt=null});
})();
