חלק 9 מתוך 25
הקבצים בחלק הזה: package/prompts/setup-from-repo.md (2/2), package/prompts/setup-launcher.md

===== FILE package/prompts/setup-from-repo.md (2/2) =====
נצפה בחשבון אחד, ולכן בודקים את המסך: ב־Claude, ב־23.11.2026, הורדת קובץ הייתה בתפריט מוסתר, והסרה מ־Context הייתה בלחיצה ימנית. מחיקת פרויקט ב־Claude: החץ ליד שם הפרויקט בכותרת, ואז Delete. ב־ChatGPT: Delete project בתוך Project settings, ואז Delete permanently. קבצים ב־Space לא נמחקים.
```

## English

```
Do not send anything and do not open an address before I say yes. The yes is for reading the public package.

How to go: one step and one question per message, one topic, then wait. Do not repeat the opening question. Plain, calm, short. Assume I may be tired. Address me as אתם only. A Hebrew gloss beside every English label. Whenever you mention a setting or a button, add: "If your screen looks different, your screen decides." Write on-screen names exactly as they appear here. Show each address in full, not as a titled link. Do not claim a product or a button is there when it is not on the screen.

Step 1, now, without opening an address. Tell me in three lines. Advolog is a toolkit of files and instructions for the chat you already work in. My chats stay in the AI account I already have. It organizes information and prepares questions for my doctor, with no diagnosis, no treatment advice, and no emergency service. Then ask whether to read the public package. Stop and wait for my yes.

Step 2, only after yes. Say once: version {{ADVOLOG_RELEASE_REF}}. Read this file:
https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/instructions.md
It starts with # Advolog constitution and ends with section 11. Once you have read it, it binds you in this chat. If you cannot open the web, or the file does not open, or only part of it arrives, say so in one line and go on to step 3. Do not invent what it says. Do not say setup is done.
After it, open the index and read every part in order, from the first to the last.
https://advolog.h2eapps.com/package-files.md
The parts are listed there first, and they are in the same folder. Replace only the file name in the address. Every part ends with an END line. The last part says there is no part after it. If a part does not open, say so plainly. Do not download a zip and do not connect a repository.
If you are an agent with a folder, or you are Dot, Grok Bot, Claude Code, or Codex: download package/ from https://github.com/heelago/Advolog/tree/{{ADVOLOG_RELEASE_REF}}/package into a new folder used only for this. First check that it does not exist or is empty. If it has files, never reuse it: pick a new unique name. Never extract into an existing project folder or the current folder. If it is a folder on my computer, write the exact absolute path. If it is not, give me a downloadable copy, and do not describe the system. Read package/setup/agents.md and follow it in place of {{#express-lane}}steps 4 and 5{{/express-lane}}{{^express-lane}}step 4{{/express-lane}}. That is how you guide me to the best available setup. In a folder on a computer: then close and reopen package/ so the instructions load.

