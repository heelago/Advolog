חלק 13 מתוך 29. פותחים את החלק הזה כשעובדים עם הלוח.
Open this part when using the dashboard.
הקבצים בחלק הזה: package/dashboard.html (1/4)

===== FILE package/dashboard.html (1/4) =====
<!doctype html>
<!-- Advolog — הלוח (tier-B dashboard, v1 build)
     One self-contained file. No network requests, ever (P-51). Reads/writes the same
     record files as every tier via the File System Access API. Named anchors throughout
     (@anchor comments + data-anchor) — build instructions reference these, never line numbers.
     Structure: mockup direction א «הקלסר» per architecture §3.8 + Heela's theme/type directives. -->
<html lang="he" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Defense-in-depth: this file never talks to the network. The CSP blocks any external
     fetch/script/beacon, so even if crafted text slipped past the textContent rendering
     it could not exfiltrate the record folder. Inline script/style are self-contained here;
     data:/blob: images are the censor tool's own local pixels.
     frame-ancestors is omitted: a meta CSP ignores it, and the console warns. -->
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'">
<title>Advolog · הלוח</title>
<style>
  :root{
    --ground:#F5F7F8; --surface:#FFFFFF; --ink:#1C2A28; --muted:#44524F; --line:#C9D3D1;
    --accent:#25675B; --accent-ink:#FFFFFF; --accent-soft:#DFEDEA;
    --amber:#8F4D0D; --amber-bg:#F7EBDA; --alert:#8E3526; --alert-bg:#F6E7E3; --good:#2F6B3F;
  }
  :root[data-theme="dark"]{
    --ground:#141B1A; --surface:#1C2624; --ink:#E6ECEA; --muted:#A8B5B1; --line:#2C3936;
    --accent:#5FB4A3; --accent-ink:#0F1A18; --accent-soft:#24413C;
    --amber:#D89A55; --amber-bg:#3A2E1D; --alert:#D07862; --alert-bg:#3C2723; --good:#7CB98A;
  }
  *{box-sizing:border-box}
  body{background:var(--ground); color:var(--ink); margin:0; font-size:16px; line-height:1.6;
    font-family:"Segoe UI","Helvetica Neue","Arial Hebrew","Noto Sans Hebrew",Arial,sans-serif;}
  .wrap{max-width:1100px; margin:0 auto; padding:18px 18px 60px;}
  header{display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; margin-bottom:12px;}
  header h1{font-size:20px; margin:0;}
  .hbtns{display:flex; gap:8px; flex-wrap:wrap;}
  .tabs{display:flex; gap:8px; margin:0 0 14px; flex-wrap:wrap;}
  .tab{border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:999px;
    padding:8px 18px; font-size:15.5px; cursor:pointer; font-weight:600;}
  .tab[aria-selected="true"]{background:var(--accent); border-color:var(--accent); color:var(--accent-ink);}
  button:focus-visible,input:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}
  .view{display:none}.view.on{display:block}
  .banner{border-radius:8px; padding:11px 15px; margin-bottom:14px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;
    border:1px solid var(--line); border-right:5px solid var(--amber); background:var(--amber-bg); font-size:15.5px;}
  .banner.rec{border-right-color:var(--alert); background:var(--alert-bg);}
  .banner .sp{flex:1}
  .grid{display:grid; grid-template-columns:300px 1fr; gap:14px;}
  @media (max-width:840px){ .grid{grid-template-columns:1fr} }
  .col{display:flex; flex-direction:column; gap:14px;}
  .two{display:grid; grid-template-columns:1fr 1fr; gap:14px;} @media (max-width:660px){.two{grid-template-columns:1fr}}
  .panel{background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:14px 16px;}
  .panel h3{margin:0 0 4px; font-size:16.5px;}
  .panel .sub{color:var(--muted); font-size:15px; margin:0 0 10px;}
  .item{padding:9px 0; border-top:1px solid var(--line); font-size:15.5px; overflow-wrap:anywhere;}
  .item:first-of-type{border-top:none}
  .empty{color:var(--muted); font-size:15px; padding:6px 0;}
  .chip{display:inline-block; border-radius:7px; padding:1px 9px; font-size:12.5px; background:var(--accent-soft); color:var(--accent); font-weight:600; margin-inline-start:6px;}
  .btn{background:var(--accent); color:var(--accent-ink); border:none; border-radius:8px; padding:8px 15px; font-size:15px; font-weight:600; cursor:pointer;}
  .btn.sm{padding:5px 11px; font-size:13.5px;}
  .ghost{border:1px solid var(--line); background:transparent; color:var(--ink); border-radius:8px; padding:6px 13px; font-size:14px; cursor:pointer;}
  .btn:disabled{opacity:.5; cursor:default}
  textarea, input[type=text]{width:100%; background:var(--ground); color:var(--ink); border:1px solid var(--line);
    border-radius:8px; padding:9px 11px; font-size:15px; font-family:inherit;}
  textarea{min-height:110px; resize:vertical}
  .pend{border:1px dashed var(--accent); border-radius:8px; padding:9px 11px; margin-top:8px; font-size:14.5px;
    display:flex; gap:8px; align-items:center; justify-content:space-between; flex-wrap:wrap;}
  .pend.err{border-color:var(--alert); color:var(--alert)}
  .note{color:var(--muted); font-size:14px; margin-top:8px;}
  #cwrap{border:1px solid var(--line); border-radius:10px; background:var(--surface); padding:10px; touch-action:none;}
  #cv{max-width:100%; display:block; margin:0 auto; cursor:crosshair; border-radius:6px;}
  .gate{background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:22px; max-width:640px; margin:30px auto; font-size:16px;}
  .gate h2{margin:0 0 8px; font-size:18px;}
  .gate p{margin:8px 0}
  #toast{position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:var(--ink); color:var(--ground);
    border:2px solid var(--accent); border-radius:12px; padding:16px 22px; font-size:18px; font-weight:600;
    line-height:1.45; max-width:min(560px, calc(100% - 32px)); text-align:center;
    box-shadow:0 10px 28px rgba(0,0,0,.35); opacity:0; transition:opacity .25s; pointer-events:none; z-index:20;}
  .ph{border:1px solid var(--line); background:transparent; color:var(--muted); border-radius:50%;
    width:22px; height:22px; font-size:13px; cursor:pointer; line-height:1; padding:0; margin-inline-start:6px; font-weight:600;}
  .phelp{display:none; color:var(--muted); font-size:14.5px; border-inline-start:3px solid var(--accent-soft); padding:4px 10px; margin:6px 0 8px;}
  .phelp.on{display:block}
  .chk{display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 0;}
  .chk + .chk{border-top:1px solid var(--line);}
  .chk span{font-size:15px}
  mark.mk{background:var(--amber-bg); color:inherit; border-bottom:2px solid var(--amber); border-radius:3px; padding:0 2px; cursor:pointer;}
  mark.mk.off{background:transparent; border-bottom:2px dotted var(--line); opacity:.65; text-decoration:line-through;}
  #scrubOut{background:var(--ground); border:1px solid var(--line); border-radius:8px; padding:10px 12px; font-size:15px;
    line-height:1.8; white-space:pre-wrap; overflow-wrap:anywhere; margin-top:8px;}
  .leg{display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; font-size:13.5px; color:var(--muted);}
  .leg span{border:1px solid var(--line); border-radius:7px; padding:1px 8px;}
  .man{max-width:760px;} .man h4{margin:16px 0 4px; font-size:16px;} .man p,.man li{font-size:15px;} .man ul{padding-inline-start:20px;}
  @media (prefers-reduced-motion: reduce){ *{transition:none !important} }
