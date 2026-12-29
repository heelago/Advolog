חלק 16 מתוך 31. פותחים את החלק הזה כשעובדים עם הלוח. החלק הזה ממשיך את חלק 15. קראו מחלק 14 עד החלק הזה כקובץ אחד.
Open this part when using the dashboard. This part continues part 15. Read from part 14 through this part as one file.
הקבצים בחלק הזה: package/dashboard.html (3/5)

===== FILE package/dashboard.html (3/5) =====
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
  toast(loadNote||'מחובר. הרשומות נקראו.');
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
var singleFile=false, singleLead='', recordText='', loadNote='';
var SECTION_TO_FILE={'הפרופיל שלי':'profile.md','הפרופיל':'profile.md','תרופות':'medications.md','ציר הזמן':'timeline.md','יומן תסמינים':'symptoms.md','שאלות פתוחות':'open-questions.md','ממצאים מאנשי מקצוע':'professional-review.md','ממצאים':'professional-review.md','תיבת קליטה':'inbox.md'};
var FILE_TO_SECTION={'profile.md':'הפרופיל שלי','medications.md':'תרופות','timeline.md':'ציר הזמן','symptoms.md':'יומן תסמינים','open-questions.md':'שאלות פתוחות','professional-review.md':'ממצאים מאנשי מקצוע','inbox.md':'תיבת קליטה'};
/* my-record.md. Lines that belong to none of the seven parts are kept in lead and written back,
   and a part that appears twice is joined, so a save never drops text a person put there. */
