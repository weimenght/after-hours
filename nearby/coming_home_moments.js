/* Quiet family memories: original pixel art, no rewards or visitor state. */
(function(){
"use strict";
var motion=matchMedia('(prefers-reduced-motion: reduce)'),playing=new Map();
function r(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function person(g,k,x,y,p,o){var W=window.FBWorld;if(W&&W['draw'+k])W['draw'+k](g,x,y,p,o||{});}
function pet(g,k,x,y,o){var W=window.FBWorld;if(W&&W.drawPet)W.drawPet(g,k,x,y,1,o||{});}
function room(g){r(g,0,0,160,90,'#e7d7bf');r(g,0,68,160,22,'#997052');r(g,10,10,42,34,'#654b38');r(g,12,12,38,30,'#91a4b4');r(g,30,12,2,30,'#654b38');r(g,12,27,38,2,'#654b38');r(g,8,44,46,3,'#8b6547');}
function chain(g,x,y,n,sway){for(var i=0;i<n;i++){var dx=i===n-1?sway:0;r(g,x+i%7*5+dx,y+Math.floor(i/7)*8+(i%2),5,7,i%2?'#f1e4cd':'#aa4b48');r(g,x+i%7*5+dx+1,y+Math.floor(i/7)*8+(i%2)+1,3,4,'#c1a98a');}}
function frame(g,id,p){
 g.clearRect(0,0,160,90);room(g);var t=motion.matches?1:p;
 if(id==='paper-chain'){chain(g,88,9,19,Math.sin(t*14)*2);person(g,'Popo',48,32,1,{});r(g,42,64,80,5,'#795538');r(g,45,69,74,16,'#b48a62');pet(g,'yuzu',106+Math.sin(t*7)*5,64,{step:Math.floor(t*8)%2});}
 else if(id==='first-coffee'||id==='last-coffee'){person(g,'Wei',53,26,1,{});person(g,'Mei',104,32,.9,{});r(g,0,61,160,5,'#6a432a');r(g,0,66,160,19,'#9d6842');var x=66+Math.round(t*30);r(g,x,53,12,8,'#eee1cc');r(g,x+12,55,3,4,'#eee1cc');r(g,x+2,54,8,2,'#5f3526');for(var j=0;j<3;j++)r(g,x+3+j*2,47-Math.round(t*4+j),1,3,'#d7c5af');}
 else if(id==='packing'||id==='suitcase-cat'){person(g,'Mei',52,29,1,{});r(g,86,62,50,5,'#76513b');r(g,91,43,41,20,'#543e35');r(g,93,45,37,16,'#aa8262');r(g,96,50,15,8,'#a94d49');r(g,112,49,13,9,'#e7d7b9');if(id==='suitcase-cat')pet(g,'miso',105,62,{asleep:t>.55});else{var y=23+Math.min(1,t*1.5)*29;r(g,111,y,13,7,'#74866e');r(g,112,y+1,10,2,'#b8c6aa');}}
 else if(id==='empty-chair'){r(g,90,41,4,30,'#76513b');r(g,116,41,4,30,'#76513b');r(g,90,41,30,4,'#76513b');r(g,91,65,29,4,'#76513b');person(g,'Wei',39,32,1,{});r(g,38,64,44,4,'#795538');r(g,56,56,10,8,'#f1e4cc');pet(g,'dog',92+Math.round(t*15),84,{asleep:t>.8,step:Math.floor(t*8)%2});}
}
var ids=['paper-chain','first-coffee','last-coffee','packing','suitcase-cat','empty-chair'];
function stop(cv){if(playing.has(cv))cancelAnimationFrame(playing.get(cv));playing.delete(cv);}
function attach(section,s,label){if(!ids.includes(s.id))return;var figure=document.createElement('figure');figure.className='ch-family-motion';var cv=document.createElement('canvas');cv.width=160;cv.height=90;cv.setAttribute('aria-hidden','true');cv.style.cssText='display:block;width:100%;max-width:320px;height:auto;image-rendering:pixelated;margin:8px auto';figure.style.margin='8px 0';figure.appendChild(cv);var g=cv.getContext('2d');frame(g,s.id,1);var b=document.createElement('button');b.type='button';b.className='ch-family-replay';b.textContent=label;b.style.cssText='min-height:44px;color:inherit;background:transparent;border:1px solid currentColor;border-radius:6px;padding:6px 10px;font:inherit';figure.appendChild(b);b.onclick=function(){stop(cv);if(motion.matches){frame(g,s.id,1);return;}var start=performance.now();function step(now){if(!cv.isConnected||document.hidden){stop(cv);return;}var p=Math.min(1,(now-start)/4500);frame(g,s.id,p);if(p<1)playing.set(cv,requestAnimationFrame(step));else playing.delete(cv);}playing.set(cv,requestAnimationFrame(step));};section.appendChild(figure);}
function stopAll(root){playing.forEach(function(_,cv){if(!root||root.contains(cv))stop(cv);});}
document.addEventListener('visibilitychange',function(){if(document.hidden)stopAll();});addEventListener('pagehide',function(){stopAll();});
window.FBWinterMoments={attach:attach,stopAll:stopAll,ids:ids};
})();
