חלק 16 מתוך 30. פותחים את החלק הזה כשעובדים עם הלוח. החלק הזה ממשיך את חלק 15. קראו מחלק 14 עד החלק הזה כקובץ אחד.
Open this part when using the dashboard. This part continues part 15. Read from part 14 through this part as one file.
הקבצים בחלק הזה: package/dashboard.html (3/4)

===== FILE package/dashboard.html (3/4) =====
  document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected', x===b)});
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('on')});
  $('v-'+b.dataset.v).classList.add('on');
  if(b.dataset.v==='board' && !dir){ $('gate').hidden=false; $('v-board').classList.remove('on'); } /* unconnected: gate only, empty panels would mislead */
  else $('gate').hidden=true;
  if(b.dataset.v==='scrub') scrubWho();
};});

/* @anchor: panel-help, the ? buttons (P-47: help lives where the confusion happens) */
document.querySelectorAll('.ph').forEach(function(b){ b.setAttribute('aria-expanded','false');
  b.onclick=function(){ var t=$(b.dataset.for); var on=!t.classList.contains('on');
    t.classList.toggle('on',on); b.setAttribute('aria-expanded',on); };});

/* @anchor: checkups, copy a plain request to paste into chat; the dashboard has no network, the chat runs it, output lands in the inbox */
document.querySelectorAll('[data-msg]').forEach(function(b){
  b.onclick=function(){
    var box=$('msgOut');
    var typed=(box.value||'').replace(/\s+$/,'');
    var phrase=b.getAttribute('data-msg');
    if(!typed) box.value=phrase;
    else if(typed.slice(-phrase.length)!==phrase) box.value=typed+'\n\n'+phrase;
    box.focus();
    if(box.setSelectionRange) box.setSelectionRange(box.value.length, box.value.length);
  };
});
$('msgCopy').onclick=function(){
  var text=($('msgOut').value||'').trim();
  if(!text){ toast('קודם כותבים, או בוחרים ניסוח.'); return; }
  navigator.clipboard.writeText(text).then(function(){toast(COPY_TOAST)},function(){prompt('העתקה ידנית:',text)});
};
document.querySelectorAll('[data-chk]').forEach(function(b){
  b.onclick=function(){ var t=b.getAttribute('data-chk');
    navigator.clipboard.writeText(t).then(function(){toast(COPY_TOAST)},function(){prompt('העתקה ידנית:',t)}); };
});

/* @anchor: connect, the guided first step */
if(!window.showDirectoryPicker){
  $('connectBtn').disabled=true;
  $('gateMsg').innerHTML='<b>הדפדפן הזה לא תומך בגישה לתיקיות.</b> הלוח מיועד למחשב: פותחים את הקובץ בכרום או באדג׳ במחשב. בטלפון ממשיכים בשיחה, עם הקובץ my-record.md.';
}
async function connectWith(handle){
  dir=handle;
  await loadAll(); $('gate').hidden=true; $('v-board').classList.add('on'); $('exportBtn').disabled=false;
  toast('מחובר. הרשומות נקראו.');
}
$('connectBtn').onclick=async function(){
  var h; try{ h=await window.showDirectoryPicker({mode:'readwrite'}); }
  catch(e){
    if(e && e.name==='AbortError') $('gateMsg').textContent='הבחירה בוטלה. אפשר לנסות שוב.';
    else $('gateMsg').textContent='לא הצלחנו לחבר את התיקייה. נסו כרום או אדג׳ על מחשב. אפשר להמשיך לעבוד דרך השיחה בלבד.';
    return;
  }
  await connectWith(h);
};
/* drop-to-connect: dropping the records folder is the same grant, one motion (§9.2 one-step care) */
document.addEventListener('dragover',function(ev){ ev.preventDefault(); });
document.addEventListener('drop',async function(ev){
  ev.preventDefault();
  if(dir || !ev.dataTransfer || !ev.dataTransfer.items || !ev.dataTransfer.items.length) return;
  var it=null; for(var i=0;i<ev.dataTransfer.items.length;i++){ if(ev.dataTransfer.items[i].kind==='file'){ it=ev.dataTransfer.items[i]; break; } }
  if(!it || !it.getAsFileSystemHandle) return;
  var h=await it.getAsFileSystemHandle();
  if(!h || h.kind!=='directory'){ toast('זו לא תיקייה, גוררים את תיקיית הרשומות עצמה.'); return; }
  if(h.queryPermission && await h.queryPermission({mode:'readwrite'})!=='granted'
     && h.requestPermission && await h.requestPermission({mode:'readwrite'})!=='granted'){
    toast('אין הרשאת כתיבה לתיקייה, אפשר לנסות דרך «בחירת התיקייה».'); return; }
  await connectWith(h);
});
async function ensure(name){ if(singleFile){ if(files[name]==null) files[name]=TEMPLATES[name]||('# '+name+'\n'); return files[name]; } var h=await dir.getFileHandle(name,{create:true});
  var f=await h.getFile(); var tx=await f.text();
  if(!tx.trim()){ tx=TEMPLATES[name]||('# '+name+'\n'); await write(name,tx,true); }
  files[name]=tx; return tx; }