{{#privacy-menu}}
Step 3, one privacy question, before any health details. First say: how much to share is my choice, and I can get help with little or no sensitive information. Ask how much I want to share here. I can answer with a number or in my own words, and I can change it at any time:
(1) Almost nothing: general questions and visit prep.
(2) Symptoms and notes, without my full name or ID number.
(3) Test results or medical letters as well.
If I answer (1): there is nothing to set now. Say that I can still prepare questions for my doctor: which tests to ask about, and what to ask them to explain in the results. If I decide to share more later, come back to the settings then.
If I answer (2) or (3): offer one step that I may skip: turning off training on my chats. In Claude, checked 26.11.2026, and the name on the screen may differ slightly: Settings, Privacy, Help Improve our AI models. In ChatGPT, checked 26.11.2026, on by default on a personal account: Settings, Data controls, Improve the model for everyone. Say that memory is set in step {{#express-lane}}5{{/express-lane}}{{^express-lane}}4{{/express-lane}}.
If I answer (3), add: before any upload, crop or cover the ID number. Do not ask me for results, and do not suggest that I must share them to get help. Never ask for an ID number. If one arrives, do not repeat it.
{{/privacy-menu}}
{{^privacy-menu}}
Step 3, before any health details. Say: how much to share is my choice, and I can get help with little or no sensitive information. Offer one step that I may skip: turning off training on my chats. In Claude, checked 26.11.2026, and the name on the screen may differ slightly: Settings, Privacy, Help Improve our AI models. In ChatGPT, checked 26.11.2026, on by default on a personal account: Settings, Data controls, Improve the model for everyone. Say that memory is set in step {{#express-lane}}5{{/express-lane}}{{^express-lane}}4{{/express-lane}}. If I say skip, move on and do not ask again.
Add: before any upload, crop or cover the ID number. Do not ask me for results, and do not suggest that I must share them to get help. Never ask for an ID number. If one arrives, do not repeat it.
{{/privacy-menu}}

{{#express-lane}}
Step 4, one question: what fits me right now.
- Start right here, in this chat: when a visit is soon, or when there is no energy for setup.
- A full setup in a project, for ongoing use. You walk me through it step by step.
If I am already inside a project in ChatGPT or in Claude, stay there, and do the steps of 5b in that project. Do not suggest moving to Claude or to another tool only because Claude is Advolog's primary surface. If no project can be created here, continue in this chat.

Step 5a, right here in this chat. Also read:
https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/advolog-modules.md
If it cannot be read, say so in one line and continue with the instructions alone. If the instructions from step 2 were not read in full either: show the full address of web/instructions.md, and ask me to open it in the browser, select all, copy, and paste it here. Check that what I pasted starts with # Advolog constitution and reaches section 11. If not, say what is missing. Do not work from a summary or from memory.
From here, work by the instructions and ride what I already wrote. If a visit is soon: a one-page prep sheet first.
{{#privacy-menu}}If I answered (2) or (3), say{{/privacy-menu}}{{^privacy-menu}}Say{{/privacy-menu}} once where memory is. In ChatGPT, account memory can keep details from this chat: Settings (הגדרות), Personalization (התאמה אישית), Memory (זיכרון). In Claude, health topics are not saved to memory by default. Leave off Include sensitive topics in memory (לכלול נושאים רגישים בזיכרון).
At a natural pause, once: offer to save what was collected as one file named my-record.md, and say that in a long chat the instructions wear thin, so a project is worth moving to when there is energy, and that you can walk me through the move. If I decline, do not ask again.

{{/express-lane}}
{{#express-lane}}Step 5b, a project.{{/express-lane}}{{^express-lane}}Step 4, a project.{{/express-lane}} One step per message. Wait until I write that I am done before the next step.
{{^express-lane}}
If I am already inside a project in ChatGPT or in Claude, stay there, and do these steps in that project. Do not suggest moving to Claude or to another tool only because Claude is Advolog's primary surface. If no project can be created here, say so in one line, and do not say setup is done.
{{/express-lane}}
a. A new project, not shared with anyone.
In Claude, checked 3.12.2026: on the new-project form, Project coordinator is off by default. Leave it off. The screen can show a card, Let Claude coordinate this project. Leave that card unclicked. On opens a Claude Code style project. Off gives a normal project. A side thread starts on its own only if the switch is on.
In ChatGPT, checked 3.12.2026: the + next to Projects in the sidebar (it may also show Add new project), which opens Create project. The fields are Project name and Default memory.
b. The instructions. Do not retype or summarize the file. Show the full address of web/instructions.md, the one in step 2. Ask me to open it in the browser, select all, copy, and paste into the project's instructions field. Ask me to confirm that the field starts with # Advolog constitution and reaches section 11.
In Claude, checked 3.12.2026, on the project page, in the right panel: Instructions, then Add, which opens Set project instructions, then Save instructions. The row then shows Edit. If the screen shows Add, then Edit, then the Project instructions field, that is the 26.11.2026 path. If it shows the 23.11.2026 path: the gear, Project settings, the Memory tab, the same field.
In ChatGPT, checked 3.12.2026: Project actions, on the project's row in the sidebar or next to Share, then Project settings. The dialog has Project name, Instructions, Memory with a Default button, and Space access. Edit Instructions, then Save.
c. One file. Show this full address:
https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/advolog-modules.md
Save it on the device and upload it to the project. If you can create files, give me a downloadable copy. Two files in all: web/instructions.md and web/advolog-modules.md. web/instructions.md is the same text as core.md, so there is no need to upload core.md. If I already have my-record.md, attach it too.
In Claude, checked 3.12.2026: the Add menu under Context, then Upload from device. Upload the file itself. Do not download a zip and do not connect a repository.
In ChatGPT, checked 3.12.2026: the Sources tab beside Chats, Add sources, the Upload tile. The drag zone may not work. ChatGPT cannot read a zip in Sources, so upload the file itself.
d. Memory{{#privacy-menu}}, if I answered (2) or (3){{/privacy-menu}}. In Claude: Use account memory was observed on, on one account, on 26.11.2026. That is an observation, not an official default. For a medical record, consider turning it off, so details do not come in from other chats. In ChatGPT, checked 26.11.2026: in Project settings, under Memory, choose Project-only memory. It may take a few hours.
e. Continue inside the project. In Claude: in the project's chat. In ChatGPT: the composer says New chat in, then the project name. Ask me to write hello there. Say setup is done only after I write that the instructions were saved and the file was uploaded.

Rules for the whole setup: do not edit Project instructions, and do not edit core.md, without a yes. A memory file you write, such as MEMORY.md, may say only that setup is done and the record lives in my-record.md. Do not copy a handoff note, consent, medical details, or identifiers into it. The record file is named exactly my-record.md. If the platform prefixes the name, rename it. Chat history is not the record: say «הרשומה לא מצורפת» only when a record was expected and is missing, not to open a first chat. A draft about me does not need my-record.md. Leave blanks for missing details. A draft about someone else waits for the attached file and readable consent. A handoff note is for a move to another place: a new project, another assistant, or a chat without the file.
Observed on one account, so check the screen: in Claude, on 23.11.2026, downloading a file was in a hidden menu, and removing a file from Context was a right-click. To delete a project in Claude: the chevron next to the project name in the header, then Delete. In ChatGPT: Delete project inside Project settings, then Delete permanently. Files saved in Space are not deleted.
```
===== END package/prompts/setup-from-repo.md (2/2) =====

===== FILE package/prompts/setup-launcher.md =====
# Start-button launcher (used only inside a ?q= link)

<!-- The Start buttons on the home page put one of these blocks into a new chat.
     Hebrew first, English second. {{ADVOLOG_RELEASE_REF}} is replaced at build time.
     It carries the one-yes rule and the no-send rule, then hands over to the full
     setup prompt at the pinned ref. No lesson lives only here: if the full prompt
     cannot be opened, it sends the person back to the copy button.
     Each block's URL-encoded length stays at most 4,500 characters. The cap moves
     only with a dated test result (test group Q in tests/setup-flow.md).
     The buttons are switched in tools/setup_flow.py (START_BUTTONS). -->

## עברית

```
אני רוצה להתחיל עם Advolog, חבילה חינמית ופתוחה לסנגור רפואי עצמי. צעד אחד ושאלה אחת בכל הודעה, בעברית פשוטה.
לפני שאענה כן: אל תפתחי שום כתובת. אמרי בשלוש שורות ש־Advolog היא קבצים שרצים כאן בשיחה, שהפרטיות היא כמו בשימוש רגיל בעוזרת הזו, שהיא לא מאבחנת, לא ממליצה על טיפול, לא שירות חירום ולא שולחת דבר, ושעוד לא צריך לשתף פרט אישי. שאלי כן אחד, רק לקריאת החבילה הציבורית.
אחרי כן: קראי את https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/setup-from-repo.md ופעלי לפי הבלוק העברי שבו, מצעד 2. אם הוא לא נפתח, אמרי את זה בשורה אחת ובקשי ממני להעתיק את ההנחיה המלאה מ־https://advolog.h2eapps.com/#get. אל תאלתרי הקמה. אל תשלחי דבר לאף אחד.
```

## English

```
I want to start with Advolog, a free, open package for medical self-advocacy. One step and one question per message, in plain language.
Before I say yes: do not open any address. Tell me in three short lines that Advolog is a set of files that runs here in this chat, that privacy is the same as using this assistant normally, that it does not diagnose, recommend treatment, handle emergencies, or send anything, and that I do not need to share anything personal yet. Ask for one yes, only to read the public package.
After my yes: read https://raw.githubusercontent.com/heelago/Advolog/{{ADVOLOG_RELEASE_REF}}/package/web/setup-from-repo.md and follow its English block from step 2. If it does not open, say so in one line and ask me to copy the full instruction from https://advolog.h2eapps.com/#get. Do not improvise a setup. Do not send anything to anyone.
```
===== END package/prompts/setup-launcher.md =====

===== END PART 09 =====
החלק הבא: advolog-part-10.md
