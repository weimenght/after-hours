/* Coming Home native app contributions: no storage, network or fake loans. */
(function(){
"use strict";
function tr(a){var l=window.FBL&&FBL.get?FBL.get():'en',i=['en','zh','zh-Hant','es','ca'].indexOf(l);return a[Math.max(0,i)]||a[0];}
function data(app){var C=window.FBCanon;return C&&C.appChapter&&C.appChapter(app);}
function active(){return window.FBCanon&&FBCanon.chapterPhase();}
function el(t,cls,txt){var e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function mountShelf(){
 var cfg=data('borrowed-pages'),anchor=document.querySelector('#house'),s=document.querySelector('.ch-family-shelf');
 if(!anchor||!cfg||!cfg.shelf.length){if(s)s.remove();return;}
 if(!s){s=el('section','ch-family-shelf');s.dataset.fbtSkip='';anchor.parentNode.insertBefore(s,anchor);}
 var key=cfg.shelf.map(x=>x.id).join('|')+'|'+(window.FBL&&FBL.get?FBL.get():'en');if(s.dataset.key===key)return;s.dataset.key=key;s.replaceChildren();
 s.appendChild(el('h2','',tr(['The family shelf','家里的书架','屋企嘅書架','El estante familiar','El prestatge familiar'])));
 s.appendChild(el('p','ch-family-shelf-note',tr(['Family keepsakes · not available to borrow','家庭纪念物 · 不可借阅','屋企紀念物 · 唔外借','Recuerdos familiares · no se prestan','Records familiars · no es deixen'])));
 cfg.shelf.forEach(function(item,i){var details=el('details','ch-family-book'),summary=el('summary','',tr(item.name));var book=el('span','ch-family-spine');book.setAttribute('aria-hidden','true');book.style.background=['#455c75','#a94d49','#947449'][i];summary.prepend(book);details.appendChild(summary);details.appendChild(el('p','',tr(item.note)));var row=cfg.scenes.find(r=>r.scene.id===item.id);if(row){var a=el('a','',tr(['Visit the family story','阅读家庭故事','睇屋企故事','Leer la historia familiar','Llegir la història familiar']));a.href='/nearby/?at='+encodeURIComponent('/nearby/'+row.scene.place+'/');details.appendChild(a);}s.appendChild(details);});
}
function prompt(container){
 var cfg=data('ask-popo');if(!container||!active()||!cfg||!cfg.scenes.length||!cfg.prompts.length)return;
 var details=el('details','ch-family-question');details.dataset.fbtSkip='';details.appendChild(el('summary','',tr(['An extra question for the winter table','冬日餐桌上的另一个问题','冬日飯枱嘅另一條問題','Otra pregunta para la mesa de invierno','Una altra pregunta per a la taula d’hivern'])));
 var day=Number(FBCanon.townDate().slice(-2));details.appendChild(el('p','',tr(cfg.prompts[day%cfg.prompts.length])));
 details.appendChild(el('p','ch-family-shelf-note',tr(['Ask it in person. It does not use your weekly question.','当面问吧。不占用你每周的问题。','當面問啦。唔會用咗你每週嗰條問題。','Pregúntalo en persona. No usa tu pregunta semanal.','Pregunta-ho en persona. No gasta la pregunta setmanal.'])));container.appendChild(details);
}
function menu(){var cfg=data('come-over');return active()&&cfg?cfg.menu.map(tr):[];}
window.FBWinterNative={menu:menu,prompt:prompt};
if(location.pathname.split('/').filter(Boolean)[0]==='borrowed-pages'){
 var style=el('style');style.textContent='.ch-family-shelf{margin:12px 0;padding:12px;border:1px solid currentColor;border-radius:8px}.ch-family-shelf h2{font-size:1rem;margin:0 0 5px}.ch-family-shelf-note{font-size:.85em;opacity:.85}.ch-family-book,.ch-family-question{margin-top:8px;border-top:1px solid currentColor;padding-top:5px}.ch-family-book summary,.ch-family-question summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px}.ch-family-spine{display:inline-block;width:12px;height:28px;border-radius:2px;border:1px solid #a68c6a}.ch-family-book p{margin:6px 0}.ch-family-book a{display:inline-block;color:inherit;text-decoration:underline;padding:6px 0}';document.head.appendChild(style);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountShelf);else mountShelf();
 addEventListener('fbl:lang',mountShelf);setInterval(mountShelf,30000);
}
})();