var singleFile=false;
var SECTION_TO_FILE={'הפרופיל שלי':'profile.md','הפרופיל':'profile.md','תרופות':'medications.md','ציר הזמן':'timeline.md','יומן תסמינים':'symptoms.md','שאלות פתוחות':'open-questions.md','ממצאים מאנשי מקצוע':'professional-review.md','ממצאים':'professional-review.md','תיבת קליטה':'inbox.md'};
var FILE_TO_SECTION={'profile.md':'הפרופיל שלי','medications.md':'תרופות','timeline.md':'ציר הזמן','symptoms.md':'יומן תסמינים','open-questions.md':'שאלות פתוחות','professional-review.md':'ממצאים מאנשי מקצוע','inbox.md':'תיבת קליטה'};
function parseSingle(text){
  files={};
  var lines=text.split('\n'), current=null, buf=[];
  function flush(){ if(!current) return; var file=SECTION_TO_FILE[current]; if(file) files[file]=buf.join('\n').replace(/^\n+/,''); }
  for(var i=0;i<lines.length;i++){
    var m=lines[i].match(/^##\s+(.+?)\s*$/);
    if(m && SECTION_TO_FILE[m[1].trim()]){ flush(); current=m[1].trim(); buf=[]; }
    else if(current) buf.push(lines[i]);
  }
  flush();
}
async function flushSingle(){
  var parts=['# הרשומה שלי','עודכן לאחרונה: '+today()+' · קובץ',''];
  for(var i=0;i<RECORDS.length;i++){
    var name=RECORDS[i];
    if(files[name]==null) continue;
    parts.push('## '+FILE_TO_SECTION[name]);
    parts.push(String(files[name]).replace(/\s+$/,''));
    parts.push('');
  }
  var h=await dir.getFileHandle('my-record.md',{create:true});
  var w=await h.createWritable(); await w.write(parts.join('\n')); await w.close();
}
async function fileExists(name){ try{ await dir.getFileHandle(name); return true; }catch(e){ return false; } }
async function write(name,text,silent){
  var before=files[name];
  files[name]=text;
  try{
    if(singleFile) await flushSingle();
    else { var h=await dir.getFileHandle(name,{create:true});
      var w=await h.createWritable(); await w.write(text); await w.close(); }
  }catch(e){ /* not on disk, so not in memory either: a second try must not find it "already in the records" */
    if(before===undefined) delete files[name]; else files[name]=before;
    throw e; }
  if(!silent) toast('נשמר: '+(singleFile?'my-record.md':name)); }
async function loadAll(){
  singleFile=false;
  var hasSingle=await fileExists('my-record.md');
  var hasSeven=false;
  for(var i=0;i<RECORDS.length;i++){ if(await fileExists(RECORDS[i])){ hasSeven=true; break; } }
  if(hasSingle && !hasSeven){
    singleFile=true;
    var h=await dir.getFileHandle('my-record.md');
    parseSingle(await (await h.getFile()).text());
  } else {
    if(hasSingle && hasSeven) toast('נמצאו גם שבעה קבצים וגם my-record.md. מוצגים שבעת הקבצים.');
    for(var j=0;j<RECORDS.length;j++){ await ensure(RECORDS[j]); }
  }
  render(); }

/* @anchor: render, simple honest views: entry-looking lines from each file */
/* record files are plain text; each opens with the shared envelope (architecture §3.2):
   title, one line saying what the file is, one line saying both ways to fill it, then the
   `עודכן לאחרונה` line, entries follow. Key off that structure instead of matching the
   inline template constant (which is abbreviated and drifts from the canonical envelope):
   real entries are the lines AFTER `עודכן לאחרונה`. stripMd handles any **bold** the
   canonical strings carry so nothing ever renders as literal asterisks. */
function stripMd(s){ return s.replace(/\*\*(.+?)\*\*/g,'$1').replace(/\*(.+?)\*/g,'$1'); }
function entryLines(name){ var lines=(files[name]||'').split('\n');
  var u=lines.findIndex(function(l){ return /^עודכן לאחרונה/.test(l.trim()); });
  var body = u>=0 ? lines.slice(u+1) : lines;
  return body.filter(function(l){ l=l.trim();
    if(!l||l[0]==='#') return false;              // blank lines and section headers
    if(/^[-–—\s]*$/.test(l)) return false;        // emdash-keep: matches dash placeholders already in people's files
    return true; }); }
/* teaching empty states, each panel says what will appear here and how it arrives (P-47) */
var EMPTIES={
 'open-questions.md':'עדיין אין שאלות. הן ייוולדו בשיחה, כשמשהו שווה לשאול, הוא נכנס לכאן עם הנימוק שלו.',
 'symptoms.md':'היומן ריק, וזה בסדר. רישום ראשון הוא משפט אחד בשיחה, «תרשמי שכאב לי הראש מהצהריים».',
 'timeline.md':'ציר הזמן יתמלא מהשיחה, ביקור, ניסיון, מסמך. שורה לאירוע, החדש למעלה.',
 'medications.md':'עוד לא תועדו תרופות. גם «לא לוקחת כלום» שווה שורה, והאלרגיות למעלה חשובות מכולן.',
 'inbox.md':'ריק, הכול מסודר. מה שייקלט בדרך יחכה כאן עד המיון, ולא ילך לאיבוד.'};
function fill(panelId, chipId, name, max){ var ls=entryLines(name), p=$(panelId); p.innerHTML='';
  if(chipId) $(chipId).textContent=ls.length;
  if(!ls.length){ var e=document.createElement('div'); e.className='empty';
    e.textContent=EMPTIES[name]||'עדיין ריק, וזה בסדר גמור.'; p.appendChild(e); return; }
  ls.slice(0,max||6).forEach(function(l){ var d=document.createElement('div'); d.className='item'; d.textContent=stripMd(l); p.appendChild(d); }); }
async function render(){
  fill('p-q','c-q','open-questions.md',5);
  fill('p-sy','c-sy','symptoms.md',5);
  fill('p-tl','c-tl','timeline.md',5);
  fill('p-meds',null,'medications.md',6);
  fill('p-inbox','c-inbox','inbox.md',5);
  var al=(files['medications.md']||'').split('\n').find(function(l){return /^אלרגיות\s*[:：]/.test(l.trim())})||'אלרגיות: לא תועד';
  al=al.trim();
  /* three honest states: not recorded (nudge) · recorded none-known (calm) · recorded allergy (alert) */
  var recorded=!/לא תועד/.test(al), noneKnown=recorded && /אין|לא ידוע/.test(al);
  var b=$('allergyBanner'); b.classList.toggle('rec', recorded && !noneKnown);
  var safe=document.createElement('span'); safe.textContent=al;
  $('allergyTx').innerHTML= recorded? '<b>'+safe.innerHTML+'</b> · מוצג תמיד, בכל מסמך יוצא.' :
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
    else if(m) orphans.push(l.trim()); });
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
    if(p.file==='medications.md' && /^אלרגיות\s*[:：]/.test(p.entry)){
      var ai=ls.findIndex(function(l){return /^אלרגיות\s*[:：]/.test(l.trim())});
      if(ai>-1){
===== END package/dashboard.html (3/4) =====

===== END PART 16 =====
החלק הבא: advolog-part-17.md
