// Checks the dashboard save path and the allergy line. Node, no packages.
//
//     node tools/dash_check.mjs
//
// It runs the save functions from package/dashboard.html against a stand-in
// folder, and the allergy functions on invented lines. It does not open a page, so clicking through the dashboard is a
// separate, human step.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("package/dashboard.html", root), "utf8");

const save = html.match(/async function flushSingle\(\)[\s\S]*?(?=\nasync function loadAll)/);
assert.ok(save, "the save functions are missing from package/dashboard.html");
const one = html.match(/\/\* SINGLE-START \*\/([\s\S]*?)\/\* SINGLE-END \*\//);
assert.ok(one, "SINGLE-START and SINGLE-END are missing from package/dashboard.html");
const names = html.match(/var SECTION_TO_FILE=.*\nvar FILE_TO_SECTION=.*/);
assert.ok(names, "the section names are missing from package/dashboard.html");

let count = 0;
function check(name, run) {
  try {
    run();
    count += 1;
  } catch (err) {
    console.error(`dash_check: failed: ${name}\n${err.message}`);
    process.exitCode = 1;
  }
}
const same = (got, want, note) => assert.equal(JSON.stringify(got), JSON.stringify(want), note);

function saveBox(single, filesInit) {
  return vm.runInNewContext(`var files=${JSON.stringify(filesInit)}, singleFile=${single}, singleLead='', broken=true, saved=null;
    var RECORDS=['profile.md','medications.md','timeline.md','symptoms.md','open-questions.md','professional-review.md','inbox.md'];
    ${names[0]}
    ${one[1]}
    function today(){ return ''; } function toast(){}
    var dir={getFileHandle:async function(){ return {createWritable:async function(){ if(broken) throw new Error('no');
      return {write:async function(t){ saved=t; }, close:async function(){}}; }}; }};
    ${save[0]}
    ;({run:async function(start, next){ var failed=false; try{ await write('symptoms.md', next, true); }catch(e){ failed=true; }
      var kept=files['symptoms.md']; var had=Object.prototype.hasOwnProperty.call(files,'symptoms.md');
      broken=false; await write('symptoms.md', next, true);
      return [failed, kept, had, saved, files['symptoms.md']]; }})`);
}

for (const single of [false, true]) {
  const mode = single ? "one file" : "seven files";
  const box = saveBox(single, { "symptoms.md": "old" });
  const got = await box.run("old", "new");
  check(`a save that fails can be tried again, ${mode}`, () => {
    assert.equal(got[0], true, "the first save should fail");
    assert.equal(got[1], "old", "a failed save must leave the previous value in memory");
    assert.equal(got[2], true, "the previous key should still be present");
    if (single) assert.ok(String(got[3]).includes("new"), "retry should write the new text to disk");
    else assert.equal(got[3], "new", "retry should write the new text to disk");
    assert.equal(got[4], "new", "after a successful retry the new value is in memory");
  });

  const fresh = saveBox(single, {});
  const added = await fresh.run(undefined, "new");
  check(`a failed save of a new item can be tried again, ${mode}`, () => {
    assert.equal(added[0], true, "the first save should fail");
    assert.equal(added[2], false, "a failed save of a new item must not leave the key in memory");
    if (single) assert.ok(String(added[3]).includes("new"), "retry should write the new text to disk");
    else assert.equal(added[3], "new", "retry should write the new text to disk");
    assert.equal(added[4], "new", "after a successful retry the new value is in memory");
  });
}

// my-record.md, read and written back. Every record here is invented.
const r = vm.runInNewContext(`var RECORDS=['profile.md','medications.md','timeline.md','symptoms.md','open-questions.md','professional-review.md','inbox.md'];
${names[0]}\n${one[1]}\n;({parseSingle, buildSingle})`);
const round = (text) => { const o = r.parseSingle(text); return r.buildSingle(o.files, o.lead, "03.12.2026"); };
const ordinary = "# הרשומה שלי\nעודכן לאחרונה: 03.12.2026 · קובץ\n\n## הפרופיל שלי\n- כינוי: נועה\n\n## תרופות\nאלרגיות: פניצילין\n\n## ציר הזמן\n- 01.12.2026 · ביקור\n";
check("an ordinary my-record.md is written back as it was", () => assert.equal(round(ordinary), ordinary));
check("saving my-record.md loses nothing", () => {
  const text = ordinary.replace("## הפרופיל", "**חשוב:** איש קשר לחירום, דנה\n\n## ביטוח\nלהתקשר לקופה\n\n## הפרופיל") + "\n## תרופות\n- אומפרזול 20 מ״ג\n";
  const saved = round(text);
  for (const line of ["**חשוב:** איש קשר לחירום, דנה", "## ביטוח", "להתקשר לקופה", "אלרגיות: פניצילין", "אומפרזול 20 מ״ג", "01.12.2026 · ביקור"]) assert.ok(saved.includes(line), line);
  assert.equal(round(saved), saved);
  assert.equal(round(text.replace(/\n/g, "\r\n")), saved, "a file saved on Windows");
});

// The allergy line. Every record here is invented.
const allergy = html.match(/\/\* ALLERGY-START \*\/([\s\S]*?)\/\* ALLERGY-END \*\//);
assert.ok(allergy, "ALLERGY-START and ALLERGY-END are missing from package/dashboard.html");
const d = vm.runInNewContext(`${allergy[1]}\n;({allergyLine, allergyState, allergyUpdate})`);
const template = html.match(/'medications\.md':'(# [^']*)'/)[1].replace(/\\n/g, "\n");
const HEAD = "# תרופות\n**אלרגיות למעלה, תמיד.** מה שנלקח היום, מה שהופסק ולמה. כלום לא נמחק.\n";
const TAIL = "\nעודכן לאחרונה: 02.08.2026 · מהשיחה\n\n- אומפרזול 20 מ״ג, פעם ביום\n";

const states = {
  "listed": [
    "אלרגיות: פניצילין", "**אלרגיות:** פניצילין", "**אלרגיות**: פניצילין", "**אלרגיות: פניצילין**", "- אלרגיות: פניצילין",
    "* **אלרגיות:** פניצילין", "• אלרגיות: פניצילין", "> אלרגיות: פניצילין", "1. אלרגיות: פניצילין", "\u200fאלרגיות: פניצילין",
    "\u202bאלרגיות:\u202c פניצילין\r", "אלרגיות : פניצילין", "אַלֶּרְגִּיּוֹת: פניצילין", "אלרגיות： פניצילין", "אלרגיה: פניצילין", "אלרגיות לתרופות: פניצילין",
    "**אלרגיות ידועות:** פניצילין", "אלרגיות למזון: בוטנים", "אלרגיות: פניצילין, אגוזים ולטקס",
    // A medicine whose name holds the letters of "none", and a listed allergy with "not recorded" or "none" beside it.
    "אלרגיות: קודאין", "אלרגיות: לידוקאין", "אלרגיות: פניצילין (התגובה לא תועדה)", "אלרגיות: פניצילין, אין אלרגיות למזון",
    "אלרגיות: אין ידועות, חוץ מפניצילין", "אלרגיות: אין ידועות (חוץ מפניצילין)", "אלרגיות: לא תועד (אולי פניצילין)", "אלרגיות: לא תועד, כנראה פניצילין",
    "אלרגיות: לא ידוע בדיוק, הייתה פריחה מפניצילין",
    "אלרגיות: לא תועד\nאלרגיות: פניצילין", "אלרגיות: אין ידועות\n- אלרגיות: פניצילין", "אלרגיות: פניצילין\nאלרגיות (קודם): אין ידועות",
  ],
  "none-known": [
    "אלרגיות: אין ידועות (נמסר 03.12.2026)", "אלרגיות: אין ידועות (נמסר בשיחה, 02.08.2026)", "**אלרגיות:** אין ידועות", "אלרגיות: אין",
    "אלרגיות: אין אלרגיות ידועות.", "אלרגיות: לא ידוע", "אלרגיות: לא ידוע על אלרגיות", "אלרגיות: ללא", "אלרגיות: אין אלרגיות ידועות לתרופות",
    "אלרגיות: לא תועד\nאלרגיות: אין ידועות", "אלרגיות: אין ידועות\nאלרגיות (קודם): פניצילין",
  ],
  "not-recorded": [
    "אלרגיות: לא תועד", "**אלרגיות:** לא תועד", "- אלרגיות: לא תועדו עדיין", "אלרגיות:", "אלרגיות: ?", "אלרגיות: טרם נשאלו", "אלרגיות: לא נשאל", "",
  ],
  "check": [
    "## אלרגיות\n- פניצילין", "**אלרגיות:**\n- פניצילין\n- אגוזים", "אלרגיות:\n\nפניצילין", "אלרגיה לפניצילין", "אלרגיה לפניצילין: פריחה",
    "אלרגיות - פניצילין", "אלרגיות: לא תועד\n- אוגמנטין, הופסק אחרי תגובה אלרגית", "אלרגיות: לא תועד\nאלרגיות (קודם): פניצילין",
    "אלרגית לפניצילין", "רגישות לתרופות: פניצילין", "Allergies: penicillin",
  ],
};
for (const [want, rows] of Object.entries(states)) {
  for (const row of rows) check(`allergy line, ${want}: ${row}`, () => assert.equal(d.allergyState(HEAD + row + TAIL).state, want));
}
check("a fresh medications file is not recorded", () => assert.equal(d.allergyState(template).state, "not-recorded"));
check("the words of the record are shown, all of them", () => {
  assert.equal(d.allergyState("**אלרגיות:** פניצילין\n- אלרגיות למזון: בוטנים\nאלרגיות: פניצילין").text, "אלרגיות: פניצילין · אלרגיות למזון: בוטנים");
  assert.equal(d.allergyState("אלרגיות: אין ידועות (נמסר 03.12.2026)").text, "אלרגיות: אין ידועות (נמסר 03.12.2026)");
});
check("an allergy written in another record is not called not recorded", () => {
  const at = (text) => { const s = d.allergyState(template, [{ file: "profile.md", text }]); return `${s.state} ${s.file || ""}`.trim(); };
  for (const text of ["אלרגיות: פניצילין", "- **אלרגיות:** אין ידועות", "## תרופות ואלרגיות\n- פניצילין", "אלרגיות:\n- פניצילין"]) assert.equal(at(text), "check profile.md", text);
  for (const text of ["", undefined, "אלרגיות: לא תועד", "12.03.2026 · encounter · ביקור אצל אלרגולוג"]) assert.equal(at(text), "not-recorded", String(text));
});

const update = (before, entry) => { const u = d.allergyUpdate(before.split("\n"), entry); return u && u.lines ? u.lines.join("\n") : u; };
check("an update changes the line and keeps what was there", () => {
  assert.equal(update("אלרגיות: לא תועד", "אלרגיות: פניצילין"), "אלרגיות: פניצילין");
  for (const old of ["אלרגיות: פניצילין", "**אלרגיות:** פניצילין", "- אלרגיות: פניצילין", "\u200fאלרגיות: פניצילין"]) {
    assert.equal(update(old, "**אלרגיות:** פניצילין, אגוזים"), "אלרגיות: פניצילין, אגוזים\nאלרגיות (קודם): פניצילין", old);
  }
  assert.equal(update("אלרגיות: פניצילין (התגובה לא תועדה)", "אלרגיות: פניצילין, פריחה"), "אלרגיות: פניצילין, פריחה\nאלרגיות (קודם): פניצילין (התגובה לא תועדה)");
  assert.equal(update("**אלרגיות:**\n- פניצילין", "אלרגיות: פניצילין"), "אלרגיות: פניצילין\n- פניצילין");
});
check("an update never covers another kind of allergy", () => {
  assert.equal(update("אלרגיות: פניצילין", "אלרגיות למזון: בוטנים"), null);
  assert.equal(update("אלרגיות לתרופות: פניצילין", "אלרגיות: אין ידועות"), null);
  assert.equal(update("אלרגיות: פניצילין\nאלרגיות למזון: בוטנים", "אלרגיות למזון: בוטנים, שומשום"),
    "אלרגיות: פניצילין\nאלרגיות למזון: בוטנים, שומשום\nאלרגיות למזון (קודם): בוטנים");
});
check("the same line twice changes nothing, and an old block says so", () => {
  same(update("**אלרגיות:** פניצילין", "אלרגיות: פניצילין"), { same: true });
  same(update("אלרגיות: אין ידועות\nאלרגיות (קודם): פניצילין", "אלרגיות: פניצילין"), { kept: "אלרגיות: אין ידועות", why: "earlier" });
  same(update("**אלרגיות:** פניצילין", "אלרגיות: לא תועד"), { kept: "אלרגיות: פניצילין", why: "empty" });
});
check("a line that is not about allergies, or a file without one, is left to the ordinary path", () => {
  assert.equal(update("אלרגיות: פניצילין", "אומפרזול 20 מ״ג"), null);
  assert.equal(update("# תרופות", "אלרגיות: פניצילין"), null);
});

if (!process.exitCode) console.log(`dash_check.mjs: ok, ${count} checks`);
