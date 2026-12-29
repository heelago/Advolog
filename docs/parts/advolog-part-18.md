חלק 18 מתוך 31. פותחים את החלק הזה כשעובדים עם הלוח. החלק הזה ממשיך את חלק 17. קראו מחלק 14 עד החלק הזה כקובץ אחד.
Open this part when using the dashboard. This part continues part 17. Read from part 14 through this part as one file.
הקבצים בחלק הזה: package/dashboard.html (5/5)

===== FILE package/dashboard.html (5/5) =====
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
===== END package/dashboard.html (5/5) =====

===== END PART 18 =====
החלק הבא: advolog-part-19.md
