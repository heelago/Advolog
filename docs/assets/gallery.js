/* Builds the How to use page from window.ADV_GALLERY.
   Language switching stays with site.js: every text is written twice,
   as a .he and an .en span, and CSS shows one. */
(function(){
  var D = window.ADV_GALLERY, doc = document.documentElement, UI = D.ui;
  var SIT = {}; D.situations.forEach(function(s){ SIT[s.key] = s; });
  var state = { sit: "all", q: "" };
  var cards = [], groups = {}, tiles = {}, chips = {};

  function isHe(){ return doc.getAttribute("data-lang") !== "en"; }
  function make(tag, cls){ var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function bi(tag, pair, into){
    ["he", "en"].forEach(function(l){
      var s = document.createElement(tag); s.className = l; s.lang = l; s.textContent = pair[l]; into.appendChild(s);
    });
    return into;
  }
  var SVGNS = "http://www.w3.org/2000/svg";
  function art(name, cls){
    var s = document.createElementNS(SVGNS, "svg"); s.setAttribute("class", cls || "");
    s.setAttribute("viewBox", "0 0 96 72");
    s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    var u = document.createElementNS(SVGNS, "use"); u.setAttribute("href", "#art-" + name);
    s.appendChild(u); return s;
  }
  function chev(){
    var s = document.createElementNS(SVGNS, "svg"); s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true"); s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "2");
    s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    s.innerHTML = '<path d="M6 9l6 6 6-6"/>'; return s;
  }
  function copyIcon(){
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("class", "g-copy-ico"); s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    s.innerHTML = '<g class="g-ico-page" fill="none" stroke="#F3EEE7" stroke-width="1.7" stroke-linejoin="round"><path d="M7 3.5h7.2L19 8.2V20a1.2 1.2 0 0 1-1.2 1.2H7A1.2 1.2 0 0 1 5.8 20V4.7A1.2 1.2 0 0 1 7 3.5z"/><path d="M14.1 3.6V8.1H18.6"/></g><g class="g-ico-done"><circle cx="12" cy="12" r="8.2" fill="#F3EEE7"/><circle cx="12" cy="12" r="8.2" fill="none" stroke="#C2653C" stroke-width="1.7"/><path d="M8.1 12.2l2.6 2.6 5.2-5.4" fill="none" stroke="#5A3A28" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>';
    return s;
  }
  var uid = 0, toastTimer = null;
  function showToast(pair){
    var t = document.getElementById("toast"); if (!t) return;
    t.textContent = isHe() ? pair.he : pair.en;
    t.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.style.opacity = "0"; }, 4000);
  }
  function markCopied(b){
    b.classList.add("is-copied");
    clearTimeout(b._t);
    b._t = setTimeout(function(){ b.classList.remove("is-copied"); }, 2000);
  }
  function copyRow(pair, rowTag, rowCls){
    var row = make(rowTag, rowCls), p = make("p", "g-prompt"); p.id = "gp" + (++uid);
    bi("span", pair, p); row.appendChild(p);
    var b = make("button", "g-copy"); b.type = "button"; b.setAttribute("aria-describedby", p.id);
    b.appendChild(copyIcon());
    var lab = make("span", "g-copy-label"); bi("span", UI.copy, lab); b.appendChild(lab);
    var done = make("span", "g-copy-done"); bi("span", UI.copied, done); b.appendChild(done);
    b.addEventListener("click", function(){
      var text = isHe() ? pair.he : pair.en;
      function ok(){ markCopied(b); }
      function fail(){ showToast(UI.copyFailed); }
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(ok, function(){ fallback(); });
      } else fallback();
      function fallback(){
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.focus(); ta.select();
        var worked = false;
        try { worked = document.execCommand("copy"); } catch(e){}
        document.body.removeChild(ta);
        if (worked) ok(); else fail();
      }
    });
    row.appendChild(b); return row;
  }
  function norm(t){ return (t || "").toLowerCase().replace(/[֑-ׇ]/g, "").replace(/["'״׳«»?.,:!]/g, " ").replace(/\s+/g, " ").trim(); }
  function count(n){ return n === 1 ? { he: "כרטיס אחד", en: "1 card" } : { he: n + " כרטיסים", en: n + " cards" }; }
  function turns(text){
    return String(text || "").split("\n").filter(function(line){ return line.trim(); }).map(function(line){
      var i = line.indexOf(": ");
      if (i < 1) return { name: "", text: line, assistant: false };
      var name = line.slice(0, i);
      return { name: name, text: line.slice(i + 2), assistant: name === "העוזרת" || name === "Assistant" };
    });
  }

  var op = document.getElementById("openers");
  D.openers.forEach(function(o){ op.appendChild(copyRow(o, "li", "g-open")); });

  var per = {}; D.cases.forEach(function(c){ per[c.situation] = (per[c.situation] || 0) + 1; });

  var tl = document.getElementById("tiles"), cl = document.getElementById("chips");
  function chip(key, label, color, n, illustration){
    var li = make("li"), b = make("button", "g-chip"); b.type = "button";
    b.setAttribute("aria-pressed", "false"); if (color) b.style.setProperty("--acc", color);
    if (illustration) b.appendChild(art(illustration)); else b.appendChild(make("i"));
    bi("span", label, b);
    var c = make("span", "c"); c.textContent = n; b.appendChild(c);
    b.addEventListener("click", function(){ setSit(key, true); });
    li.appendChild(b); cl.appendChild(li); chips[key] = b;
  }
  chip("all", UI.filterAll, "#5A3A28", D.cases.length, null);
  D.situations.forEach(function(s, i){
    var n = per[s.key] || 0;
    var li = make("li"), b = make("button", "g-tile"); b.type = "button";
    b.setAttribute("aria-pressed", "false"); b.style.setProperty("--acc", s.color); b.style.animationDelay = (i * 40) + "ms";
    b.appendChild(art(s.illustration));
    var t = make("span"); bi("b", s.label, t); b.appendChild(t);
    b.appendChild(bi("span", count(n), make("span", "n")));
    b.addEventListener("click", function(){ setSit(s.key, true); jump(); });
    li.appendChild(b); tl.appendChild(li); tiles[s.key] = b;
    chip(s.key, s.label, s.color, n, s.illustration);
  });

  var gw = document.getElementById("groups");
  D.situations.forEach(function(s){
    var g = make("section", "g-group"); g.id = s.key; g.style.setProperty("--acc", s.color);
    g.setAttribute("aria-labelledby", "gh-" + s.key);
    var h = make("div", "g-ghead"); h.appendChild(art(s.illustration));
    var hd = make("div"), h2 = make("h2"); h2.id = "gh-" + s.key; h2.tabIndex = -1; bi("span", s.label, h2); hd.appendChild(h2);
    h.appendChild(hd); g.appendChild(h);
    var grid = make("div", "g-cards"); g.appendChild(grid);
    groups[s.key] = { el: g, grid: grid, n: 0 };
    gw.appendChild(g);
  });
  D.cases.forEach(function(c, i){
    var s = SIT[c.situation]; if (!s) return;
    var a = make("article", "g-card"); a.id = c.id; a.style.setProperty("--acc", s.color);
    if (c.boundary) a.classList.add("is-boundary");
    a.style.animationDelay = Math.min(i % 6, 5) * 50 + "ms";
    var top = make("div", "g-ctop"), tt = make("div");
    var tagRow = make("span", "g-tagrow");
    tagRow.appendChild(bi("span", s.label, make("span", "g-tag")));
    if (c.boundary) tagRow.appendChild(bi("span", UI.boundary, make("span", "g-bound")));
    tt.appendChild(tagRow);
    tt.appendChild(bi("span", { he: c.title_he, en: c.title_en }, make("h3")));
    top.appendChild(tt); top.appendChild(art(s.illustration, "g-art")); a.appendChild(top);
    a.appendChild(bi("span", { he: c.when_he, en: c.when_en }, make("p", "g-when")));
    var note = bi("span", { he: c.limit_he, en: c.limit_en }, make("p", "g-note"));
    var ul = make("ul", c.boundary ? "g-examples" : "g-prompts");
    if (c.boundary){
      a.appendChild(note);
      var label = bi("span", UI.exampleRequests, make("h4", "g-examples-title"));
      label.id = c.id + "-examples";
      ul.setAttribute("aria-labelledby", label.id);
      a.appendChild(label);
    }
    c.prompts_he.forEach(function(he, n){
      var pair = { he: he, en: c.prompts_en[n] };
      ul.appendChild(c.boundary ? bi("span", pair, make("li")) : copyRow(pair, "li"));
    });
    a.appendChild(ul);
    if (!c.boundary) a.appendChild(note);
    var heT = turns(c.exchange_he), enT = turns(c.exchange_en);
    if (heT.length && heT.length === enT.length){
      var d = make("details", "g-ex"), sm = make("summary");
      function paint(open){
        while (sm.firstChild) sm.removeChild(sm.firstChild);
        sm.appendChild(chev());
        bi("span", open ? UI.hideExample : UI.showExample, sm);
      }
      paint(false);
      d.addEventListener("toggle", function(){ paint(d.open); });
      d.appendChild(sm);
      var chat = make("div", "g-chat");
      heT.forEach(function(t, n){
        var en = enT[n], w = make("div", "g-turn " + (t.assistant ? "as" : "me"));
        w.appendChild(bi("span", { he: t.name, en: en.name }, make("b")));
        w.appendChild(bi("span", { he: t.text, en: en.text }, make("div", "g-bubble " + (t.assistant ? "as" : "me"))));
        chat.appendChild(w);
      });
      d.appendChild(chat);
      d.appendChild(bi("span", UI.exampleCaption, make("p", "g-src")));
      a.appendChild(d);
    }
    var hay = [s.label.he, s.label.en, c.title_he, c.title_en, c.when_he, c.when_en, c.limit_he, c.limit_en, c.exchange_he, c.exchange_en];
    c.prompts_he.forEach(function(p, n){ hay.push(p, c.prompts_en[n]); });
    cards.push({ el: a, sit: c.situation, hay: norm(hay.join(" ")) });
    groups[c.situation].grid.appendChild(a);
  });

  var countEl = document.getElementById("g-count");
  var empty = make("p", "g-empty");
  bi("span", UI.empty, empty);
  empty.hidden = true; gw.appendChild(empty);

  function apply(){
    var q = norm(state.q), shown = 0;
    Object.keys(groups).forEach(function(k){ groups[k].n = 0; });
    cards.forEach(function(c){
      var ok = (state.sit === "all" || c.sit === state.sit) && (!q || c.hay.indexOf(q) !== -1);
      c.el.hidden = !ok; if (ok){ shown++; groups[c.sit].n++; }
    });
    Object.keys(groups).forEach(function(k){ groups[k].el.hidden = groups[k].n === 0; });
    Object.keys(chips).forEach(function(k){ chips[k].setAttribute("aria-pressed", k === state.sit ? "true" : "false"); });
    Object.keys(tiles).forEach(function(k){ tiles[k].setAttribute("aria-pressed", k === state.sit ? "true" : "false"); });
    empty.hidden = shown !== 0;
    countEl.textContent = "";
    var label = make("span"); bi("span", shown === 1 ? { he: "מוצג כרטיס אחד", en: "Showing 1 card" } : { he: "מוצגים " + shown + " כרטיסים", en: "Showing " + shown + " cards" }, label);
    countEl.appendChild(label);
    if (state.sit !== "all" || q){
      var clr = make("button", "g-clear"); clr.type = "button"; bi("span", { he: "ניקוי הסינון", en: "Clear filter" }, clr);
      clr.addEventListener("click", function(){ qi.value = ""; state.q = ""; setSit("all", true); qi.focus(); });
      countEl.appendChild(clr);
    }
  }
  function setSit(key, push){
    state.sit = key; apply(); showChip();
    if (push && history.replaceState) history.replaceState(null, "", key === "all" ? location.pathname + location.search : "#" + key);
  }
  function showChip(){
    var c = chips[state.sit], row = c && c.closest("ul");
    if (!row || row.scrollWidth <= row.clientWidth) return;
    // Scroll the chip strip only. scrollIntoView also moves the document on phones.
    var chipRect = c.getBoundingClientRect(), rowRect = row.getBoundingClientRect();
    row.scrollLeft += chipRect.left - rowRect.left + (chipRect.width - rowRect.width) / 2;
  }
  function jump(direct){
    var lib = document.getElementById("library");
    var instant = direct || matchMedia("(prefers-reduced-motion: reduce)").matches;
    lib.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
    var h = state.sit !== "all" && document.getElementById("gh-" + state.sit);
    if (h && !h.closest("[hidden]")) h.focus({ preventScroll: true });
  }

  var qi = document.getElementById("g-q");
  qi.addEventListener("input", function(){ state.q = qi.value; apply(); });
  function syncLang(){
    qi.placeholder = isHe() ? "חיפוש, למשל תרופות" : "Search, for example medicines";
    cl.setAttribute("aria-label", isHe() ? "סינון לפי מצב" : "Filter by situation");
    measureBars();
    showChip();
  }
  new MutationObserver(syncLang).observe(doc, { attributes: true, attributeFilter: ["data-lang"] });

  var hdr = document.querySelector(".topbar"), bar = cl.closest(".g-bar");
  function measureBars(){
    doc.style.setProperty("--g-hdr", hdr.offsetHeight + "px");
    doc.style.setProperty("--g-bar", bar.offsetHeight + "px");
  }
  // Labels, fonts and text scaling can change the sticky heights without a window resize.
  if (window.ResizeObserver){
    var observer = new ResizeObserver(measureBars);
    observer.observe(hdr);
    observer.observe(bar);
  }
  addEventListener("resize", measureBars);

  function fromHash(){
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e){ return; }
    var target = document.getElementById(id);
    if (!target) return;
    var group = target.classList.contains("g-group");
    if (!group && !target.classList.contains("g-card")) return;
    // A specific link supersedes any search left over from the previous view.
    qi.value = state.q = "";
    setSit(group ? id : "all", false);
    measureBars();
    if (group){ jump(true); return; }
    var ex = target.querySelector("details");
    if (ex) ex.open = true;
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }
  // Align after native fragment navigation, including links followed on this page.
  function alignLink(){
    if (location.hash) requestAnimationFrame(fromHash);
  }
  addEventListener("hashchange", alignLink);
  addEventListener("load", alignLink);
  apply(); syncLang();
})();
