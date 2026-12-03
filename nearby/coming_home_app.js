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
  var b,d,strip,figure,print,caption,artSig='';
  function updateIllustration(data){
    if(byBowl||!window.FBWinterArt)return;
    var s=FBWinterArt.status(),key=s?s.day+'|'+s.routine+'|'+new Date().getHours():'archive';
    if(app==='station'||app==='two-candles'){return;} // keep full-screen controls compact
    if(!s){if(figure)figure.remove();figure=null;print=null;caption=null;artSig='';return;}
    if(!figure||!figure.isConnected){figure=el('figure','ch-app-figure');print=el('canvas','ch-app-print');print.width=160;print.height=80;print.setAttribute('aria-hidden','true');caption=el('figcaption','ch-app-print-caption');figure.append(print,caption);strip.insertBefore(figure,b);artSig='';}
    if(key!==artSig){FBWinterArt.illustration(print.getContext('2d'),app,s);print.dataset.day=s.day;artSig=key;}
    var last=data.scenes[data.scenes.length-1].scene;
    caption.textContent=tr(last.title)+' · '+last.start;
  }
  function open(){
    var content=C.appChapter(app);if(!content||!content.scenes.length||d)return;
    d=el('dialog','ch-app-dialog');d.setAttribute('data-fbt-skip','');d.setAttribute('aria-label',tr(title));if(strip.classList.contains('ch-app-standalone'))d.classList.add('ch-app-paper');
    var x=el('button','ch-app-close',tr(close));x.type='button';x.onclick=function(){d.close();};
    var heading=el('h2','',tr(title));
    if(d.classList.contains('ch-app-paper')){var head=el('header','ch-app-head');head.append(heading,x);d.appendChild(head);}
    else d.append(x,heading);
    d.appendChild(el('p','ch-app-context',tr(fiction)));
    if(app==='counting-sleeps'&&C.sleepsToArrival()!==null)d.appendChild(el('p','ch-app-context',tr(sleeps)+C.sleepsToArrival()));
    content.scenes.slice().sort(function(a,b){return a.scene.start.localeCompare(b.scene.start);}).forEach(function(row){
      var s=row.scene,section=el('section','ch-app-story');
      section.appendChild(el('h3','',tr(s.title)));
      var date=el('p','ch-app-date',s.start+' · '+tr(note));
      if(d.classList.contains('ch-app-paper'))section.appendChild(date);
      if(window.FBWinterMoments){
        FBWinterMoments.attach(section,s,tr(['Watch the moment','看看这一刻','睇吓呢一刻','Ver el momento','Veure el moment']));
        // The same animation serves pixel-town pages; only the paper dialog supplies its control styling.
        if(d.classList.contains('ch-app-paper')&&document.documentElement.classList.contains('skin-ah')){
          var replay=section.querySelector('.ch-family-replay');if(replay)replay.removeAttribute('style');
        }
      }
      if(!date.parentNode)section.appendChild(date);
      tr(s.text).split('\n').forEach(function(line){section.appendChild(el('p','ch-app-line',line));});
      var a=el('a','ch-app-town',tr(town));a.href='/nearby/?at='+encodeURIComponent('/nearby/'+s.place+'/');a.target='_top';
      section.appendChild(a);d.appendChild(section);
    });
    if(content.seasonal)d.appendChild(el('p','ch-app-invitation',tr(content.seasonal)));
    d.appendChild(el('p','ch-app-invitation',tr(content.invitation)));
    if(window.FBWinterSound){var listen=el('button','ch-app-entry');listen.type='button';FBWinterSound.attach(listen,app,tr(['Listen to the winter room','听听冬日的声音','聽吓冬日嘅聲音','Escuchar el invierno','Escoltar l’hivern']),tr(['Stop sound','停止声音','停止聲音','Parar sonido','Aturar el so']));if(d.classList.contains('ch-app-paper')){var sound=el('div','ch-app-actions');sound.appendChild(listen);d.appendChild(sound);}else d.appendChild(listen);}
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
      }else {
        strip.classList.add('ch-app-standalone');
        if(footer&&footer.parentNode)footer.parentNode.insertBefore(strip,footer);
        else if(main&&main.parentNode)main.parentNode.insertBefore(strip,main.nextSibling);
        else document.body.appendChild(strip);
      }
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
  // In paper apps, the optional story uses the host's own palette, type and controls.
  // Embedded Station and the town's bowl retain their compact, scene-specific styles.
  css.textContent+=".ch-app-standalone{display:grid;justify-items:center;gap:12px;width:100%;max-width:40rem;margin:24px auto 16px;padding:0 16px}\n.ch-app-figure{display:grid;justify-items:center;gap:8px;width:min(100%,240px);margin:0}\nhtml.skin-ah .ch-app-print{box-sizing:border-box;border-color:var(--ahp-line);border-radius:18px;box-shadow:var(--ahp-shadow)}\nhtml.skin-ah .ch-app-print-caption{font:400 .875rem/1.35 var(--ahp-ui);color:var(--ahp-ink2);margin:0}\nhtml.skin-ah :is(.ch-app-standalone .ch-app-entry,.ch-app-paper .ch-app-entry,.ch-app-paper .ch-app-close,.ch-app-paper .ch-family-replay){font:600 .9375rem/1.35 var(--ahp-ui);border:1px solid var(--ahp-line2);border-radius:999px;background:var(--ahp-card);color:var(--ahp-ink);min-height:44px;padding:8px 16px}\nhtml.skin-ah :is(.ch-app-standalone .ch-app-entry,.ch-app-paper .ch-app-entry,.ch-app-paper .ch-app-close,.ch-app-paper .ch-family-replay):is(:hover,:focus-visible){background:var(--ahp-soft);border-color:var(--ahp-accd)}\nhtml.skin-ah .ch-app-dialog.ch-app-paper{background:var(--ahp-card);color:var(--ahp-ink);border-color:var(--ahp-line2);box-shadow:var(--ahp-shadow);font:400 1rem/1.5 var(--ahp-ui)}\nhtml.skin-ah .ch-app-dialog.ch-app-paper :is(h2,h3){font:600 1.25rem/1.2 var(--ahp-say);color:var(--ahp-ink);margin:12px 0 8px}\nhtml.skin-ah .ch-app-dialog.ch-app-paper h2{font-size:1.55rem}\nhtml.skin-ah .ch-app-dialog.ch-app-paper :is(.ch-app-context,.ch-app-date){color:var(--ahp-ink2)}\nhtml.skin-ah .ch-app-dialog.ch-app-paper :is(.ch-app-story,.ch-app-invitation){border-color:var(--ahp-line)}\nhtml.skin-ah .ch-app-paper .ch-app-town{color:var(--ahp-accd)}\nhtml.skin-ah .ch-app-paper .ch-family-motion canvas{box-sizing:border-box;border:1px solid var(--ahp-line2);border-radius:8px}\nhtml.skin-ah .ch-app-paper .ch-winter-sound[aria-pressed=true]{background:var(--ahp-soft);color:var(--ahp-accd);border-color:var(--ahp-accd)}\nhtml.skin-ah .ch-app-paper .ch-family-replay:focus-visible{outline:2px solid var(--ahp-accd);outline-offset:3px}\nhtml.skin-ah .ch-app-dialog.ch-app-paper{padding:clamp(16px,4vw,24px);width:min(520px,calc(100% - 32px));overflow-wrap:anywhere}\nhtml.skin-ah .ch-app-paper .ch-app-head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:12px;margin:0 0 12px;padding:0}\nhtml.skin-ah .ch-app-paper .ch-app-head h2{float:none;clear:none;margin:0}\nhtml.skin-ah .ch-app-paper .ch-app-close{float:none;max-width:100%}\nhtml.skin-ah .ch-app-paper .ch-app-context{margin:0 0 8px}\nhtml.skin-ah .ch-app-paper .ch-app-story{margin:20px 0 0;padding:16px 0 0}\nhtml.skin-ah .ch-app-paper .ch-app-story h3{margin:0 0 4px}\nhtml.skin-ah .ch-app-paper .ch-app-story .ch-app-date{margin:0 0 12px}\nhtml.skin-ah .ch-app-paper .ch-family-motion{margin:0 0 16px!important}\nhtml.skin-ah .ch-app-paper .ch-family-motion canvas{margin:0 0 8px!important}\nhtml.skin-ah .ch-app-paper .ch-app-story .ch-app-line{margin:0 0 8px}\nhtml.skin-ah .ch-app-paper .ch-app-town{display:inline-flex;align-items:center;min-height:44px;margin:4px 0 0;padding:0}\nhtml.skin-ah .ch-app-paper .ch-app-invitation{margin:16px 0 0;padding:16px 0 0}\nhtml.skin-ah .ch-app-paper .ch-app-actions{margin:16px 0 0;padding:0}\nhtml.skin-ah .ch-app-paper .ch-app-actions .ch-winter-sound-status:empty{display:none}\nhtml.skin-ah :is(.ch-app-standalone,.ch-app-paper) button{max-width:100%;white-space:normal}\n@media(min-width:720px){.ch-app-standalone{margin-block:32px 16px}}\n";
  document.head.appendChild(css);
  function init(){mount();setInterval(mount,30000);if(app==='station')setInterval(function(){if(!strip||!strip.isConnected)mount();else stationMount(strip);},300);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('fbl:lang',function(){if(d)d.close();mount();});
})();
