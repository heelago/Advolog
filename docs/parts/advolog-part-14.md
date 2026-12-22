חלק 14 מתוך 29. פותחים את החלק הזה כשעובדים עם הלוח. החלק הזה ממשיך את חלק 13. קראו מחלק 13 עד החלק הזה כקובץ אחד.
Open this part when using the dashboard. This part continues part 13. Read from part 13 through this part as one file.
הקבצים בחלק הזה: package/dashboard.html (2/4)

===== FILE package/dashboard.html (2/4) =====
          <div class="chk"><span>בדיקת יכולות ועדכוני הכלי</span><button class="ghost" data-chk="בבקשה הריצי בדיקת יכולות ועדכוני הכלי: מה חדש ורלוונטי, ממקורות רשמיים בלבד, מקושר ומתוארך, עד עשר שורות. «אין חדש» היא תשובה שלמה.">העתקה</button></div>
          <div class="chk"><span>סיכום סשן / מסירה</span><button class="ghost" data-chk="בבקשה הכיני סיכום סשן / מסירה: מה עשינו, מה נשאר פתוח, ומה הצעד הבא, לקראת שיחה חדשה.">העתקה</button></div>
        </div>
      </div>

      <div class="col">
        <div class="panel" data-anchor="questions-panel">
          <h3>שאלות פתוחות <span class="chip" id="c-q">0</span> <button class="ph" data-for="h-q" aria-label="הסבר">?</button></h3>
          <div class="phelp" id="h-q">הרשימה שממתינה לצוות המטפל. כל שאלה נולדת בשיחה עם הנימוק שלה, למה שווה לשאול, ועם מי כדאי לדבר עליה. אחרי ביקור, השיחה מעדכנת מה נשאל ומה נענה.</div>
          <p class="sub">מרכז הכובד: מה שממתין לצוות המטפל.</p>
          <div id="p-q"></div>
        </div>
        <div class="two">
          <div class="panel" data-anchor="meds-panel"><h3>תרופות <button class="ph" data-for="h-meds" aria-label="הסבר">?</button></h3>
            <div class="phelp" id="h-meds">הקובץ נפתח באלרגיות, תמיד, כי זה הפרט שחשוב בכל מסמך. בהמשך: מה נלקח היום, ומה הופסק ולמה. דבר לא נמחק; גם תרופה שהופסקה היא מידע.</div>
            <p class="sub">אלרגיות תמיד למעלה; דבר לא נמחק.</p><div id="p-meds"></div></div>
          <div class="panel" data-anchor="symptoms-panel"><h3>יומן תסמינים <span class="chip" id="c-sy">0</span> <button class="ph" data-for="h-sy" aria-label="הסבר">?</button></h3>
            <div class="phelp" id="h-sy">שורה ליום: מה הורגש, כמה חזק (קל · בינוני · קשה), ומה היה מסביב. ימים חסרים זה נורמלי לגמרי, רופאים מחפשים תבנית, לא יומן מושלם.</div>
            <p class="sub">תבנית חשובה משלמות.</p><div id="p-sy"></div></div>
        </div>
        <div class="two">
          <div class="panel" data-anchor="timeline-panel"><h3>ציר הזמן <span class="chip" id="c-tl">0</span> <button class="ph" data-for="h-tl" aria-label="הסבר">?</button></h3>
            <div class="phelp" id="h-tl">מה קרה ומתי, ביקור, ניסיון טיפול ומה יצא ממנו, שינוי, מסמך שהתקבל. שורה לאירוע, החדש למעלה. מכאן נבנים ציר הזמן שבדוחות ו«מה נוסה».</div>
            <div id="p-tl"></div></div>
          <div class="panel" data-anchor="reports-panel"><h3>דוחות <button class="ph" data-for="h-rep" aria-label="הסבר">?</button></h3>
            <div class="phelp" id="h-rep">דפי הכנה, סיכומים ושאר מסמכים שהשיחה מכינה נשמרים בתיקיית reports ומופיעים כאן. פותחים אותם כמו כל קובץ; הדפסה, מתוך הקובץ.</div>
            <div id="p-rep"></div></div>
        </div>
      </div>
    </div>

  </section>

  <!-- ================= SCRUB VIEW ================= -->
  <section class="view" id="v-scrub" data-anchor="scrub">
    <div class="panel man">
      <h3>ניקוי טקסט לפני שיתוף</h3>
      <p class="sub">מדביקים טקסט שעומד לצאת החוצה, סיכום לשיתוף, שאלה לפורום, ציטוט ממסמך. הכלי מסמן לבדיקה את המזהים של מי שהרשומה עליו: תעודת זהות (נבדקת בספרת ביקורת), שם, כתובת מדויקת, מספרי תיק, טלפון ודוא״ל. שום דבר לא נמחק לבד, לחיצה על סימון מבטלת אותו, וכפתור אחד מכין עותק נקי.</p>
      <p class="sub"><b>נשארים בכוונה: שמות רופאים ומוסדות.</b> מקור הטיפול הוא לא זהות המטופל או המטופלת.</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:8px">
        <label for="scrubNames" style="font-size:14.5px">שמות לסימון:</label>
        <input type="text" id="scrubNames" style="max-width:340px" placeholder="שם פרטי ומשפחה, מופרדים בפסיק">
      </div>
      <p class="note" id="scrubWho"></p>
      <textarea id="scrubIn" placeholder="הטקסט שעומד לצאת, מדביקים כאן."></textarea>
      <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap; align-items:center">
        <button class="btn" id="scrubBtn">סימון מזהים</button>
        <button class="ghost" id="scrubCopyBtn" hidden>העתקת העותק הנקי</button>
      </div>
      <div class="leg" id="scrubLeg" hidden></div>
      <div id="scrubOut" hidden></div>
      <p class="note" id="scrubNote" hidden>רגע לפני: מה באמת יש בטקסט הזה, ולאן הוא הולך? סימון שנראה מיותר, לוחצים עליו והוא מבוטל. בעותק הנקי כל סימון פעיל מוחלף בסוגריים, למשל [שם] או [טלפון]. הבדיקה שלך היא הקובעת, הכלי עוזר לעיניים, לא מחליף אותן.</p>
    </div>
  </section>

  <!-- ================= HELP VIEW ================= -->
  <section class="view" id="v-help" data-anchor="manual">
    <div class="panel man">
      <h3>המדריך, איך הלוח עובד</h3>
      <p class="sub">הכול כאן קורה אצלך במחשב. אין רשת, אין חשבון, אין שרת, אף פעם.</p>

      <h4>מה זה הלוח</h4>
      <p>הרשומות הרפואיות שלך הן קבצי טקסט פשוטים, בתיקייה שלך. השיחה עם העוזר היא המוח, שם מספרים, שואלים, מכינים דוחות. הלוח הזה הוא החלון והידיים: הוא מראה מה יש בקבצים, ומכניס לתוכם את מה שהשיחה הציעה, רק אחרי שאישרת. אפשר לפתוח כל קובץ גם בלי הלוח, בכל עורך טקסט; הכול שלך, קריא לבני אדם, ועובד גם בלי שום בינה מלאכותית.</p>

      <h4>החיבור הראשון</h4>
      <ul>
        <li>שומרים את הקובץ הזה בתיקייה שתהיה תיקיית הרשומות (למשל תיקייה חדשה בשם «הרשומות שלי»).</li>
        <li>פותחים אותו בדפדפן שתומך בגישה לתיקיות (כרום למשל), פשוט לחיצה כפולה על הקובץ.</li>
        <li>לוחצים «בחירת התיקייה» ובוחרים את אותה תיקייה. הדפדפן יבקש אישור, זו הרשות היחידה שהלוח צריך.</li>
        <li>שבעת קובצי הרשומות נוצרים אם אינם, ונקראים אם ישנם. זהו, מחוברים.</li>
      </ul>

      <h4>מעגל העבודה</h4>
      <p>שיחה ← בלוק עדכון ← הדבקה בלוח ← החלה ← הקבצים מתעדכנים. ובחזרה: «הודעה לשיחה» מכינה טקסט, «העתקה» שמה אותו בלוח, ומדביקים אותו בשיחה הראשית של הפרויקט. «העתקת בלוק ההקשר» נותנת לשיחה הבאה את נקודת הפתיחה. שום דבר לא יוצא מהמכשיר.</p>

      <h4>הודעה לשיחה</h4>
      <p>כותבים בתיבה, או בוחרים רישום תסמין, הכנה לתור, או טיוטת בקשה. לוחצים «העתקה», ופותחים את השיחה הראשית של הפרויקט כדי להדביק. הלוח לא יכול להכניס הודעה לשיחה בעצמו, ולכן ההעתקה היא הדרך. שום דבר לא נשלח.</p>

      <h4>הקבצים עצמם</h4>
      <ul>
        <li><b>profile.md</b>, מי כאן, והעדפות.</li>
        <li><b>medications.md</b>, תרופות; אלרגיות תמיד בראש הקובץ.</li>
        <li><b>timeline.md</b>, מה קרה ומתי, שורה לאירוע.</li>
        <li><b>symptoms.md</b>, יומן תסמינים מהיר.</li>
        <li><b>open-questions.md</b>, השאלות שממתינות לצוות המטפל.</li>
        <li><b>professional-review.md</b>, רק מה שאנשי מקצוע אמיתיים אמרו, כלשונם.</li>
        <li><b>inbox.md</b>, מה שעוד לא סודר.</li>
        <li><b>my-record.md</b>, קובץ אחד עם אותם שבעה חלקים. אם הוא לבד בתיקייה, הלוח קורא אותו. אם יש גם שבעה קבצים, הם מוצגים, והקובץ האחד לא מתמזג לבד.</li>
        <li><b>reports/</b>, הדוחות שהשיחה הכינה, מתוארכים.</li>
      </ul>

      <h4>גיבוי ושחזור</h4>
      <p>«גיבוי, הורדת הכול» מוריד קובץ אחד מתוארך עם כל הרשומות; שומרים אותו במקום נוסף (ענן, דיסק, מייל לעצמך). שחזור: נותנים את קובץ הגיבוי לשיחה, והיא בונה את הקבצים מחדש. תמונות ודוחות מגובים בהעתקת התיקייה עצמה.</p>

      <h4>שני כלי הפרטיות</h4>
      <p><b>צנזור חזותי</b>, לתמונות של מסמכים, לפני שמעלים אותן לשיחה: משחירים, משנים שם, מורידים עותק נקי. <b>ניקוי טקסט</b>, לטקסט שיוצא החוצה: מסמן את המזהים לבדיקה ומכין עותק נקי. שניהם עובדים כולם אצלך במחשב, בכל דפדפן, גם בלי חיבור לתיקייה.</p>

      <h4>שאלות נפוצות</h4>
      <ul>
        <li><b>הדפדפן לא תומך בגישה לתיקיות?</b> לא נורא: הכול ממשיך לעבוד דרך השיחה בלבד, היא מלווה שמירה של קובץ אחד בכל פעם. שני כלי הפרטיות עובדים כאן בכל מקרה.</li>
        <li><b>החלה נכשלה?</b> הפריט נשאר ממתין ולא הולך לאיבוד. אפשר לנסות שוב, או לבקש מהשיחה בלוק חדש.</li>
        <li><b>משהו נשלח לאינטרנט?</b> לא. שום דבר, אף פעם. הקובץ הזה לא ניגש לרשת בכלל.</li>
        <li><b>אפשר לערוך קבצים ביד?</b> כן. הם שלך. הלוח יקרא את מה שכתבת בפעם הבאה שנפתח.</li>
        <li><b>הלוח חובה?</b> לא. הוא נוחות. השיחה לבדה מספיקה תמיד.</li>
      </ul>
    </div>
  </section>

  <!-- ================= CENSOR VIEW ================= -->
  <section class="view" id="v-censor" data-anchor="censor">
    <div class="panel">
      <h3>צנזור חזותי, לפני שמישהו רואה</h3>
      <p class="sub">טוענים צילום של מסמך, משחירים את מה שלא צריך לצאת, משנים שם לקובץ, ומורידים עותק נקי. הכול קורה כאן, במחשב שלך; הקובץ המקורי לא משתנה, ושום דבר לא נשלח לשום מקום. את העותק הנקי מעלים לשיחה, לא את המקור.</p>
      <p class="sub">עובד עם תמונות (צילום או צילום מסך). קובצי PDF, לא בגרסה הזאת: אפשר לצלם את העמוד או לעשות צילום מסך, וזה עובד מצוין.</p>
      <input type="file" id="cfile" accept="image/*">
      <div id="carea" hidden>
        <p class="note">גוררים מלבן על כל אזור להשחרה. ההשחרה נצרבת בעותק, אי אפשר להסיר אותה מהקובץ שיורד.</p>
        <div id="cwrap"><canvas id="cv"></canvas></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center">
          <button class="ghost" id="undoBtn">ביטול המלבן האחרון</button>
          <input type="text" id="rename" style="max-width:260px" aria-label="שם הקובץ לשמירה">
          <button class="btn" id="dlBtn">הורדת העותק הנקי</button>
        </div>
      </div>
    </div>
  </section>
