/* Original procedural soundtrack. No recordings or external audio files. */
(() => {
  let ctx, master, enabled=false, started=false, noise, lastHover=0;
  const voices=[];
  function init(){
    if(ctx)return;
    ctx=new(window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);
    const a=noise.getChannelData(0);let prev=0;for(let i=0;i<a.length;i++){prev=(prev+(Math.random()*2-1)*.04)/1.025;a[i]=prev;}
    [55,82.4069,110,164.8138].forEach((hz,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
      o.type='sine';o.frequency.value=hz;o.detune.value=i*2-3;g.gain.value=.008/(i+1);lfo.frequency.value=.08+i*.017;lg.gain.value=.002/(i+1);lfo.connect(lg).connect(g.gain);o.connect(g).connect(master);o.start();lfo.start();voices.push(o,lfo);
    });
    const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain();air.buffer=noise;air.loop=true;filter.type='lowpass';filter.frequency.value=320;g.gain.value=.025;air.connect(filter).connect(g).connect(master);air.start();voices.push(air);
  }
  function tone(hz,d=.12,vol=.045,delay=0,type='sine',end){if(!ctx||!enabled)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(hz,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02);}
  function whoosh(scale=1){if(!ctx||!enabled)return;const t=ctx.currentTime,n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();n.buffer=noise;f.type='bandpass';f.Q.value=.7;f.frequency.setValueAtTime(180,t);f.frequency.exponentialRampToValueAtTime(2400,t+.25*scale);f.frequency.exponentialRampToValueAtTime(240,t+.7*scale);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.2*scale);g.gain.exponentialRampToValueAtTime(.0001,t+.8*scale);n.connect(f).connect(g).connect(master);n.start(t);n.stop(t+.85*scale);}
  function play(name){if(!enabled||!ctx||document.hidden)return;switch(name){case'enter':whoosh(1.3);[164.81,246.94,329.63].forEach((h,i)=>tone(h,.9,.045,i*.12));break;case'scroll':whoosh(.6);break;case'hover':if(performance.now()-lastHover<90)return;lastHover=performance.now();tone(2200,.025,.015,0,'sine',1300);break;case'click':tone(520,.06,.027,0,'sine',270);break;case'product':whoosh(.9);tone(110,.5,.035);tone(440,.45,.025,.15);break;case'cart':[440,554.37,659.25].forEach((h,i)=>tone(h,.22,.04,i*.07));break;case'checkout':[220,329.63,440,554.37,659.25].forEach((h,i)=>tone(h,.7,.04,i*.12));break;case'error':tone(175,.18,.04,0,'triangle',135);tone(135,.2,.03,.12,'triangle',110);break;}}
  async function start(on=true){try{init();await ctx.resume();started=true;enabled=on;localStorage.setItem('velmora-sound',on?'on':'off');master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(on?.65:0,ctx.currentTime,.25);sync();return true}catch{enabled=false;sync();return false}}
  function sync(){document.querySelectorAll('[data-action="sound"]').forEach(b=>{b.setAttribute('aria-pressed',String(enabled));b.setAttribute('aria-label',enabled?'Sound on · mute sound':'Sound off · enable sound');b.title=enabled?'Sound on · mute':'Sound off · unmute';b.innerHTML=`<svg class="ui-icon speaker-icon ${enabled?'sound-playing':''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 6 8H3v8h3l5 4V4Z"/>${enabled?'<path class="sound-wave wave-one" d="M15 8a6 6 0 0 1 0 8"/><path class="sound-wave wave-two" d="M18 4a11 11 0 0 1 0 16"/>':'<path d="M3 3l18 18"/>'}</svg><span class="action-label">Sound</span>`})}

  window.StudioSound={start,play,sync,toggle:()=>start(!enabled),get enabled(){return enabled},get started(){return started}};
  document.addEventListener('pointerdown',()=>{if(!started&&localStorage.getItem('velmora-entered')==='1')start(localStorage.getItem('velmora-sound')==='on')},{once:true});
  document.addEventListener('pointerover',e=>{if(e.target.closest('button,a,input,select'))play('hover')});
  document.addEventListener('click',e=>{if(e.target.closest('button,a'))play('click')});
  document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume()});
})();