/* SINGLE-START */
function parseSingle(text){
  var out={files:{}, lead:[]}, current=null, seenTitle=false, seenUpdated=false;
  String(text).split(/\r?\n/).forEach(function(l){
    var m=l.match(/^##\s+(.+?)\s*$/), f=m&&SECTION_TO_FILE[m[1].trim()];
    if(f && f!==current){ current=f; if(out.files[f]==null) out.files[f]=''; else out.files[f]+='\n'; return; }
    if(current){ out.files[current]+=l+'\n'; return; }
    /* the title and the date line are written again on every save */
    if(!seenTitle && l.trim()==='# הרשומה שלי'){ seenTitle=true; return; }
    if(!seenUpdated && /^עודכן לאחרונה/.test(l.trim())){ seenUpdated=true; return; }
    out.lead.push(l);
  });
  Object.keys(out.files).forEach(function(f){ out.files[f]=out.files[f].replace(/^\n+/,'').replace(/\n$/,''); });
  out.lead=out.lead.join('\n').trim();
  return out;
}
function buildSingle(files,lead,date){
  var parts=['# הרשומה שלי','עודכן לאחרונה: '+date+' · קובץ',''];
  if(lead) parts.push(lead,'');
  RECORDS.forEach(function(name){ if(files[name]==null) return;
    parts.push('## '+FILE_TO_SECTION[name], String(files[name]).replace(/\s+$/,''), ''); });
  return parts.join('\n');
}
/* SINGLE-END */
async function flushSingle(){
  var h=await dir.getFileHandle('my-record.md',{create:true});
  var w=await h.createWritable(); await w.write(buildSingle(files,singleLead,today())); await w.close();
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
  singleFile=false; singleLead=''; recordText=''; loadNote='';
  var hasSingle=await fileExists('my-record.md');
  var hasSeven=false;
  for(var i=0;i<RECORDS.length;i++){ if(await fileExists(RECORDS[i])){ hasSeven=true; break; } }
  if(hasSingle) recordText=await (await (await dir.getFileHandle('my-record.md')).getFile()).text();
  if(hasSingle && !hasSeven){
    singleFile=true;
    var one=parseSingle(recordText); files=one.files; singleLead=one.lead;
  } else {
    if(hasSingle && hasSeven) loadNote='נמצאו גם שבעה קבצים וגם my-record.md. מוצגים שבעת הקבצים.';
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
/* @anchor: allergy, reading the allergy line. "Not recorded" over a listed allergy is the worst
   thing this page could show, so whatever can't be read as "not recorded" or "none" shows as
   listed, in the person's own words, and an allergy that sits outside the line shows as "check".
   tools/dash_check.mjs runs the block between the two marks. */
/* ALLERGY-START */
var ALLERGY_RE=/^(אלרגי(?:ה|ות)(?:\s+(?:ידוע(?:ה|ות)|(?:ל|של\s+)?(?:תרופ(?:ה|ות)|מזון|מאכלים)|תרופתי(?:ת|ות)|נוספות|אחרות))*)\s*(\(\s*קוד(?:ם|מת|מות)\s*\))?\s*[:：]\s*(.*)$/;
var NOTE='(?:\\s*\\((?:נמסר|נכון ל|עודכן)[^()]*\\))?', WHEN='(?:\\s*[,·]?\\s*\\(?[\\d./\\-]{4,10}\\)?)?', END='\\s*[.\\-\\u2013\\u2014]*$';
var NOT_RECORDED_RE=new RegExp('^(?:|\\?+|(?:עדיין\\s+|עוד\\s+)?לא\\s+(?:תועד|נרשמ|נשאל|נמסר|צוינ|נבדק)(?:ה|ו|נו|תי)?(?:\\s+עדיין)?|לא\\s+(?:נרשם|צוין)(?:\\s+עדיין)?|טרם(?:\\s+(?:תועד|נרשם|נשאל|נמסר|נבדק)(?:ה|ו)?)?|אין\\s+(?:מידע|תיעוד)|not recorded|unknown)'+WHEN+END,'i');
var NONE_RE=new RegExp('^(?:(?:אין|ללא|לא\\s+ידוע(?:ה|ות)?(?:\\s+על)?)(?:\\s+(?:שום\\s+)?(?:אלרגי(?:ה|ות)|רגישו(?:ת|יות)))?(?:\\s+(?:ידוע(?:ה|ות)|לתרופ(?:ה|ות)|למזון))*|שולל(?:ת|ים)?(?:\\s+אלרגי(?:ה|ות))?|none(?:\\s+known)?|nkd?a)'+NOTE+WHEN+END,'i');
/* a line without bullets, bold marks, vowel points, or the invisible direction marks Hebrew text often carries */
function plainLine(l){ return String(l).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff\u0591-\u05bd\u05bf-\u05c7]/g,'').replace(/[*_`]/g,'').replace(/\u00a0/g,' ')
  .replace(/^(?:[\s>•·\-\u2013\u2014]|\d+[.)]\s)+/,'').trim(); }
function allergyLine(l){ var p=plainLine(l), m=p.match(ALLERGY_RE); if(!m) return null;
  var v=m[3].trim(), label=m[1].replace(/\s+/g,' ').replace(/^אלרגיה/,'אלרגיות').replace(/ ידוע(?:ה|ות)/g,'');
  return {previous:!!m[2], label:label, value:v, text:p, state:NOT_RECORDED_RE.test(v)?'not-recorded':NONE_RE.test(v)?'none-known':'listed'}; }
/* the line an update belongs on: same label, a listed allergy before "none", and that before "not recorded" */
var ALLERGY_RANK={'listed':3,'none-known':2,'not-recorded':1};
function allergyIndex(lines,label){ var best=-1, top=0;
  lines.forEach(function(l,i){ var a=allergyLine(l); if(a && !a.previous && a.label===label && ALLERGY_RANK[a.state]>top){ top=ALLERGY_RANK[a.state]; best=i; } });
  return best; }
/* {state, text, file}: listed · none-known · not-recorded · check (an allergy is mentioned, but not on a
   line this page can read). others: more texts to look in before saying "not recorded" */
function allergyState(meds,others){
  var lines=String(meds||'').split('\n'), found={}, seen={};
  lines.forEach(function(l){ var a=allergyLine(l); if(!a || a.previous || seen[a.text]) return; seen[a.text]=1; (found[a.state]=found[a.state]||[]).push(a.text); });
  if(found.listed) return {state:'listed', text:found.listed.join(' · ')};
  /* "אלרגיות:" with nothing after it and something under it: a list this page can't vouch for */
  function listUnder(all,i){ var a=allergyLine(all[i]); if(!a || a.previous || a.value) return false;
    var next=all.slice(i+1).find(function(x){return plainLine(x)}); return !!next && !/^\s*#/.test(next) && !/^עודכן לאחרונה/.test(plainLine(next)) && !allergyLine(next); }
  if(lines.some(function(l,i){ return listUnder(lines,i); })) return {state:'check', file:'medications.md'};
  if(found['none-known']) return {state:'none-known', text:found['none-known'].join(' · ')};
  if(lines.some(function(l){ var p=plainLine(l), a=allergyLine(l);
    if(/^#*\s*אלרגיות (?:תמיד )?(?:למעלה|בראש)/.test(p) || (a && !a.previous)) return false;
    return /אלרגי|אנפילק|allerg|anaphyla|רגישו(?:ת|יות)\s*(?:לתרופ|:)/i.test(p); })) return {state:'check', file:'medications.md'};
  for(var i=0;i<(others||[]).length;i++){ var all=String(others[i].text||'').split('\n');
    if(all.some(function(l,n){ var a=allergyLine(l); return a ? (!a.previous && a.state!=='not-recorded') || listUnder(all,n) : /^\s*#.*אלרגי/.test(l); }))
      return {state:'check', file:others[i].file}; }
  return {state:'not-recorded'}; }
/* what one incoming allergy line does to the lines of medications.md. Nothing is deleted: the value
   that was there stays on an "(קודם)" line. null: no line to update, add it as a new one. */
function allergyUpdate(ls,entry){ var a=allergyLine(entry), i=a&&!a.previous?allergyIndex(ls,a.label):-1;
  if(i<0) return null;
  var old=allergyLine(ls[i]);
  if(old.value===a.value || (old.state==='not-recorded' && a.state==='not-recorded')) return {same:true};
  if(a.state==='not-recorded') return {kept:old.text, why:'empty'};
  if(ls.some(function(l){var b=allergyLine(l); return b && b.label===a.label && b.value===a.value;})) return {kept:old.text, why:'earlier'};
  var out=ls.slice(); out[i]=a.label+': '+a.value;
  if(old.state!=='not-recorded') out.splice(i+1,0,a.label+' (קודם): '+old.value);
  return {lines:out}; }
/* ALLERGY-END */

/* teaching empty states, each panel says what will appear here and how it arrives (P-47) */
var EMPTIES={
 'open-questions.md':'עדיין אין שאלות. הן ייוולדו בשיחה, כשמשהו שווה לשאול, הוא נכנס לכאן עם הנימוק שלו.',
 'symptoms.md':'היומן ריק, וזה בסדר. רישום ראשון הוא משפט אחד בשיחה, «תרשמי שכאב לי הראש מהצהריים».',
 'timeline.md':'ציר הזמן יתמלא מהשיחה, ביקור, ניסיון, מסמך. שורה לאירוע, החדש למעלה.',
===== END package/dashboard.html (3/5) =====

===== END PART 16 =====
החלק הבא: advolog-part-17.md
