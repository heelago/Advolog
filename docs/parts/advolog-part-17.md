חלק 17 מתוך 31. פותחים את החלק הזה כשעובדים עם הלוח. החלק הזה ממשיך את חלק 16. קראו מחלק 14 עד החלק הזה כקובץ אחד.
Open this part when using the dashboard. This part continues part 16. Read from part 14 through this part as one file.
הקבצים בחלק הזה: package/dashboard.html (4/5)

===== FILE package/dashboard.html (4/5) =====
/* where else an allergy may be written: the other records, and my-record.md as it was read, also
   when it lies next to the seven files and is not the one on screen */
function allergyElsewhere(){
  return RECORDS.filter(function(n){return n!=='medications.md'}).map(function(n){return {file:n, text:files[n]}})
    .concat([{file:'my-record.md', text:recordText}]); }
async function render(){
  fill('p-q','c-q','open-questions.md',5);
  fill('p-sy','c-sy','symptoms.md',5);
  fill('p-tl','c-tl','timeline.md',5);
  fill('p-meds',null,'medications.md',6);
  fill('p-inbox','c-inbox','inbox.md',5);
  /* four honest states: not recorded (nudge) · check the file (nudge) · none known (calm) · listed (alert) */
  var al=allergyState(files['medications.md'], allergyElsewhere());
  var b=$('allergyBanner'); b.classList.toggle('rec', al.state==='listed');
  var safe=document.createElement('span'); safe.textContent=al.text||'';
  $('allergyTx').innerHTML= al.text? '<b>'+safe.innerHTML+'</b> · מוצג תמיד, בכל מסמך יוצא.' :
    al.state==='check'? '<b>אלרגיות: צריך לבדוק בקובץ <bdi dir="ltr">'+(singleFile?'my-record.md':al.file)+'</bdi>.</b> מוזכרת שם אלרגיה, אבל לא בשורת האלרגיות של רשומת התרופות. אפשר לבקש מהשיחה בלוק עדכון עם שורת «אלרגיות:» מלאה.' :
    '<b>אלרגיות: לא תועד.</b> זה הפרט הבטיחותי הכי חשוב לרישום, אפשר להוסיף דרך השיחה בכל רגע.';
  var rep=$('p-rep'); rep.innerHTML='';
  try{ var rd=await dir.getDirectoryHandle('reports',{create:false}); var any=false;
    for await (var e of rd.values()){ if(e.kind==='file'){ any=true; var d=document.createElement('div'); d.className='item'; d.textContent=e.name; rep.appendChild(d);} }
    if(!any) rep.innerHTML='<div class="empty">אין עדיין דוחות. כשהשיחה תכין דף הכנה או סיכום, הוא יישמר בתיקיית reports ויופיע כאן.</div>';
  }catch(e){ rep.innerHTML='<div class="empty">אין עדיין דוחות. כשהשיחה תכין דף הכנה או סיכום, הוא יישמר בתיקיית reports ויופיע כאן.</div>'; }
}