</div>
<div id="toast" role="status" aria-live="polite" aria-atomic="true"></div>

<script>
/* @anchor: state */
var dir=null, files={}, RECORDS=['profile.md','medications.md','timeline.md','symptoms.md','open-questions.md','professional-review.md','inbox.md'];
var TEMPLATES={
 'profile.md':'# הפרופיל שלי\nמי כאן, והעדפות. הקובץ שלך, לספר לי, או לערוך בעצמך.\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'medications.md':'# תרופות\nאלרגיות למעלה, תמיד. מה שנלקח היום, מה שהופסק ולמה, כלום לא נמחק.\nאלרגיות: לא תועד\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'timeline.md':'# ציר הזמן\nמה קרה ומתי, שורה לאירוע, החדש למעלה.\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'symptoms.md':'# יומן תסמינים\nתבנית חשובה משלמות, ימים חסרים זה נורמלי.\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'open-questions.md':'# שאלות פתוחות\nכל מה שמחכה לצוות המטפל, כולל מה שנשקל והונח בצד, עם הסיבה, במילים שלהם.\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'professional-review.md':'# ממצאים מאנשי מקצוע\nרק מה שאנשי מקצוע אמיתיים אמרו, כלשונו. ריק כאן, מידע אמיתי, לא כישלון.\nעודכן לאחרונה: (עדיין לא) · חדש\n',
 'inbox.md':'# תיבת קליטה\nכל מה שעוד לא סודר: קליטות, הצעות, דברים לאחר כך. שום דבר לא נכנס לרשומות בלי אישור.\nעודכן לאחרונה: (עדיין לא) · חדש\n'};
function $(id){return document.getElementById(id)}
var t; function toast(m){var e=$('toast'); e.textContent=m; e.style.opacity=1; clearTimeout(t); t=setTimeout(function(){e.style.opacity=0},4000);}
var COPY_TOAST='הועתק. מדביקים בשיחה הראשית של הפרויקט.';
function today(){var d=new Date(); return d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear();}

/* @anchor: theme */
$('themeBtn').onclick=function(){var r=document.documentElement, d=r.getAttribute('data-theme')==='dark';
  r.setAttribute('data-theme', d?'light':'dark'); this.textContent=d?'מצב כהה':'מצב בהיר';};

/* @anchor: tabs */
document.querySelectorAll('.tab').forEach(function(b){ b.onclick=function(){
===== END package/dashboard.html (2/4) =====

===== END PART 14 =====
החלק הבא: advolog-part-15.md
