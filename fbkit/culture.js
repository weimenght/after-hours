/* Cultural Commons: optional cultural metadata, no accounts, no playback, no persistent search history.
   Source: nearby-source/build/culture.js; copied into After Hours fbkit by release.py. */
(function(global){
  "use strict";
  if(global.FBCulture)return;
  var books=new Map(),lastBook=0,pendingBook=false;
  var langs=["en","zh","zh-Hant","es","ca"];
  var words={
    heading:["Find a real record","找一张真实的唱片","找一張真實的唱片","Busca un disco real","Cerca un disc de debò"],
    hint:["Search a title, musician or album. Your search goes to MusicBrainz for information only; no audio is played.","查找歌曲、音乐人或专辑。搜索词会发给 MusicBrainz，仅查询资料，不播放音乐。","查找歌曲、音樂人或專輯。搜尋詞會傳給 MusicBrainz，僅查詢資料，不播放音樂。","Busca una canción, músico o álbum. Tu búsqueda se envía a MusicBrainz solo para consultar datos; no reproduce audio.","Cerca una cançó, músic o àlbum. La cerca s'envia a MusicBrainz només per consultar dades; no reprodueix àudio."],
    query:["Title or name","标题或姓名","標題或姓名","Título o nombre","Títol o nom"],
    category:["Search for","查找类型","查找類型","Buscar","Cerca"],
    recording:["Recording","录音","錄音","Grabación","Enregistrament"],
    artist:["Artist","音乐人","音樂人","Artista","Artista"],
    "release-group":["Album","专辑","專輯","Álbum","Àlbum"],
    find:["Find it","查找","查找","Buscar","Cerca"],
    loading:["Looking…","正在查找…","正在查找…","Buscando…","Cercant…"],
    none:["No matches. Try a different title or name.","没找到。试试别的标题或姓名。","找不到。試試別的標題或姓名。","No hay resultados. Prueba otro título o nombre.","No hi ha resultats. Prova un altre títol o nom."],
    busy:["The catalogue is busy. Try again in a moment.","资料库正忙，请稍后重试。","資料庫正忙，請稍後再試。","El catálogo está ocupado. Inténtalo más tarde.","El catàleg està ocupat. Torna-ho a provar més tard."],
    unavailable:["The catalogue is unavailable. You can search MusicBrainz directly instead.","资料库暂时无法连接，也可以直接在 MusicBrainz 查找。","資料庫暫時無法連線，也可以直接在 MusicBrainz 查找。","El catálogo no está disponible. Puedes buscar directamente en MusicBrainz.","El catàleg no està disponible. Pots cercar directament a MusicBrainz."],
    external:["Search on MusicBrainz ↗","前往 MusicBrainz 查找 ↗","前往 MusicBrainz 查找 ↗","Buscar en MusicBrainz ↗","Cerca a MusicBrainz ↗"],
    source:["MusicBrainz ↗","MusicBrainz ↗","MusicBrainz ↗","MusicBrainz ↗","MusicBrainz ↗"],
    clear:["Clear","清除","清除","Borrar","Esborra"]
  };
  function t(key){var l=global.FBL&&FBL.get?FBL.get():document.documentElement.lang;return words[key][Math.max(0,langs.indexOf(l))];}
  function isbnQuery(q){var isbn=q.replace(/[\s-]/g,"");return /^(?:\d{13}|\d{9}[\dXx])$/.test(isbn)?"isbn:"+isbn.toUpperCase():q;}
  function normalizeBooks(data){
    return (Array.isArray(data&&data.docs)?data.docs:[]).filter(function(d){return d&&typeof d.title==="string"&&d.title.trim();}).slice(0,6).map(function(d){
      return {key:typeof d.key==="string"&&/^\/?(?:works\/)?OL\d+W$/.test(d.key)?"/works/"+d.key.split("/").pop():"",
        title:d.title.trim().slice(0,120),
        author_name:Array.isArray(d.author_name)?d.author_name.filter(function(a){return typeof a==="string";}).slice(0,8).map(function(a){return a.slice(0,120);}):[],
        first_publish_year:Number.isInteger(d.first_publish_year)?d.first_publish_year:null,
        cover_i:Number.isSafeInteger(d.cover_i)&&d.cover_i>0?d.cover_i:null};
    });
  }
  function fetcher(){return global.fetch.bind(global);}
  async function searchBooks(query){
    var q=String(query||"").trim();if(q.length<2||q.length>120)throw Error("query");
    var params=new URLSearchParams({limit:"6",fields:"key,title,author_name,first_publish_year,cover_i"});
    params.set("q",isbnQuery(q));var url="https://openlibrary.org/search.json?"+params.toString();
    if(books.has(url))return books.get(url);
    if(pendingBook||Date.now()-lastBook<1200)throw Error("busy");
    pendingBook=true;lastBook=Date.now();
    var control=new AbortController(),timer=setTimeout(function(){control.abort();},10000);
    try{
      var res=await fetcher()(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:control.signal});
      if(!res.ok)throw Error("unavailable");
      var results=normalizeBooks(await res.json());
      if(books.size>=20)books.delete(books.keys().next().value);
      books.set(url,results);return results;
    }finally{clearTimeout(timer);pendingBook=false;lastBook=Date.now();}
  }
  var kinds=["recording","artist","release-group"],mbid=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
  function musicURL(kind,id){return kinds.indexOf(kind)>=0&&typeof id==="string"&&mbid.test(id)?"https://musicbrainz.org/"+kind+"/"+id:"";}
  function externalMusic(kind,q){var u=new URL("https://musicbrainz.org/search");u.searchParams.set("query",q);u.searchParams.set("type",kind);u.searchParams.set("method","indexed");return u.href;}
  async function searchMusic(kind,query){
    var q=String(query||"").trim();if(kinds.indexOf(kind)<0||q.length<2||q.length>120)throw Error("query");
    var control=new AbortController(),timer=setTimeout(function(){control.abort();},10000);
    try{
      var r=await fetcher()("/api/culture/music",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"omit",cache:"no-store",referrerPolicy:"origin",body:JSON.stringify({type:kind,query:q}),signal:control.signal});
      if(r.status===429)throw Error("busy");if(!r.ok)throw Error("unavailable");
      var data=await r.json();if(!Array.isArray(data.results))throw Error("unavailable");
      return data.results.filter(function(x){return x&&x.type===kind&&musicURL(x.type,x.id)&&typeof x.title==="string"&&x.title.trim();}).slice(0,6);
    }finally{clearTimeout(timer);}
  }
  function el(tag,text){var e=document.createElement(tag);if(text!=null)e.textContent=text;return e;}
  function link(url,label){var a=el("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer";return a;}
  function mountMusic(host){
    if(!host||host.dataset.cultureMounted)return;
    host.dataset.cultureMounted="1";host.classList.add("fb-culture");
    if(!document.getElementById("fb-culture-style")){
      var style=el("style");style.id="fb-culture-style";style.textContent=".fb-culture{margin:24px 0 0;color:inherit;text-align:start;font:inherit;min-width:0}.fb-culture details{border:1px solid var(--ahp-line,var(--line,currentColor));border-radius:12px;padding:12px}.fb-culture summary{min-height:44px;display:list-item;align-content:center;cursor:pointer;font-weight:600}.fb-culture p{margin:8px 0;line-height:1.5;font-size:.9em}.fb-culture label{display:grid;gap:4px;margin:8px 0}.fb-culture input,.fb-culture select{min-height:44px;width:100%;min-width:0;box-sizing:border-box;border:1px solid var(--ahp-line,var(--line,currentColor));border-radius:8px;padding:8px 12px;font:inherit;color:inherit;background:var(--ahp-card,var(--paper,transparent))}.fb-culture .culture-actions{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.fb-culture button{min-height:44px}.fb-culture .culture-result{padding:12px 0;border-top:1px solid var(--ahp-line,var(--line,currentColor));overflow-wrap:anywhere}.fb-culture .culture-result strong,.fb-culture .culture-result small{display:block}.fb-culture a{color:inherit;text-decoration:underline;overflow-wrap:anywhere}.fb-culture .culture-result a{display:inline-block;padding:8px 0}.fb-culture :focus-visible{outline:2px solid currentColor;outline-offset:3px}.fb-culture [hidden]{display:none!important}";
      document.head.appendChild(style);
    }
    var details=el("details"),summary=el("summary"),hint=el("p"),form=el("form"),queryLabel=el("label"),queryText=el("span"),input=el("input"),kindLabel=el("label"),kindText=el("span"),select=el("select");
    input.type="search";input.required=true;input.minLength=2;input.maxLength=120;input.autocomplete="off";input.enterKeyHint="search";
    kinds.forEach(function(k){var opt=el("option");opt.value=k;select.appendChild(opt);});
    var acts=el("div");acts.className="culture-actions";
    var submit=el("button"),clear=el("button");submit.type="submit";clear.type="button";submit.className="btn";clear.className="btn ghost";acts.append(submit,clear);
    var status=el("p"),results=el("div"),external=link("https://musicbrainz.org/search","");
    status.setAttribute("role","status");status.setAttribute("aria-live","polite");external.hidden=true;
    queryLabel.append(queryText,input);kindLabel.append(kindText,select);form.append(queryLabel,kindLabel,acts);details.append(summary,hint,form,status,results,external);host.appendChild(details);
    var serial=0,state="",lastResults=[];
    function repaint(){summary.textContent=t("heading");hint.textContent=t("hint");queryText.textContent=t("query");kindText.textContent=t("category");Array.from(select.options).forEach(function(o){o.textContent=t(o.value);});submit.textContent=t("find");clear.textContent=t("clear");status.textContent=state?t(state):"";external.textContent=t("external");results.replaceChildren();
      lastResults.forEach(function(x){var card=el("div");card.className="culture-result";card.append(el("strong",x.title),el("small",[x.subtitle,x.year].filter(Boolean).join(" · ")),link(musicURL(x.type,x.id),t("source")));results.appendChild(card);});
    }
    function reset(){serial++;state="";lastResults=[];external.hidden=true;submit.disabled=false;repaint();}
    input.addEventListener("input",reset);select.addEventListener("change",reset);
    clear.addEventListener("click",function(){input.value="";reset();input.focus();});
    form.addEventListener("submit",async function(e){
      e.preventDefault();if(!form.reportValidity())return;
      var q=input.value.trim();if(q.length<2){input.focus();return;}
      var token=++serial,kind=select.value;state="loading";lastResults=[];submit.disabled=true;external.hidden=true;repaint();
      try{var data=await searchMusic(kind,q);if(token!==serial)return;lastResults=data;state=data.length?"":"none";}
      catch(error){if(token!==serial)return;state=error.message==="busy"?"busy":"unavailable";}
      finally{if(token===serial){submit.disabled=false;external.href=externalMusic(kind,q);external.hidden=false;repaint();}}
    });
    global.addEventListener("fbl:lang",repaint);repaint();
  }
  global.FBCulture={searchBooks:searchBooks,searchMusic:searchMusic,mountMusic:mountMusic,normalizeBooks:normalizeBooks,isbnQuery:isbnQuery};
})(window);