/* @anchor: sync-parse, the one friendly motion in */
var TARGETS={'תסמינים':'symptoms.md','ציר הזמן':'timeline.md','תרופות':'medications.md','שאלות':'open-questions.md','תיבת קליטה':'inbox.md','פרופיל':'profile.md','ממצאים':'professional-review.md','ממצאים מאנשי מקצוע':'professional-review.md'};
var pending=[];
$('parseBtn').onclick=function(){
  var lines=$('syncIn').value.split('\n'); pending=[]; var orphans=[]; $('pends').innerHTML='';
  lines.forEach(function(l){ var m=l.match(/^\s*(\S[^+]*?)\s*\+\s*·\s*(.+)$/);
    if(m && TARGETS[m[1].trim()]) pending.push({file:TARGETS[m[1].trim()], label:m[1].trim(), entry:m[2].trim()});
    else if(m || /אלרגי/.test(l)) orphans.push(l.trim()); }); /* an allergy line never drops out unseen, plus sign or not */
  if(!pending.length && !orphans.length){ $('syncNote').textContent='לא זוהו שורות עדכון בבלוק. הצורה: «תסמינים + · ...», אפשר גם לבקש מהשיחה בלוק חדש.'; return; }
  $('syncNote').textContent= pending.length? 'שום דבר עוד לא נכתב, כל פריט מחכה להחלה.' : '';
  $('applyAllBtn').hidden=!pending.length;
  pending.forEach(function(p,i){ var d=document.createElement('div'); d.className='pend';
    /* SECURITY: p.label/p.entry are AI-produced, user-pasted text, render as text, never
       as markup (textContent, not innerHTML), so a crafted delta line cannot inject active
       HTML into a page that holds read/write handles to the record folder. */
    var sp=document.createElement('span'); sp.textContent=p.label+': '+p.entry; d.appendChild(sp);
    d._pending=p;  /* bind the card to its own pending object so Apply-all never pairs by index */
    var b=document.createElement('button');
    b.className='btn sm'; b.textContent='החלה'; b.onclick=function(){ applyOne(p,d); }; d.appendChild(b); $('pends').appendChild(d); });
  /* lossless, said aloud: delta-looking lines with an unrecognized target never vanish silently */
  orphans.forEach(function(l){ var d=document.createElement('div'); d.className='pend err';
    d.textContent='היעד לא זוהה, הפריט לא ייכנס לבד: «'+l+'», אפשר לבקש בלוק מתוקן, או להכניס דרך השיחה.'; $('pends').appendChild(d); });
};
/* @anchor: sync-apply, insert after the updated-line; lossless on failure */
/* the note under the pending list must stay true after partial applies: count the cards
   still carrying a pending object (same filter as Apply-all) and speak to what remains */
function notePending(){
  var left=[].slice.call(document.querySelectorAll('#pends .pend')).filter(function(c){return c._pending;}).length;
  $('syncNote').textContent= left? 'נכתב רק מה שהוחל; מה שכאן עדיין ממתין להחלה.' : '';
  $('applyAllBtn').hidden=!left;
}
async function applyOne(p,card){
  try{
    var tx=files[p.file]||await ensure(p.file); var ls=tx.split('\n');
    if(ls.indexOf(p.entry)>-1){ /* deduplicated (P-46): the same pasted block twice never doubles an entry */
      card.remove(); notePending(); toast('כבר ברשומות, לא הוכפל'); return; }
    /* the allergy field (P-48): one canonical, always-current line at the top of medications.md ,
       an incoming אלרגיות line UPDATES it (never stacks a second field); a previously recorded
       value is kept aloud on an אלרגיות (קודם) line, so nothing is ever deleted */
    var up=p.file==='medications.md'?allergyUpdate(ls,p.entry):null;
    if(up){
      if(up.same){ card.remove(); notePending(); toast('כבר ברשומות, לא הוכפל'); return; }
      if(up.kept){ /* never step back to "not recorded" or to an earlier value without a word */
        card._pending=null; card.classList.add('err');
        card.textContent='שורת האלרגיות לא שונתה. בקובץ כתוב «'+up.kept+'», ובבלוק: «'+p.entry+'». '+
          (up.why==='earlier'? 'הערך הזה כבר הופיע ברשומות, אז ייתכן שזה בלוק ישן. ':'')+'אם הבלוק נכון, אפשר לתקן את השורה בקובץ עצמו.';
        notePending(); return; }
      ls=up.lines;
      var di=ls.findIndex(function(l){return /^עודכן לאחרונה/.test(l.trim())});
      if(di>-1) ls[di]='עודכן לאחרונה: '+today()+' · מהשיחה';
      await write(p.file, ls.join('\n'), true);
      card.remove(); notePending(); toast('שדה האלרגיות עודכן'); render(); return;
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
===== END package/dashboard.html (4/5) =====

===== END PART 17 =====
החלק הבא: advolog-part-18.md
