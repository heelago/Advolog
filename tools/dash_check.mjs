// Checks the dashboard save path. Node, no packages.
//
//     node tools/dash_check.mjs
//
// It runs the save functions from package/dashboard.html against a stand-in
// folder. It does not open a page, so clicking through the dashboard is a
// separate, human step.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("package/dashboard.html", root), "utf8");

const save = html.match(/async function flushSingle\(\)[\s\S]*?(?=\nasync function loadAll)/);
assert.ok(save, "the save functions are missing from package/dashboard.html");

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
  return vm.runInNewContext(`var files=${JSON.stringify(filesInit)}, singleFile=${single}, broken=true, saved=null;
    var RECORDS=['profile.md','medications.md','timeline.md','symptoms.md','open-questions.md','professional-review.md','inbox.md'];
    var FILE_TO_SECTION={'profile.md':'הפרופיל שלי','medications.md':'תרופות','timeline.md':'ציר הזמן','symptoms.md':'יומן תסמינים','open-questions.md':'שאלות פתוחות','professional-review.md':'ממצאים מאנשי מקצוע','inbox.md':'תיבת קליטה'};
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

if (!process.exitCode) console.log(`dash_check.mjs: ok, ${count} checks`);
