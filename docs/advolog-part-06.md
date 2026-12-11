חלק 6 מתוך 25
הקבצים בחלק הזה: package/dashboard.html (4/4), package/prompts/capabilities.md, package/prompts/freshness.md

===== FILE package/dashboard.html (4/4) =====
        if(known.indexOf(val(p.entry))>-1){ card.remove(); notePending(); toast('כבר ברשומות, לא הוכפל'); return; }
        var old=ls[ai].trim(), oldRecorded=!/לא תועד/.test(old);
        ls[ai]=p.entry;
        if(oldRecorded && old!==p.entry) ls.splice(ai+1,0,'אלרגיות (קודם): '+val(old));
        var di=ls.findIndex(function(l){return /^עודכן לאחרונה/.test(l.trim())});
        if(di>-1) ls[di]='עודכן לאחרונה: '+today()+' · מהשיחה';
        await write(p.file, ls.join('\n'), true);
        card.remove(); notePending(); toast('שדה האלרגיות עודכן'); render(); return;
      }
    }
    var idx=ls.findIndex(function(l){return /^עודכן לאחרונה/.test(l.trim())});
    if(idx<0) idx=Math.min(2,ls.length-1);
    else ls[idx]='עודכן לאחרונה: '+today()+' · מהשיחה';
    ls.splice(idx+1,0,'',p.entry);
    await write(p.file, ls.join('\n'), true);
    card.remove(); notePending(); toast('הוחל אל '+p.label); render();
  }catch(e){ card.classList.add('err'); card.firstChild.textContent='נכשל, נשאר ממתין: '+p.entry; }
}
$('applyAllBtn').onclick=async function(){
  /* iterate the cards themselves, each carrying its own bound pending object (_pending), and
     only those still connected and not yet applied, never pair the original pending[] array
     with the current DOM by index (a prior manual apply removes a card, shifting the rest). */
  var cards=[].slice.call(document.querySelectorAll('#pends .pend')).filter(function(c){ return c._pending; });
  for(var i=0;i<cards.length;i++){ if(cards[i].isConnected) await applyOne(cards[i]._pending, cards[i]); }
  notePending(); };

/* @anchor: context-out, the reverse motion */
$('ctxBtn').onclick=function(){
  var sit=(entryLines('profile.md')[0]||'').slice(0,80);
  var blk='הקשר לשיחה · '+today()+'\n'+(sit?('מצב: '+sit+'\n'):'')+
    'שאלות פתוחות: '+$('c-q').textContent+' · תסמינים ביומן: '+$('c-sy').textContent+' · ציר: '+$('c-tl').textContent+'\n'+
    'לקרוא קודם: '+(singleFile?'my-record.md':'profile.md')+', ואז לפי העניין.';
  navigator.clipboard.writeText(blk).then(function(){toast('הועתק, להדביק בפתיחת השיחה הבאה')},function(){prompt('העתקה ידנית:',blk)});
};

/* @anchor: export, P-44 one-click bundle; restore is a chat task */
$('exportBtn').onclick=async function(){
  var out={_note:'גיבוי Advolog · '+today()+' · כל קובצי הרשומות. שחזור: נותנים את הקובץ הזה לשיחה והיא בונה מחדש את הקבצים. דוחות ותמונות מגובים בהעתקת התיקייה עצמה.', files:{}};
  for(var i=0;i<RECORDS.length;i++){ out.files[RECORDS[i]]=files[RECORDS[i]]||''; }
  var a=document.createElement('a');
  a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(out,null,1));
  a.download='advolog-backup-'+today().replace(/\./g,'-')+'.json'; a.click(); toast('הגיבוי ירד. לשמור אותו במקום נוסף.');
};

/* @anchor: scrub, the text scrub (architecture §3.8): highlights the RECORD SUBJECT's identifiers
   for human review. Amendment I: subject names come from profile's about / whose-record lines, so in
   caregiver mode the patient's name is flagged, not (only) the account holder's. Review-first:
   click a mark to un-flag it; the cleaned copy replaces active marks with bracketed placeholders.
   Retained by design: clinician names and institutions. Works unconnected too (names typed by hand). */
