  /* the jukebox has the back room now (where the old studio was): same records, same second as the studio and the book corner */
  (function () {
    var room = document.getElementById("room-studio"); if (!room || !window.JBW) return;
    var inner = room.querySelector(".room-inner") || room;
    var st = document.createElement("style"); st.textContent = "#room-studio .room-inner>*:not(#jbRoom):not(#jbCulture){display:none!important}#jbRoom{padding:6px 0 18px}#jbRoom .jbc-make{display:flex;width:max-content;margin:18px auto 0}";
    document.head.appendChild(st);
    var box = document.createElement("div"); box.id = "jbRoom"; inner.insertBefore(box, inner.firstChild);
    JBW.mount(box, { venue: "bar" });
    // Real recordings are cultural references, never jukebox queue items.
    if (window.FBCulture) { var culture = document.createElement("div"); culture.id = "jbCulture"; inner.appendChild(culture); FBCulture.mountMusic(culture); }
    /* no "make a tune" link: Same Song closed (Nov 14); the jukebox only plays */
    JB.watch();
    /* walking into the room turns it on */
    /* walking up to the jukebox turns it on; walking back to the counter lets the record go, and the town's tape comes back up (Nov 14) */
    new MutationObserver(function () { var open = !room.classList.contains("hidden"); if (open && !JB.listening()) { JB.unlock(); JB.listen(true); JBW.fire(); JBW.paint(); } else if (!open && JB.listening()) { JB.listen(false); JBW.paint(); } }).observe(room, { attributes: true, attributeFilter: ["class"] });
    /* the old records play only from the jukebox itself (NDJuke.on, Nov 14) */
    function on() { JB.unlock(); if (!JB.listening()) { JB.listen(true); JBW.fire(); } JBW.paint(); }
    window.NDJuke = { on: on };
    /* phones keep sound locked until a touch: the first tap anywhere lets the record play */
    document.addEventListener("pointerdown", function () { if (JB.listening()) JB.unlock(); }, true);
  })();
