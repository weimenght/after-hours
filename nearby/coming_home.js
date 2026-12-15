/* Coming Home: dated family stories, never visitor progress. */
(function(){
  "use strict";
  var C=window.FBCanon;
  if(!C || !C.chapter || !C.physicalTown())return;
  var place=location.pathname.split('/')[2];
  if(!C.chapter.scenes.some(function(s){return s.place===place;}))return;
  var langMap={en:0,zh:1,'zh-Hans':1,tw:2,'zh-Hant':2,es:3,ca:4};
  function li(){return langMap[window.FBL&&FBL.get?FBL.get():'en']||0;}
  function tr(a){return a[li()]||a[0];}
  function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;}
  var words={
    close:['Close','关闭','關閉','Cerrar','Tancar'],
    earlier:['From the family album','家里的旧事','屋企嘅舊事','Del álbum familiar','De l’àlbum familiar'],
    current:['In the family story','家里的故事','屋企嘅故事','En la historia familiar','En la història familiar'],
    archive:['Winter 2026–2027 · family album','2026–2027 冬 · 家庭相册','2026–2027 冬 · 屋企相簿','Invierno 2026–2027 · álbum familiar','Hivern 2026–2027 · àlbum familiar'],
    sleeps:['Sleeps until Mei arrives: ','离 Mei 回来还有：','仲有幾多晚 Mei 返嚟：','Noches hasta que llega Mei: ','Nits fins que arriba la Mei: ']
  };
  var button,dialog,art,observer,observed,signature='',stationLive,stationLiveDate; var animations=new Map();
  function stories(){return C.chapterScenes(place);}
  function show(){
    if(dialog&&dialog.open)return;
    if(window.FBChapter)FBChapter.hide();
    dialog=el('dialog','ch-home-dialog');dialog.dataset.fbtSkip='';
    dialog.setAttribute('aria-label',tr(C.chapter.title));
    var close=el('button','ch-home-close',tr(words.close));close.type='button';close.onclick=function(){dialog.close();};
    dialog.appendChild(close);dialog.appendChild(el('h2','',tr(C.chapter.title)));
    dialog.appendChild(el('p','ch-home-label',tr(words.archive)));
    if(window.FBWinterSound){var listen=el('button','ch-home-replay');listen.type='button';FBWinterSound.attach(listen,place,tr(['Listen to the winter room','听听冬日的声音','聽吓冬日嘅聲音','Escuchar el invierno','Escoltar l’hivern']),tr(['Stop sound','停止声音','停止聲音','Parar sonido','Aturar el so']));dialog.appendChild(listen);}
    var rows=stories();
    rows.slice().sort(function(a,b){return a.scene.start.localeCompare(b.scene.start);}).forEach(function(row){
      var s=row.scene,section=el('section','ch-home-story'), heading=el('h3','',tr(s.title));
      section.appendChild(heading);if(window.FBWinterMoments)FBWinterMoments.attach(section,s,tr(['Watch the moment','看看这一刻','睇吓呢一刻','Ver el momento','Veure el moment']));if(s.id==='arrival'||s.id==='departure')section.appendChild(stationPicture(s));
      section.appendChild(el('p','ch-home-label',s.start+' · '+tr(row.past?words.earlier:words.current)));
      tr(s.text).split('\n').forEach(function(line){section.appendChild(el('p','',line));});
      if(s.culturalNote){
        var note=s.culturalNote, margin=el('details','ch-home-margin');
        margin.appendChild(el('summary','',tr(note.label)));
        margin.appendChild(el('p','',tr(note.text)));
        var source=el('a','',note.work);
        source.href=note.url;
        source.referrerPolicy='no-referrer';
        margin.appendChild(source);
        section.appendChild(margin);
      }
      dialog.appendChild(section);
    });
    dialog.addEventListener('close',function(){if(window.FBWinterSound)FBWinterSound.stop();if(window.FBWinterMoments)FBWinterMoments.stopAll(dialog);stopPictures(dialog);dialog.remove();dialog=null;if(button&&button.isConnected)button.focus();});
    document.body.appendChild(dialog);dialog.showModal();close.focus();
  }
  function placeArt(){
    if(!art||!observed)return;
    var a=observed.getBoundingClientRect(),p=art.parentElement.getBoundingClientRect(),k=Math.min(a.width/160,a.height/110);
    art.style.left=(a.left-p.left+(a.width-160*k)/2)+'px';art.style.top=(a.top-p.top+(a.height-110*k)/2)+'px';
    art.style.width=160*k+'px';art.style.height=110*k+'px';
  }
  function pixel(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function rect(g,x,y,w,h,c){pixel(g,Math.round(x),Math.round(y),Math.round(w),Math.round(h),c);}
  function person(g,id,x,y,scale,outside,asleep){
    var W=window.FBWorld;if(!W)return;
    var opts={asleep:!!asleep}, draw=W['draw'+id[0].toUpperCase()+id.slice(1)];
    if(!draw)return;
    if(id==='mei'&&outside&&W.meiLook){opts.look=Object.assign({},W.meiLook(),{top:'puffer',acc:'beanie'});}
    if(id==='popo'&&outside&&W.popoLook&&C.townDate()>='2026-12-25')opts.look=Object.assign({},W.popoLook(),{scarf:['#a94d49','#d6a078']});
    draw(g,x,y,scale,opts);
  }
  // A short, non-interactive pixel vignette. Reuses the canonical portraits, not a new character design.
  // Memories can be replayed at any time. A live platform vignette appears only during the dated station window.
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function platformFrame(g,arrival,p,sceneDate){
    var sky=arrival?'#64788e':'#a9b9c3',x=Math.round(124-(arrival?Math.min(1,p*1.8):1-Math.max(0,(p-.42)/.58))*23);
    rect(g,0,0,160,90,sky);
    for(var i=0;i<4;i++){rect(g,8+i*42,12+i%2*4,22,2,arrival?'#8291a0':'#c3cdd2');}
    rect(g,0,31,160,24,'#536b5d');
    for(var i=0;i<9;i++){rect(g,i*19,28+i%3*3,12,19,'#536b5d');rect(g,i*19+3,25+i%3*3,6,8,'#63796c');}
    rect(g,0,49,160,41,'#a19786');rect(g,0,69,160,2,'#d7bd8b');
    for(var i=0;i<160;i+=12){rect(g,i,62,9,1,'#82796b');rect(g,i+5,78,7,12,'#766d61');}
    rect(g,0,80,160,2,'#443f3c');rect(g,0,87,160,2,'#443f3c');
    rect(g,8,21,64,36,'#a98769');rect(g,4,18,72,4,'#493d36');rect(g,11,14,58,4,'#795548');
    rect(g,16,31,12,16,'#f2c887');rect(g,21,31,1,16,'#705544');rect(g,16,38,12,1,'#705544');
    rect(g,45,33,12,24,'#63483a');rect(g,31,22,13,13,'#3e352e');rect(g,33,24,9,9,'#f0e3ca');rect(g,37,25,1,5,'#473d37');rect(g,37,29,4,1,'#473d37');
    rect(g,5,57,66,2,'#77604c');rect(g,78,44,15,3,'#684936');rect(g,80,47,2,8,'#49382d');rect(g,90,47,2,8,'#49382d');
    rect(g,94,21,2,32,'#413f39');rect(g,91,19,8,4,'#efd098');
    if(arrival)rect(g,87,24,15,20,'rgba(241,194,120,.08)');
    var W=window.FBWorld;
    // Keep the gift scarf out of the pre-Christmas memory even when replayed months later.
    var po={};if(W&&W.popoLook){po.look=Object.assign({},W.popoLook());if(sceneDate<'2026-12-25')po.look.scarf=null;else po.look.scarf=['#a94d49','#d6a078'];}
    if(W&&W.drawPopo)W.drawPopo(g,54,29,1,po);
    person(g,'wei',77,28,1,true,false);
    var bob=motion.matches?0:Math.round(Math.sin(p*40)*(arrival?p<.55:p>.42?1:0));
    person(g,'mei',x,28+bob,1,true,false);
    rect(g,x+24,52+bob,9,11,'#513d38');rect(g,x+26,49+bob,5,3,'#513d38');rect(g,x+25,53+bob,1,8,'#ac846b');
    var dogX=Math.round(arrival?81+Math.min(1,p*2)*16:97-Math.max(0,(p-.42)/.58)*15);
    if(W&&W.drawPet)W.drawPet(g,'dog',dogX,66,1,{step:motion.matches?0:Math.floor(p*12)%2});
  }
  function stopPictures(root){
    animations.forEach(function(id,cv){if(root.contains(cv)){cancelAnimationFrame(id);animations.delete(cv);}});
  }
  function playPicture(cv,arrival,sceneDate){
    if(animations.has(cv))cancelAnimationFrame(animations.get(cv));
    animations.delete(cv);
    var g=cv.getContext('2d');g.imageSmoothingEnabled=false;
    if(motion.matches){platformFrame(g,arrival,1,sceneDate);return;}
    var start=performance.now();
    function frame(t){
      if(!cv.isConnected||document.hidden){animations.delete(cv);return;}
      var p=Math.min(1,(t-start)/4200);platformFrame(g,arrival,p,sceneDate);
      if(p<1)animations.set(cv,requestAnimationFrame(frame));else animations.delete(cv);
    }
    platformFrame(g,arrival,0,sceneDate);animations.set(cv,requestAnimationFrame(frame));
  }
  function stationPicture(s,live){
    var wrap=el('div','ch-home-vignette'),cv=el('canvas','ch-home-memory');cv.width=160;cv.height=90;cv.setAttribute('aria-hidden','true');
    wrap.appendChild(cv);
    var arrival=s.id==='arrival';
    platformFrame(cv.getContext('2d'),arrival,1,s.start);
    var replay=el('button','ch-home-replay',tr(['Watch the moment','看看这一刻','睇吓呢一刻','Ver el momento','Veure el moment']));
    replay.type='button';replay.onclick=function(){playPicture(cv,arrival,s.start);};
    wrap.appendChild(replay);
    if(live)requestAnimationFrame(function(){if(cv.isConnected)playPicture(cv,arrival,s.start);});
    return wrap;
  }
  function stationScene(){
    if(place!=='station')return;
    var day=C.townDate(),active=C.meiRoutine&&C.meiRoutine()==='station';
    if(!active){if(stationLive){stopPictures(stationLive);stationLive.remove();}stationLive=null;stationLiveDate=null;return;}
    if(stationLive&&stationLive.isConnected&&stationLiveDate===day)return;
    var s=C.chapter.scenes.find(function(s){return s.place==='station'&&s.start===day;});
    if(!s||!button||!button.parentElement)return;
    if(stationLive){stopPictures(stationLive);stationLive.remove();}
    stationLive=el('div','ch-home-live');stationLive.dataset.fbtSkip='';stationLive.setAttribute('aria-label',tr(s.title));
    stationLive.appendChild(el('p','ch-home-label',tr(s.title)));
    // The station window is a train cabin; present the family's platform as a separate small framed view.
    stationLive.appendChild(stationPicture(s,true));button.insertAdjacentElement('afterend',stationLive);stationLiveDate=day;
  }
  function houseArt(){
    if(place!=='popos-house')return;
    var host=document.querySelector('.tk-scene'),cv=host&&host.querySelector('canvas:not(.ch-home-art)');
    if(!cv)return;
    if(!art){art=el('canvas','ch-home-art');art.width=160;art.height=110;art.setAttribute('aria-hidden','true');host.style.position='relative';host.appendChild(art);}
    if(cv!==observed){observed=cv;if(observer)observer.disconnect();if(window.ResizeObserver){observer=new ResizeObserver(placeArt);observer.observe(cv);}}
    placeArt();var g=art.getContext('2d');g.clearRect(0,0,160,110);
    var day=C.townDate(),n=C.sleepsToArrival();
    // A folded, continuous paper garland above the stove. Each open loop
    // is one remaining sleep; the tail shortens without moving the other links.
    if(n!==null&&n>0){
      pixel(g,20,64,2,1,'#594536');
      pixel(g,21,65,1,2,'#b89a76');
      for(var i=0;i<n;i++){
        var row=Math.floor(i/7),col=i%7,x=19+(row%2?6-col:col)*3,y=67+row*4;
        var c=i%2?'#f4e5bd':'#b45a50',edge=i%2?'#bfa77e':'#813e39';
        // Leave the middle transparent so the wall shows through the paper.
        pixel(g,x+1,y,3,1,c);pixel(g,x,y+1,1,2,c);pixel(g,x+4,y+1,1,2,edge);
        pixel(g,x+1,y+3,3,1,edge);
        if(i>0&&col===0)pixel(g,x+2,y-1,1,1,c);
      }
    }
    // The date never forces snow; cooler window panes are local to the winter chapter.
    if(C.chapterPhase()&&window.FBWorld&&FBWorld.phase&&FBWorld.phase()==='day'){pixel(g,23,31,4,8,'#9aadc0');pixel(g,28,31,5,8,'#9aadc0');pixel(g,129,71,4,4,'#9aadc0');pixel(g,134,76,5,5,'#9aadc0');}
    // A paper note belongs to the fridge, not a second floating UI.
    if(day>='2026-12-03'&&day<='2026-12-19'||day>='2027-01-11'&&day<='2027-01-17'){pixel(g,64,86,6,4,'#f0e2c7');pixel(g,65,87,4,1,'#8d7961');pixel(g,65,89,3,1,'#8d7961');}
    if(C.meiPresent()&&day<='2026-12-24'){pixel(g,36,87,7,3,'#8e6740');pixel(g,37,87,2,1,'#d2a25f');pixel(g,40,87,2,1,'#d2a25f');}
    if(day>='2026-12-24'&&day<='2027-01-06'){pixel(g,35,47,6,1,'#a94d49');pixel(g,52,47,3,1,'#a94d49');}
    if(day==='2026-12-31'){for(var j=0;j<6;j++)pixel(g,35+j%3,45+Math.floor(j/3),1,1,'#738044');}
    if(day==='2027-01-06'){pixel(g,35,45,6,2,'#c88a4a');pixel(g,36,45,4,1,'#d8b26e');}
    // Quiet family preparations on existing surfaces; no new hit targets or visitor state.
    if(day>='2026-12-07'&&day<='2027-01-10'){
      // Her ordinary cup on the upstairs table, between (not on) the candles.
      pixel(g,46,45,3,3,'#e7d8be');pixel(g,49,46,1,1,'#e7d8be');pixel(g,46,45,3,1,'#866747');
    }
    if(day>='2026-12-03'&&day<='2026-12-19'){
      // Mei's postcard pinned on the front-room wall.
      pixel(g,113,68,8,5,'#eee1c8');pixel(g,117,67,1,1,'#a94d49');pixel(g,114,70,3,2,'#8299a9');
    }
    if(day>='2026-12-01'&&day<='2026-12-19'){
      // An open, cloth-bound album: a centre crease, two angled leaves,
      // warm photo-paper borders and anonymous miniature silhouettes.
      pixel(g,106,80,19,1,'#634b38');
      pixel(g,108,74,15,6,'#70533f');
      pixel(g,107,73,7,6,'#d6c29a');pixel(g,116,73,7,6,'#d6c29a');
      pixel(g,108,73,6,5,'#f0e3c7');pixel(g,116,73,6,5,'#f0e3c7');
      pixel(g,109,74,4,3,'#baa78c');pixel(g,117,74,4,3,'#a6b3b1');
      pixel(g,110,74,2,1,'#705747');pixel(g,110,75,1,2,'#856a56');
      pixel(g,118,74,1,1,'#795d4b');pixel(g,118,75,2,2,'#b38e81');
      pixel(g,114,74,2,5,'#9d7956');
      pixel(g,108,78,6,1,'#b89a76');pixel(g,116,78,6,1,'#b89a76');
    }
    if(day>='2026-12-07'&&day<='2027-01-06'){
      for(var q=0;q<7;q++){var lx=86+q*5;pixel(g,lx,64+q%2,1,1,q%2?'#a94d49':'#e9b56c');}
    }
    // Existing bust sprite, seated in the front room, only at the single Madrid routine location.
    if(C.meiRoutine&&C.meiRoutine()==='popos-house'&&C.townHour()>=12&&C.townHour()<23){person(g,'mei',96,66,1,false,false);}
    // Travel bag on the front-room floor, clear of the postcard box and window.
    if(C.meiPresent()&&(day<='2026-12-23'||day>='2027-01-07')){pixel(g,126,90,12,7,'#513d38');pixel(g,127,91,10,5,'#8c6655');pixel(g,130,88,4,2,'#513d38');pixel(g,128,91,1,5,'#bc9a7f');}
    // A folded scarf in the front room after the gift; never imply Popo is wearing it when elsewhere.
    if(day>='2026-12-25'&&day<='2027-03-20'){pixel(g,83,69,6,1,'#634b38');pixel(g,85,70,4,8,'#a94d49');pixel(g,88,72,2,7,'#d6a078');}
  }
  var barArt,housePanelObserver;
  function barScene(){
    if(place!=='next-door')return;
    var stage=document.querySelector('#stage-counter-box'),W=window.FBWorld;
    if(!stage||!W)return;
    var show=C.meiRoutine&&C.meiRoutine()==='next-door'&&(!W.host||W.host().who!=='mei');
    if(!show){if(barArt)barArt.remove();barArt=null;return;}
    if(!barArt){barArt=el('canvas','ch-home-bar-person');barArt.width=40;barArt.height=45;barArt.setAttribute('aria-hidden','true');stage.appendChild(barArt);}
    var g=barArt.getContext('2d');g.clearRect(0,0,40,45);
    rect(g,8,37,25,3,'#614634');rect(g,11,40,3,5,'#49382d');rect(g,28,40,3,5,'#49382d');
    person(g,'mei',4,5,1,false,false);
  }
  // Cache the real-date lookup and sprite appearance for the hot render loops.
  // Madrid minute changes are reflected within one second, without Intl work on every frame.
  var visualSecond=-1,visualDay,visualRoutine;
  function visualClock(){var now=Math.floor(Date.now()/1000);if(now!==visualSecond){visualSecond=now;visualDay=C.townDate();visualRoutine=C.meiRoutine&&C.meiRoutine();}}
  // Hooks for the existing landscape render loops: no new canvases or visitor action.
  window.FBComingHome={
    plaza:function(g,w,h,ground){
      visualClock();if(visualDay>='2027-01-05'&&visualDay<='2027-01-06'){
        for(var x=6;x<w-6;x+=12){var y=Math.round(ground+3+Math.sin(x/18)*3);rect(g,x,y,2,2,'#e9b56c');}
      }
      if(visualRoutine==='plaza'){var scale=.65;person(g,'mei',Math.round(w*.10),Math.round(h*.81)-21,scale,true,false);}
    },
    forest:function(g,w,ground){
      visualClock();if(visualRoutine==='pine-wood'){
        var x=Math.round(w*.20);person(g,'wei',x-18,ground-22,.65,true,false);person(g,'mei',x+4,ground-21,.65,true,false);
      }
    }
  };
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
  // Keep the archive in the active station layer at the mutation checkpoint,
  // before a new full-screen porthole can cover the body-level button.
  // Only station container lifecycle changes trigger this observer; animation
  // and canvas updates elsewhere do not remount the archive.
  var stationObserver;
  function stationContainer(node){
    return node && node.nodeType===1 &&
      (node.matches('.pl-port,.cb-board,.cb-ticket') ||
       !!node.querySelector('.pl-port,.cb-board,.cb-ticket'));
  }
  function stationLayoutChanged(records){
    return records.some(function(record){
      if(record.type==='attributes')return record.target.matches('.pl-port,.cb-board,.cb-ticket');
      if(record.target.nodeType===1&&record.target.matches('.pl-port,.cb-board,.cb-ticket'))return true;
      return Array.prototype.some.call(record.addedNodes,stationContainer) ||
        Array.prototype.some.call(record.removedNodes,stationContainer);
    });
  }
  function syncStationMount(){
    if(!button||!button.isConnected)mount();
    else stationMount(button.parentElement);
  }
  function watchStationLayout(){
    if(stationObserver)return;
    stationObserver=new MutationObserver(function(records){
      if(stationLayoutChanged(records))syncStationMount();
    });
    stationObserver.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden']});
    // Keep the existing fallback for visibility changes not represented by a
    // DOM mutation (e.g. a CSS transition). It is no longer the primary mount.
    setInterval(syncStationMount,300);
  }
  function familyMenu(){
    if(place!=='next-door')return;
    var modal=document.querySelector('#codex-modal .modal'),hint=modal&&modal.querySelector('[data-t="menu.hint"]'),note=modal&&modal.querySelector('.ch-family-special'),day=C.townDate();
    if(!hint)return;
    if(day<'2026-12-07'||day>'2027-01-10'){if(note)note.remove();return;}
    if(!note){note=el('p','hint ch-family-special');note.dataset.fbtSkip='';hint.insertAdjacentElement('beforebegin',note);}
    note.textContent=tr(C.meiPresent()?["Family special · Mei's favourite dish. Popo can make it while she's here.","家里的特别菜 · Mei 最爱吃的菜。她在家这段日子，婆婆可以做给她吃。","屋企特別菜 · Mei 最鍾意食嗰味餸。佢喺屋企呢段日子，婆婆可以煮畀佢食。","Especial de la familia · El plato favorito de Mei. Popo puede preparárselo mientras esté aquí.","Especial de la família · El plat preferit de la Mei. La Popo l'hi pot preparar mentre sigui aquí."]:["Family special · Mei's favourite dish. Popo will make it when she's here.","家里的特别菜 · Mei 最爱吃的菜。她回来，婆婆就做给她吃。","屋企特別菜 · Mei 最鍾意食嗰味餸。佢返嚟婆婆就煮畀佢食。","Especial de la familia · El plato favorito de Mei. Popo se lo prepara cuando esté aquí.","Especial de la família · El plat preferit de la Mei. La Popo l'hi farà quan sigui aquí."]);
  }
  function mount(){
    var rows=stories();if(!rows.length){if(button)button.remove();if(art)art.getContext('2d').clearRect(0,0,160,110);return;}
    var phase=C.chapterPhase(),sleeps=C.sleepsToArrival(),sig=li()+'|'+rows.map(function(r){return r.scene.id+':'+r.past;}).join(',')+'|'+sleeps;
    if(!button||!button.isConnected){
      button=el('button','ch-home-entry');button.type='button';button.dataset.fbtSkip='';button.onclick=show;
      var main=document.querySelector('.tk-panel,main,#panel');
      if(place==='popos-house'&&main){
        // The townkit house has two flex children on desktop: scene and panel.
        // Keep the archive inside the scrolling panel, not as a third column.
        main.insertBefore(button,main.firstChild);
        if(!housePanelObserver){
          housePanelObserver=new MutationObserver(function(){
            if(button&&!button.isConnected&&stories().length)mount();
          });
          housePanelObserver.observe(main,{childList:true});
        }
      }
      else if(place==='next-door'){
        // Next Door is a CSS-grid shell: outside main the button occupies an implicit row
        // under the absolute counter. Keep it in the scrollable counter room instead.
        var room=document.querySelector('#room-counter .room-inner');
        if(room)room.insertBefore(button,room.firstChild);
        else if(main)main.insertBefore(button,main.firstChild);
        else document.body.appendChild(button);
      }else if(place==='station'){
        // The station header is hidden in the embedded town. Keep this strip
        // in the body, outside both the header and the animated cabin.
        var strip=el('section','ch-home-station-strip');
        strip.dataset.fbtSkip='';button.classList.add('ch-home-station-entry');
        strip.appendChild(button);
        if(main&&main.parentNode===document.body)document.body.insertBefore(strip,main);
        else document.body.appendChild(strip);
      }else if(place==='pine-wood'||place==='plaza'){button.classList.add('ch-home-landscape');document.body.appendChild(button);}
      else if(main&&main.parentNode)main.parentNode.insertBefore(button,main);
      else {button.classList.add('ch-home-landscape');document.body.appendChild(button);}
      signature='';
    }
    if(sig!==signature){button.textContent=tr(C.chapter.title)+(phase?' · '+tr(phase.slice(1)):' · '+tr(words.earlier));if(sleeps!==null&&place==='popos-house')button.textContent+=' · '+tr(words.sleeps)+sleeps;signature=sig;}
    houseArt();barScene();familyMenu();if(place==='station')stationMount(button.parentElement);stationScene();
  }
  var style=el('style');style.textContent='.ch-home-entry{display:block;box-sizing:border-box;margin:10px auto;padding:10px 14px;max-width:calc(100% - 24px);min-height:44px;border:1px solid #b79a64;color:#f4e6c4;background:#39281e;font:inherit;cursor:pointer;text-align:center}.ch-home-landscape{position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));margin:0;z-index:4;max-width:min(55vw,260px);font-size:14px}.ch-home-entry:focus-visible,.ch-home-close:focus-visible{outline:2px solid #f6b73c}.ch-home-dialog{box-sizing:border-box;width:min(540px,92vw);max-height:85vh;overflow:auto;padding:18px;color:#f4e6c4;background:#2d2019;border:2px solid #b79a64;font:inherit;line-height:1.5}.ch-home-dialog::backdrop{background:rgba(10,8,14,.7)}.ch-home-dialog h2,.ch-home-dialog h3{color:#f6c84a;clear:both}.ch-home-story{border-top:1px solid #806044;margin-top:16px;padding-top:8px}.ch-home-story p{margin:7px 0}.ch-home-label{font-size:.85em;opacity:.85}.ch-home-close{float:right;min-height:44px;color:inherit;background:#493221;border:1px solid #b79a64;padding:6px 12px;font:inherit;cursor:pointer}.tk-scene canvas.ch-home-art{position:absolute;pointer-events:none;image-rendering:pixelated;object-fit:fill;max-width:none;max-height:none;z-index:2}';
  style.textContent+='.ch-home-memory{display:block;width:100%;max-width:480px;height:auto;image-rendering:pixelated;margin:8px auto}.ch-home-bar-person{position:absolute;pointer-events:none;left:18%;bottom:21px;width:60px;height:auto;image-rendering:pixelated;z-index:4}';
  style.textContent+='.tk-panel>.ch-home-entry{margin:0 0 12px;max-width:100%;width:100%}#room-counter .ch-home-entry{position:relative;z-index:1;margin:0 0 10px;max-width:100%;width:100%}.ch-home-station-strip{position:relative;z-index:31;flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:8px;max-width:100%;padding:2px 6px;box-sizing:border-box;background:#2d2019}.cb-board .ch-home-station-strip,.pl-port .ch-home-station-strip{position:relative;z-index:2;background:transparent;color:inherit;margin-top:8px;flex-wrap:wrap}.ch-home-station-entry{margin:2px 0;flex:0 1 auto;font-size:15px;max-width:100%}.ch-home-station-strip:has(.ch-home-live) .ch-home-station-entry{max-width:48%}.ch-home-station-strip .ch-home-live{display:flex;align-items:center;gap:4px;flex:0 1 210px;min-width:0;margin:0}.ch-home-station-strip .ch-home-vignette{display:flex;align-items:center;gap:4px;min-width:0}.ch-home-station-strip .ch-home-memory{width:80px;max-width:40%;margin:0}.ch-home-station-strip .ch-home-replay{min-width:44px;padding:4px 6px;line-height:1.15}.ch-home-station-strip .ch-home-live>p{display:none}.ch-home-vignette{text-align:center}.ch-home-replay{min-height:44px;padding:6px 12px;border:1px solid #b79a64;color:#f4e6c4;background:#493221;font:inherit;cursor:pointer}.ch-home-live{max-width:220px;margin:0 auto 4px;text-align:center}.ch-home-live .ch-home-memory{max-width:160px;margin:2px auto}.ch-home-live .ch-home-replay{font-size:13px;min-height:44px}.ch-home-live p{margin:0}';
  style.textContent+='.pl-port .ch-home-station-strip{position:absolute;top:env(safe-area-inset-top,0px);left:0;right:0;margin:0;color:#f4e6c4}';
  style.textContent+='.ch-home-margin summary,.ch-home-margin a{box-sizing:border-box;min-height:44px;padding-block:10px;cursor:pointer}.ch-home-margin a{display:inline-block;color:inherit;text-decoration:underline}.ch-home-margin :focus-visible{outline:2px solid currentColor;outline-offset:2px}';
  document.head.appendChild(style);
  function init(){mount();setTimeout(mount,350);setInterval(mount,30000);if(place==='popos-house'&&!motion.matches)setInterval(function(){if(!document.hidden&&C.chapterPhase())houseArt();},700);if(place==='station')watchStationLayout();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('resize',placeArt);
  window.addEventListener('fbl:lang',function(){if(dialog&&dialog.open)dialog.close();signature='';if(stationLive){stopPictures(stationLive);stationLive.remove();stationLive=null;}mount();});
})();