var SCRUB_LABELS={id:'ת״ז',name:'שם',phone:'טלפון',email:'דוא״ל',addr:'כתובת',rec:'מספר תיק'};
var scrubRanges=[], scrubText='';
function validIsraeliID(s){ s=s.replace(/\D/g,''); if(s.length<5||s.length>9) return false;
  s=('000000000'+s).slice(-9); var sum=0;
  for(var i=0;i<9;i++){ var n=(+s[i])*((i%2)+1); if(n>9)n-=9; sum+=n; } return sum%10===0; }
/* subject names: labeled lines in profile.md, about / whose-record-this-is / maintained-by */
function subjectNames(){
  var tx=files['profile.md']||'', out=[];
  tx.split('\n').forEach(function(l){
    var m=l.match(/^\s*[-*]?\s*(?:שם(?:\s*(?:מלא|תצוגה|להצגה))?|מי כאן|עבור מי(?:\s*הרשומה)?|הרשומה של|של מי הרשומה|מתוחזק(?:ת)?\s*בידי|about|name|maintained[- ]?by)\s*[:：]\s*(.+)$/i);
    if(m){ m[1].split(/[,·]/).forEach(function(n){ n=n.trim().replace(/["«»]/g,'');
      if(n && n!==', ' && !/לא תועד|טרם/.test(n)) out.push(n); }); }});
  return out;
}
function scrubWho(){
  var ns=subjectNames();
  if(ns.length){ if(!$('scrubNames').value.trim()) $('scrubNames').value=ns.join(', ');
    $('scrubWho').textContent='מהרשומות: המזהים המסומנים הם של '+ns.join(' ו־')+', מי שהרשומה עליו. אפשר לתקן את השמות למעלה.';
  } else { $('scrubWho').textContent= dir? 'לא זוהה שם ברשומות, אפשר לכתוב את השמות לסימון בשדה למעלה.'
    : 'בלי חיבור לתיקייה הכלי לא מכיר את השמות, כותבים אותם בשדה למעלה, והשאר מזוהה לבד.'; }
}
/* detection: ranges [start, end, type] over the raw text */
function scrubDetect(tx){
  var R=[];
  function push(s,e,t){ R.push({s:s,e:e,t:t,on:true}); }
  function scanRe(re,t,check){ var m; while((m=re.exec(tx))!==null){
    if(!check||check(m[0])) push(m.index, m.index+m[0].length, t); if(m.index===re.lastIndex) re.lastIndex++; } }
  /* record/file numbers first (labeled, wins over bare digit runs) */
  scanRe(/(?:מס(?:פר|׳|')?\s*(?:תיק|מטופל(?:ת)?|אשפוז|דו"?ח|ביקור|הפניה)|תיק\s*(?:רפואי\s*)?(?:מס(?:פר|׳|')?)?)\s*[:：]?\s*[A-Za-z0-9][A-Za-z0-9א-ת\/–-]{2,}/g,'rec');
  /* ID numbers before phones: a checksum-valid 9-digit run is a ת״ז even when it also looks like a solid landline */
  scanRe(/\d{5,9}/g,'id',function(v){return validIsraeliID(v)});
  /* phones: mobile + landline, optional +972, separators */
  scanRe(/(?:\+972[-\s]?|0)(?:5\d|7[2-9]|[23489])[-\s]?\d{3}[-\s]?\d{4}\b/g,'phone');
  /* emails */
  scanRe(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'email');
  /* addresses: street-word + name + number (+optional apt/city) */
  scanRe(/(?:רח(?:וב|׳|')|שד(?:רות|׳|')|דרך|סמטת|שכונת)\s+[֐-׿׳'" ]{2,30}?\s*\d+[א-ת]?(?:\s*(?:דירה|קומה|כניסה)\s*[\dא-ת]+)?(?:\s*,\s*[֐-׿ ]{2,25})?/g,'addr');
  /* subject names: token scan with Hebrew-proclitic tolerance (ו/ל/ב/מ/ש/ה/כ) */
  var toks=[]; ($('scrubNames').value||'').split(/[,·]/).forEach(function(n){
    n.trim().split(/\s+/).forEach(function(w){ w=w.trim(); if(w.length>=2 && toks.indexOf(w)<0) toks.push(w); });});
  var LET=/[֐-׿A-Za-z]/;
  toks.forEach(function(w){ var i=0;
    while((i=tx.indexOf(w,i))!==-1){
      var s=i, e=i+w.length, ok=true;
      if(e<tx.length && LET.test(tx[e])) ok=false;                       /* no letter after */
      if(s>0 && LET.test(tx[s-1])){                                       /* letter before: allow one proclitic */
        if('ולבמשהכ'.indexOf(tx[s-1])>-1 && (s-1===0 || !LET.test(tx[s-2]))) s=s-1; else ok=false; }
      if(ok) push(s,e,'name'); i=e; }});
  /* resolve overlaps: longer range wins, then earlier */
  R.sort(function(a,b){ return a.s-b.s || (b.e-b.s)-(a.e-a.s); });
  var out=[], lastEnd=-1;
  R.forEach(function(r){ if(r.s>=lastEnd){ out.push(r); lastEnd=r.e; } });
  return out;
}
function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function scrubRender(){
  var html='', pos=0, counts={};
  scrubRanges.forEach(function(r,i){
    html+=esc(scrubText.slice(pos,r.s));
    html+='<mark class="mk'+(r.on?'':' off')+'" data-i="'+i+'" title="'+SCRUB_LABELS[r.t]+', לחיצה מבטלת/מחזירה" dir="auto">'+esc(scrubText.slice(r.s,r.e))+'</mark>';
    pos=r.e; if(r.on) counts[r.t]=(counts[r.t]||0)+1; });
  html+=esc(scrubText.slice(pos));
  $('scrubOut').innerHTML=html; $('scrubOut').hidden=false;
  var leg=$('scrubLeg'); leg.innerHTML=''; leg.hidden=false;
  var total=0; Object.keys(SCRUB_LABELS).forEach(function(t){ if(counts[t]){ total+=counts[t];
    var s=document.createElement('span'); s.textContent=SCRUB_LABELS[t]+' · '+counts[t]; leg.appendChild(s); }});
  if(!total){ var s=document.createElement('span'); s.textContent='לא נמצאו מזהים לסימון, עדיין שווה מבט אנושי אחד.'; leg.appendChild(s); }
  $('scrubOut').querySelectorAll('mark').forEach(function(mk){ mk.onclick=function(){
    var r=scrubRanges[+mk.dataset.i]; r.on=!r.on; scrubRender(); };});
  $('scrubCopyBtn').hidden=false; $('scrubNote').hidden=false;
}
$('scrubBtn').onclick=function(){
  scrubText=$('scrubIn').value; if(!scrubText.trim()){ toast('אין טקסט לבדיקה'); return; }
  scrubRanges=scrubDetect(scrubText); scrubRender();
};
$('scrubCopyBtn').onclick=function(){
  var out='', pos=0;
  scrubRanges.forEach(function(r){ out+=scrubText.slice(pos,r.s);
    out+= r.on? '['+SCRUB_LABELS[r.t]+']' : scrubText.slice(r.s,r.e); pos=r.e; });
  out+=scrubText.slice(pos);
  navigator.clipboard.writeText(out).then(function(){toast('העותק הנקי הועתק, המקור לא השתנה')},
    function(){prompt('העתקה ידנית:',out)});
};

/* @anchor: censor, client-side visual redaction + rename; independent of folder access */
var cv=$('cv'), cx=cv.getContext('2d'), img=null, rects=[], drag=null, base=null;
$('cfile').onchange=function(){ var f=this.files[0]; if(!f) return;
  var u=URL.createObjectURL(f); img=new Image();
  img.onload=function(){ /* full resolution preserved in the canvas (and the exported PNG);
    the on-screen size is constrained by CSS (#cv{max-width:100%}) and pos() maps clicks back
    through the display ratio, so redactions stay pixel-accurate on documents of any size. */
    cv.width=img.width; cv.height=img.height;
    cx.drawImage(img,0,0,cv.width,cv.height); base=cx.getImageData(0,0,cv.width,cv.height);
    rects=[]; $('carea').hidden=false;
    $('rename').value='מסמך-מצונזר-'+today().replace(/\./g,'-')+'.png';
    URL.revokeObjectURL(u); };
  img.src=u; };
function pos(ev){ var r=cv.getBoundingClientRect(), p=ev.touches?ev.touches[0]:ev;
  return {x:(p.clientX-r.left)*cv.width/r.width, y:(p.clientY-r.top)*cv.height/r.height}; }
function redraw(){ if(!base) return; cx.putImageData(base,0,0); cx.fillStyle='#000';
  rects.forEach(function(r){ cx.fillRect(r.x,r.y,r.w,r.h); });
  if(drag){ cx.fillStyle='rgba(0,0,0,.55)'; cx.fillRect(drag.x,drag.y,drag.w,drag.h); } }
function down(ev){ if(!base) return; ev.preventDefault(); var p=pos(ev); drag={x:p.x,y:p.y,w:0,h:0}; }
function move(ev){ if(!drag) return; ev.preventDefault(); var p=pos(ev);
  drag.w=p.x-drag.x; drag.h=p.y-drag.y; redraw(); }
function up(){ if(!drag) return;
  var r={x:Math.min(drag.x,drag.x+drag.w), y:Math.min(drag.y,drag.y+drag.h), w:Math.abs(drag.w), h:Math.abs(drag.h)};
  if(r.w>4 && r.h>4) rects.push(r); drag=null; redraw(); }
cv.addEventListener('mousedown',down); cv.addEventListener('mousemove',move); window.addEventListener('mouseup',up);
cv.addEventListener('touchstart',down,{passive:false}); cv.addEventListener('touchmove',move,{passive:false}); cv.addEventListener('touchend',up);
$('undoBtn').onclick=function(){ rects.pop(); redraw(); };
$('dlBtn').onclick=function(){ if(!base) return;
  redraw(); /* burn: current canvas already has solid rects */
  var name=($('rename').value||'censored.png').replace(/[\\/:*?"<>|]/g,'-');
  if(!/\.png$/i.test(name)) name+='.png';
  var a=document.createElement('a'); a.href=cv.toDataURL('image/png'); a.download=name; a.click();
  toast('העותק הנקי ירד. את המקור לא נגענו, ואותו לא מעלים.');
};
</script>
</body>
</html>
===== END package/dashboard.html (4/4) =====

===== FILE package/prompts/capabilities.md =====
# Capabilities and toolkit update (paste to run about once a month)

<!-- Manual twin of the monthly capabilities check. Strict sourcing: this query attracts hype.
     Also the guided, one-change-at-a-time look at a newer Advolog release. -->

```
Run the capabilities check. Sources allowed: official documentation, release
notes, and changelogs of the platforms I actually use, plus peer-reviewed or
major institutional sources (health ministries, WHO, established journals) for
anything about the framework, and this toolkit's own repository (its releases
and changelog). Never startup blogs, listicles, or "top AI health tools".
Never recommend new products.

Report as a [pending] proposal in my inbox: under ten lines, every claim linked
and dated, in my language. What changed, and what it could mean for this setup.
"Nothing relevant this month" is a valid, expected result. One line, no filler.
Change nothing yourself.

If there is a newer version of Advolog, help me decide, one change at a time:
- List each change on its own line in plain words: what it is, and what it
  could help me with given how I use this.
- Let me pick. One improvement, several, or none. Skipping one never blocks
  another.
- Adopting an update does not start me over. My records are my own files and
  are never reset. Schemas only add. They never rewrite what I already have.
- Apply only what I choose, and only when I say yes: back up my folder first,
  then one change at a time, checking after each that everything still reads,
  with an easy undo.
- If I would rather not deal with it now, that is a complete answer. The
  proposal waits in my inbox.
```
===== END package/prompts/capabilities.md =====

===== FILE package/prompts/freshness.md =====
# Folder freshness (paste to run now)

<!-- Also runs inside every catch-up. -->

```
Check for anything new. Where you can read my folder, look for files added
since the last catch-up. Where you can't, ask me in one line whether I have
added or been handed anything since last time.

For each new thing, propose, as a [pending] item in my inbox, where it
belongs (a timeline document reference, a symptom entry, something for
sorting time), in plain words, one line each. Change nothing without my
acceptance. If there is nothing new, say so in one line and stop.
```
===== END package/prompts/freshness.md =====

===== END PART 06 =====
החלק הבא: advolog-part-07.md
