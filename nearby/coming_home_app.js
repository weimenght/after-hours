/* Coming Home in after-hours: an optional read-only family note.
 * No invitation, countdown, diary, booking, wish or sharing state is read or written. */
(function(){
  "use strict";
  var C=window.FBCanon;if(!C||!C.appChapter)return;
  var path=location.pathname.split('/').filter(Boolean),app=path[0];
  var byBowl=app==='nearby'&&path[1]==='next-door';
  if(byBowl){
    app='mended';
  }else if(app==='nearby'){
    if(!/[?&]app=1(?:&|$)/.test(location.search))return;
    app=path[1];if(app!=='station'&&app!=='two-candles')return;
  }
  var langs={en:0,zh:1,'zh-Hans':1,tw:2,'zh-Hant':2,es:3,ca:4};
  function li(){return langs[window.FBL&&FBL.get?FBL.get():'en']||0;}
  function tr(a){return a[li()]||a[0];}
  function el(t,c,v){var n=document.createElement(t);if(c)n.className=c;if(v!=null)n.textContent=v;return n;}
  var title=['Coming Home · a family story','回家 · 家庭故事','返屋企 · 家庭故事','Volver a casa · una historia familiar','Tornar a casa · una història familiar'];
  var close=['Close','关闭','關閉','Cerrar','Tancar'];
  var fiction=['A dated story from Nearby, not a message, invitation or event for you.','Nearby 的有日期的故事，不是给你的消息、邀请或活动。','Nearby 有日期嘅故事，唔係畀你嘅訊息、邀請或者活動。','Una historia fechada de Nearby, no un mensaje, invitación ni evento para ti.','Una història datada de Nearby, no un missatge, invitació ni esdeveniment per a tu.'];
  var note=['From the family album','家里的旧事','屋企嘅舊事','Del álbum familiar','De l’àlbum familiar'];
  var town=['Read the story in Nearby','在 Nearby 阅读故事','喺 Nearby 睇故事','Leer la historia en Nearby','Llegir la història a Nearby'];
  var sleeps=['In the family story, sleeps until Mei arrives: ','故事中离 Mei 回来还有：','故事入面仲有幾多晚 Mei 返嚟：','En la historia familiar, noches hasta que llega Mei: ','A la història familiar, nits fins que arriba la Mei: '];
  var b,d,strip,print,caption,artSig='';
  function updateIllustration(data){
    if(byBowl||!window.FBWinterArt)return;
    var s=FBWinterArt.status(),key=s?s.day+'|'+s.routine:'archive';
    if(app==='station'||app==='two-candles'){return;} // keep full-screen controls compact
    if(!s){if(print)print.remove();if(caption)caption.remove();print=null;caption=null;artSig='';return;}
    if(!print||!print.isConnected){print=el('canvas','ch-app-print');print.width=160;print.height=80;print.setAttribute('aria-hidden','true');caption=el('p','ch-app-print-caption');strip.insertBefore(print,b);strip.insertBefore(caption,b);artSig='';}
    if(key!==artSig){FBWinterArt.illustration(print.getContext('2d'),app,s);print.dataset.day=s.day;artSig=key;}
    var last=data.scenes[data.scenes.length-1].scene;
    caption.textContent=tr(last.title)+' · '+last.start;
  }
  function open(){
    var content=C.appChapter(app);if(!content||!content.scenes.length||d)return;
    d=el('dialog','ch-app-dialog');d.setAttribute('data-fbt-skip','');d.setAttribute('aria-label',tr(title));
    var x=el('button','ch-app-close',tr(close));x.type='button';x.onclick=function(){d.close();};
    d.appendChild(x);d.appendChild(el('h2','',tr(title)));d.appendChild(el('p','ch-app-context',tr(fiction)));
    if(app==='counting-sleeps'&&C.sleepsToArrival()!==null)d.appendChild(el('p','ch-app-context',tr(sleeps)+C.sleepsToArrival()));
    content.scenes.slice().sort(function(a,b){return a.scene.start.localeCompare(b.scene.start);}).forEach(function(row){
      var s=row.scene,section=el('section','ch-app-story');
      section.appendChild(el('h3','',tr(s.title)));if(window.FBWinterMoments)FBWinterMoments.attach(section,s,tr(['Watch the moment','看看这一刻','睇吓呢一刻','Ver el momento','Veure el moment']));section.appendChild(el('p','ch-app-date',s.start+' · '+tr(note)));
      tr(s.text).split('\n').forEach(function(line){section.appendChild(el('p','',line));});
      var a=el('a','ch-app-town',tr(town));a.href='/nearby/?at='+encodeURIComponent('/nearby/'+s.place+'/');a.target='_top';
      section.appendChild(a);d.appendChild(section);
    });
    if(content.seasonal)d.appendChild(el('p','ch-app-invitation',tr(content.seasonal)));
    d.appendChild(el('p','ch-app-invitation',tr(content.invitation)));
    if(window.FBWinterSound){var listen=el('button','ch-app-entry');listen.type='button';FBWinterSound.attach(listen,app,tr(['Listen to the winter room','听听冬日的声音','聽吓冬日嘅聲音','Escuchar el invierno','Escoltar l’hivern']),tr(['Stop sound','停止声音','停止聲音','Parar sonido','Aturar el so']));d.appendChild(listen);}
    d.addEventListener('close',function(){if(window.FBWinterSound)FBWinterSound.stop();if(window.FBWinterMoments)FBWinterMoments.stopAll(d);d.remove();d=null;if(b&&b.isConnected)b.focus();});
    document.body.appendChild(d);d.showModal();x.focus();
  }
  function stationMount(strip){
    if(!strip||!strip.isConnected)return;
    // Popo's porthole sits above the boarding ticket. Her narration card is a sibling of the porthole.
    var port=document.querySelector('.pl-port:not(.out)');
    var board=document.querySelector('.cb-board');
    var target=port;
    if(!target && board && board.getClientRects().length && getComputedStyle(board).visibility!=='hidden' && Number(getComputedStyle(board).opacity)>.05){
      target=board.querySelector('.cb-ticket')||board;
    }
    if(target){if(strip.parentElement!==target)target.appendChild(strip);}
    else if(strip.parentElement!==document.body){var main=document.querySelector('main');if(main&&main.parentElement===document.body)document.body.insertBefore(strip,main);else document.body.appendChild(strip);}
  }
  function mount(){
    var data=C.appChapter(app);if(!data||!data.scenes.length){if(strip)strip.remove();return;}
    var bowl=byBowl&&document.getElementById('nd-mend');
    if(byBowl&&!bowl)return;
    if(!strip||!strip.isConnected){
      strip=el('aside','ch-app-strip');strip.setAttribute('data-fbt-skip','');b=el('button','ch-app-entry');b.type='button';b.onclick=open;strip.appendChild(b);
      var main=document.querySelector('main'),footer=document.querySelector('footer');
      // Full-screen embedded apps need a compact strip outside hidden header elements.
      if(byBowl){
        strip.classList.add('ch-bowl-album');
        bowl.after(strip);
      }else if(path[0]==='nearby'){
        strip.classList.add('ch-app-embedded');
        if(main&&main.parentNode)main.parentNode.insertBefore(strip,main);else document.body.appendChild(strip);
      }else if(footer&&footer.parentNode)footer.parentNode.insertBefore(strip,footer);
      else if(main&&main.parentNode)main.parentNode.insertBefore(strip,main.nextSibling);
      else document.body.appendChild(strip);
    }
    if(byBowl){
      b.textContent='📖';b.title=tr(title);b.setAttribute('aria-label',tr(title));
    }else b.textContent=tr(title);
    if(app==='station')stationMount(strip);
    updateIllustration(data);
  }
  var css=el('style');css.textContent='.ch-app-strip{text-align:center;padding:4px 10px;box-sizing:border-box;flex:none;position:relative}.ch-app-entry,.ch-app-close{font:inherit;min-height:44px;padding:7px 12px;cursor:pointer;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit}.ch-app-entry:focus-visible,.ch-app-close:focus-visible{outline:2px solid currentColor;outline-offset:3px}.ch-app-print{display:block;width:min(100%,240px);height:auto;image-rendering:pixelated;margin:0 auto;border:1px solid #b9a993;border-radius:4px}.ch-app-print-caption{font-size:.8em;margin:4px auto 8px}.ch-app-embedded{z-index:31;background:#2d2019;color:#f5e6c8}.ch-app-embedded .ch-app-entry{font-size:14px}.cb-board .ch-app-strip,.pl-port .ch-app-strip{position:relative;z-index:2;background:transparent;color:inherit;margin-top:8px;max-width:100%}.ch-app-dialog{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(520px,92vw);height:fit-content;max-height:86vh;max-height:86dvh;overflow:auto;overscroll-behavior:contain;padding:20px;background:#f6eee2;color:#2d2019;border:1px solid #b9a993;border-radius:16px;font:inherit;line-height:1.5;text-align:left}.ch-app-dialog::backdrop{background:rgba(10,8,14,.65)}.ch-app-close{float:right}.ch-app-dialog h2,.ch-app-dialog h3{clear:both}.ch-app-context,.ch-app-date{font-size:.88em;color:#66564a}.ch-app-story{border-top:1px solid #cbbca8;margin-top:12px;padding-top:8px}.ch-app-story p{margin:6px 0}.ch-app-town{display:inline-block;color:#82422b;text-decoration:underline;padding:8px 0}.ch-app-invitation{border-top:1px solid #cbbca8;padding-top:12px}@media(prefers-color-scheme:dark){.ch-app-dialog{background:#2d2019;color:#f6eee2;border-color:#806044}.ch-app-context,.ch-app-date{color:#d3bfa8}.ch-app-town{color:#f1bc83}}';
  css.textContent+='.pl-port .ch-app-strip{position:absolute;top:env(safe-area-inset-top,0px);left:0;right:0;margin:0;color:#f4e6c4}';
  css.textContent+='.ch-bowl-album{position:absolute;z-index:3;right:calc(4% + 50px);top:205px;padding:0}.ch-bowl-album .ch-app-entry{width:44px;padding:0;background:#39281e;color:#f4e6c4;border-radius:4px}@media(min-width:1024px){.ch-bowl-album{right:calc(4% + 62px);top:246px}}';
  document.head.appendChild(css);
  function init(){mount();setInterval(mount,30000);if(app==='station')setInterval(function(){if(!strip||!strip.isConnected)mount();else stationMount(strip);},300);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('fbl:lang',function(){if(d)d.close();mount();});
})();
