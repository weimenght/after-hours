/* Original, optional, short winter atmosphere. No autoplay, files or persistent audio state. */
(function(){
"use strict";
var ctx=null,output=null,timeout=0,button=null,active=false;
function stop(){clearTimeout(timeout);active=false;if(output&&ctx){try{output.gain.cancelScheduledValues(ctx.currentTime);output.gain.setTargetAtTime(0,ctx.currentTime,.03);}catch(e){}}if(button){button.setAttribute('aria-pressed','false');button.textContent=button.dataset.play;}button=null;var old=ctx;ctx=null;output=null;if(old)setTimeout(function(){try{old.close();}catch(e){}},100);}
function tone(f,t,d,v,type){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(output);o.start(t);o.stop(t+d+.03);}
function air(t,d,f,v){var n=ctx.createBuffer(1,Math.floor(ctx.sampleRate*d),ctx.sampleRate),a=n.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*.6;var src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=n;filter.type='lowpass';filter.frequency.value=f;gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(v,t+.5);gain.gain.linearRampToValueAtTime(.0001,t+d);src.connect(filter);filter.connect(gain);gain.connect(output);src.start(t);src.stop(t+d);}
function play(place,b){if(active){stop();return;}var A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ctx=new A();output=ctx.createGain();output.gain.value=.16;output.connect(ctx.destination);ctx.resume().catch(stop);active=true;button=b;b.setAttribute('aria-pressed','true');b.textContent=b.dataset.stop;var t=ctx.currentTime+.05;
if(place==='station'){air(t,7,300,.28);for(var i=0;i<6;i++)tone(68+i%2*12,t+i*.68,.34,.09,'triangle');tone(310,t+3,1.3,.08,'sine');}
else if(place==='pine-wood'||place==='plaza'||place==='walk-with'||place==='window-radio'){air(t,7,460,.21);if(place==='plaza')for(var i=0;i<3;i++){tone(440,t+i*1.2,1.3,.08);tone(660,t+i*1.2,1,.035);}}
else {air(t,7,850,.09);for(var i=0;i<5;i++){tone(720+i%3*170,t+.6+i*1.2,.20,.06,'triangle');tone(1310,t+.65+i*1.2,.13,.018);}}
timeout=setTimeout(stop,7600);}catch(e){stop();}}
window.FBWinterSound={attach:function(b,place,playLabel,stopLabel){b.dataset.play=playLabel;b.dataset.stop=stopLabel;b.textContent=playLabel;b.setAttribute('aria-pressed','false');b.onclick=function(){play(place,b);};},stop:stop};
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();});window.addEventListener('pagehide',stop);
})();