</style>
</head>
<body>
<div class="wrap">
  <header data-anchor="header">
    <h1>Advolog · הלוח</h1>
    <div class="hbtns">
      <button class="ghost" id="themeBtn">מצב כהה</button>
      <button class="ghost" id="exportBtn" disabled>גיבוי, הורדת הכול</button>
    </div>
  </header>

  <div class="tabs" role="tablist" data-anchor="tabs">
    <button class="tab" data-v="board" aria-selected="true">הלוח</button>
    <button class="tab" data-v="censor" aria-selected="false">צנזור חזותי</button>
    <button class="tab" data-v="scrub" aria-selected="false">ניקוי טקסט</button>
    <button class="tab" data-v="help" aria-selected="false">עזרה</button>
  </div>

  <!-- @anchor: gate — connect / unsupported -->
  <div id="gate" class="gate">
    <h2>חיבור לתיקייה</h2>
    <p>הלוח קורא וכותב ישירות בקובצי הרשומות שלך, באותה תיקייה שבה יושב הקובץ הזה. שום דבר לא נשלח לשום מקום: אין רשת, אין חשבון, אין שרת.</p>
    <p>«הודעה לשיחה» צריכה תיקייה מחוברת. בלי החיבור, ממשיכים דרך השיחה עצמה.</p>
    <p id="gateMsg"></p>
    <button class="btn" id="connectBtn">בחירת התיקייה</button>
    <p class="note" id="dropHint">אפשר גם פשוט לגרור את התיקייה לתוך החלון הזה, זה אותו חיבור.</p>
    <p class="note">אם הדפדפן לא מציע גישה לתיקיות, ממשיכים במסלול המלא דרך השיחה או פותחים את הלוח בדפדפן מחשב שתומך בגישה לתיקיות. שני כלי הפרטיות עובדים גם בלי חיבור.</p>
  </div>

  <!-- ================= BOARD VIEW ================= -->
  <section class="view" id="v-board" data-anchor="board">
    <div class="banner" id="allergyBanner" data-anchor="allergy-banner">
      <span id="allergyTx"><b>אלרגיות: לא תועד.</b> זה הפרט הבטיחותי הכי חשוב לרישום, אפשר להוסיף דרך השיחה בכל רגע.</span>
      <span class="sp"></span>
    </div>

    <div class="grid">
      <div class="col">
        <div class="panel" data-anchor="sync-panel">
          <h3>הדבקה מהשיחה <button class="ph" data-for="h-sync" aria-label="הסבר">?</button></h3>
          <div class="phelp" id="h-sync">בסוף שיחה (או כשמבקשים) השיחה נותנת «בלוק עדכון», טקסט אחד עם כל מה שחדש. מעתיקים, מדביקים כאן, ולוחצים «בדיקת הבלוק»: כל פריט מוצג לאישור. עד שלוחצים «החלה», שום דבר לא נכתב לקבצים.</div>
          <p class="sub">בלוק אחד לשיחה. מודבק כאן, נבדק, מוחל, פריט־פריט או הכול. שום דבר לא נכנס לרשומות בלי החלה.</p>
          <textarea id="syncIn" placeholder="◇ עדכון מהשיחה · 31.7.2026&#10;תסמינים + · 31.7 · ...&#10;ציר הזמן + · 31.7 · ...&#10;שאלות + · ק-05 · ..."></textarea>
          <div style="margin-top:8px"><button class="btn" id="parseBtn">בדיקת הבלוק</button>
            <button class="ghost" id="applyAllBtn" hidden>החלת הכול</button></div>
          <div id="pends"></div>
          <div class="note" id="syncNote"></div>
        </div>
        <div class="panel" data-anchor="context-panel">
          <h3>הקשר חזרה לשיחה <button class="ph" data-for="h-ctx" aria-label="הסבר">?</button></h3>
          <div class="phelp" id="h-ctx">התנועה ההפוכה: לוחצים, ומקבלים בלוק קצר להדבקה בהודעה הראשונה של שיחה חדשה, כך השיחה יודעת מיד איפה הדברים עומדים, בלי לספר הכול מחדש.</div>
          <p class="sub">בלוק פתיחה לשיחה הבאה, מעודכן ממה שבאמת בקבצים.</p>
          <button class="ghost" id="ctxBtn">העתקת בלוק ההקשר</button>
        </div>
        <div class="panel" data-anchor="message-panel">
          <h3>הודעה לשיחה</h3>
          <p class="sub">כותבים כאן. ההעתקה היא הדרך. מדביקים בשיחה הראשית של הפרויקט. שום דבר לא יוצא מהמכשיר.</p>
          <div class="chk"><span>רישום תסמין</span><button class="ghost" type="button" data-msg="אני רוצה לרשום תסמין. שאלי אותי שאלה אחת, ושמרי רק אחרי שאומר כן.">הכנסה</button></div>
          <div class="chk"><span>הכנה לתור</span><button class="ghost" type="button" data-msg="יש לי תור. הכיני דף קצר: מה קרה, מה נוסה, ומה חשוב לשאול. בלי אבחנה ובלי שינוי תרופה.">הכנסה</button></div>
          <div class="chk"><span>טיוטת בקשה</span><button class="ghost" type="button" data-msg="אני רוצה טיוטה לבקשה. אל תשלחי אותה. אם אין הסכמה קריאה בפרופיל, אל תכתבי טיוטה לאדם אחר, ותגידי למה.">הכנסה</button></div>
          <textarea id="msgOut" placeholder="או כותבים כאן חופשי."></textarea>
          <div style="margin-top:8px"><button class="btn" id="msgCopy" type="button">העתקה</button></div>
          <p class="note">אחרי ההעתקה פותחים את השיחה הראשית של הפרויקט ומדביקים. הלוח לא שולח את ההודעה בעצמו.</p>
        </div>
        <div class="panel" data-anchor="inbox-panel">
          <h3>תיבת קליטה <span class="chip" id="c-inbox">0</span> <button class="ph" data-for="h-inbox" aria-label="הסבר">?</button></h3>
          <div class="phelp" id="h-inbox">כל מה שנקלט ועוד לא סודר, קליטות מרגעים עמוסים, הצעות שמחכות להחלטה. המיון עצמו קורה בשיחה, כשנוח; שום דבר לא נכנס לרשומות בלי אישור.</div>
          <p class="sub">מה שעוד לא סודר. הסידור עצמו נעשה בשיחה, בזמן מיון.</p>
          <div id="p-inbox"></div>
        </div>
        <div class="panel" data-anchor="checkups-panel">
          <h3>בדיקות תקופתיות <button class="ph" data-for="h-chk" aria-label="הסבר">?</button></h3>
          <div class="phelp" id="h-chk">בדיקות שאפשר להריץ מדי פעם. הלוח לא מריץ אותן בעצמו, אין לו רשת, אז לוחצים «העתקה», מדביקים בשיחה, והעוזרת מריצה. התוצאה תמיד נוחתת בתיבת הקליטה כהצעה, אף פעם לא ישר לרשומות.</div>
          <p class="sub">להעתיק, להדביק בשיחה, והעוזרת מריצה. התוצאה לתיבת הקליטה.</p>
          <div class="chk"><span>סריקת מחקר וקהילות</span><button class="ghost" data-chk="בבקשה הריצי את סריקת המחקר והקהילות: דיגסט קצר ועדכני למצב שלי, עם רובדי ראיות מסומנים. «אין חדש» היא תוצאה שלמה. להניח בתיבת הקליטה.">העתקה</button></div>
          <div class="chk"><span>בדיקת טריות התיקייה</span><button class="ghost" data-chk="בבקשה בדקי אם יש בתיקייה קבצים או פתקים חדשים מאז הפעם שעברה, והציעי איך לשלב אותם, הכול לתיבת הקליטה.">העתקה</button></div>
===== END package/dashboard.html (1/4) =====

===== END PART 13 =====
החלק הבא: advolog-part-14.md
