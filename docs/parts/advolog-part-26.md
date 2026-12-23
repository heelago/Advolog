חלק 26 מתוך 30. פותחים את החלק הזה כשמקימים פרויקט או בודקים מסך. החלק הזה ממשיך את חלק 25. קראו מחלק 18 עד החלק הזה כקובץ אחד.
Open this part when setting up a project or checking a screen. This part continues part 25. Read from part 18 through this part as one file.
הקבצים בחלק הזה: package/setup/platform-facts.md (1/2)

===== FILE package/setup/platform-facts.md (1/2) =====
# Platform facts

**Version:** 2.1.0 · first full check 11.11.2026 · single rows re-checked on the dates they carry.

**Owner:** the Advolog maintainers, contact@h2eapps.com. **Rhythm:** every row here is read again against the platform's own help page once a month, and before each release. **Next full check due:** 11.1.2027. A row older than three months counts as unverified until it is read again: the screen wins. `tools/check.py` prints a reminder once the due date has passed.

Advolog limits project Instructions to 7,000 characters, including Hebrew. OpenAI did not publish a project field limit in the sources checked. The separate chat composer converts pastes over 10,000 characters to attachments (G7). Paste the setup instruction as a single block.

**Models, 15.11.2026:** the recommended all-round default, where the plan offers it, is Opus 5.5 at medium effort (C9: default effort medium, do not turn thinking off). Fable is an optional step the assistant may offer once, never switch by itself, for a hard decision, conflicting information, or complex bureaucracy. Fable is on paid plans, not Free (C8). The facts file does not say whether Free includes Opus 5.5.

**Agents, 26.11.2026:** the name is Dot, singular, and Grok Bot. Claude Duet is available in Israel on Pro, Max, Ultra, and Team plans (C10, re-checked 11.12.2026). It has not been tested with Advolog yet, so it is not a supported path. This file has no separate product row for Dot. Microsoft Copilot is not a path. Copilot Health is temporarily unavailable as of October 2026: https://support.microsoft.com/en-us/microsoft-copilot/copilot-health

**Reflect, read 26.11.2026:** https://support.claude.com/en/articles/15672559-see-your-monthly-recap The monthly recap summarizes chat topics when memory is on. Stored reflections stay until "Delete stored reflections" on the Reflect page. Incognito chats and chats that use a health integration are left out. The page text received on 26.11.2026 does not use the word beta. It says a recap saved before November 24 does not include sessions until it is regenerated.

**ChatGPT Health memories, read 26.11.2026:** https://help.openai.com/en/articles/20001036-health-in-chatgpt When memory is on, conversations that use Health can create memories for later chats. The same page says: for someone else's information, use a separate account or a separate project with project-only memory and uploaded files. Health remains US only (G13).

**Claude projects, checked 23.11.2026, 26.11.2026 and 3.12.2026.** Controls vary by rollout. For a standard project, leave `Project coordinator` off. If enabled, it can start separate tasks. Use Instructions, Add, then Save instructions. On older screens look under Add, Edit, Project instructions, or open Project settings and check the Memory tab. Context can accept uploaded files or folders. Use the controls shown in the current interface.

Check `Use account memory` before adding health information. Consider turning it off so details from other chats stay out of the project. Auto memory is not a medical record. A memory file may say only that setup is done and that the record lives in `my-record.md`. Consent is read only from the attached `my-record.md`. Neither earlier messages nor a handoff note can supply missing consent.

Anthropic's pages (https://code.claude.com/docs/en/claude-projects and https://claude.com/resources/articles/projects-redesigned), read 23.11.2026, describe a public beta rolling out on Pro, Max, and Ultra, not on Team or Enterprise yet, and say existing classic projects keep working until the rollout reaches them. Availability may vary. These pages do not document sending directly from a dashboard into a project chat.

**ChatGPT projects, checked 3.12.2026.** Open Projects, create a project, then use Project actions and Project settings to edit Instructions. Add files from Sources, Add sources, Upload. Deleting a project does not remove files saved in Space. A draft about the person does not need `my-record.md`. Leave blanks for missing details. A draft about someone else waits for the attached file and readable consent.

**Project files and consent (checked 26.11.2026).** In Claude, a download may be in a menu. Removing a file from Context may require a right-click. A chat can still contain earlier messages after removal. When asked for a draft for a clinician, clinic or health fund while the record is unavailable, start with «הרשומה לא מצורפת.» and ask whether the request is about the person writing or someone they care for. Offer private logging if a draft is withheld. The assistant must leave project instructions unchanged. A draft is never permission to send.

**Project controls.** In Claude, check the menu next to the project name before deleting a project. In ChatGPT, open Project settings, select Delete project and review the confirmation before using Delete permanently. Check separately for files saved in Space. Removing a project does not remove those files.

Claude web uses project knowledge. For a skill upload, use the ZIP with a single skill folder. The twelve-skill ZIP is for a folder installation.

## Vendor documentation

The initial review took place on 11.11.2026. Later checks are dated separately. Relative dates in the tables refer to the review date for that entry. Product availability and labels can change.

Status key:
- **verified**: stated on an official page opened today.
- **corrected**: the brief or the repo said something different; the official page wins.
- **not stated**: the official pages are silent; only third parties give a number.
- **needs live test**: the available documentation does not establish what happens in a project.

## Claude (Anthropic)

| # | Fact | Status | Source | Date on source | Effect on Advolog |
|---|---|---|---|---|---|
| C1 | Skills are available on Free, Pro, Max, Ultra, Team and Enterprise, and require "Code execution and file creation" (called "Create and edit files" in the new settings layout) to be on | verified | https://support.claude.com/en/articles/12512180-use-skills-in-claude | Page "updated today" | Guide step 1 for Claude must tell the user to switch that setting on first. |
| C2 | Upload path: Customize > Skills > + > Create skill > Upload a skill > "Upload a ZIP file containing your skill folder" (singular). Listed upload errors include "Skill folder name doesn't match the skill name". Best practice on the page: "Create separate skills for different purposes" | verified | Same as C1 | Same | Use a ZIP with one skill folder. Support for several folders in one upload is unconfirmed. |
| C3 | Skills sync to Claude Code from version 2.1.273 | verified | Same as C1 | Same | Check the installed version before relying on skill sync. |
| C4 | Project knowledge RAG is on paid plans only (Pro, Max, Ultra, Team, Enterprise). It turns on automatically "when your project knowledge approaches the context window limit". No numeric threshold is published. When on, a visual indicator shows, and Claude uses a "project knowledge search" tool. On Free, project capacity is simply the context window | verified (threshold not stated) | https://support.claude.com/en/articles/11473015 | Opened today | The modules may be searched or loaded in full. Check the project knowledge indicator before relying on retrieval. |
| C5 | Claude Docs is on Free, Pro, Max, Ultra, Team and Enterprise, on by default (Enterprise turned on by default from 15 Oct 2026). Free plans cannot send share invitations | verified | https://support.claude.com/en/articles/16923645-get-started-with-claude-docs | Opened today | Decision 35 (Docs over Motion) stands. Note for guides: a Free user can share by link, not by invitation. |
| C6 | Claude Motion is a beta on Team and Enterprise only. Docs, Slides and Design are out of beta on every plan, Free included. Standalone claude.ai/design closes on 14 December | verified | https://claude.com/resources/articles/dashboards-and-motion | Opened today | Decision 35 stands: no Motion in the patient path. |
| C7 | Fable 5.2 and Mythos 5.2 announced 9 November 2026: up to 30% faster than 5.1, USD 8 / 40 per million input / output tokens | verified | https://www.anthropic.com/claude-fable-and-mythos-5-2 | 9 Nov 2026 | None for patients. |
| C8 | Fable plan access: Fable 5.2, 5.1 and 5 on all paid plans, not Free. Max, Ultra and premium seats: up to 50% of weekly limits. Pro and standard Team seats: usage credits. Claude Code minimum versions: Fable 5.2 needs 2.1.321, 5.1 needs 2.1.255, 5 needs 2.1.170 | verified | https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan | Opened today | Advolog does not require Fable. Check the plan and version requirements before using it. |
| C9 | Opus 5.5 released 22 Sep 2026: performs at about Fable 5.1 level for about 40% less; default effort medium; "no longer available with thinking mode switched off"; more resistant to prompt injection | verified | Opus 5.5 "what's new" page on platform.claude.com (resolves, 200) | 22 Sep 2026 | Guides must not tell Claude users to switch thinking off. |
| C10 | Claude Duet left research preview on 10.12.2026. It is available in Israel on Pro, Max, Ultra, and Team plans. On Team plans it turns on 17.12.2026, and an owner can turn it on sooner. It has not been tested with Advolog. | not yet tested | https://support.claude.com/en/articles/17631495-get-started-with-claude-duet and https://claude.com/changelog/claude-duet-out-of-research-preview | 10.12.2026; country list checked 11.12.2026 | Not a supported path until a live test. No start-page card yet. |
| C11 | Fable 5 prompting guide: "Skills developed for prior models are often too prescriptive for Claude Fable 5 and can degrade output quality"; Fable 5 runs safety classifiers on offensive cyber, biology and life sciences content | verified | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | Opened today | Supports the brief's "shorter, less prescriptive modules" item. The biology classifier is worth knowing: if a patient's medical text trips it, Fable may refuse. Mention only in the builder notes, not in patient copy. |
| C12 | Opus 5 prompting guide: "Claude Opus 5 verifies its own work without being told to. If your prompt contains explicit verification instructions ... remove them: instructions like these cause over-verification". Context window 1M tokens, default and maximum | verified | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | Opened today | Supports removing "check your work" lines from module text. |

## ChatGPT (OpenAI)

| # | Fact | Status | Source | Date on source | Effect on Advolog |
|---|---|---|---|---|---|
| G1 | Chat runs GPT-6 since 7 Oct 2026: GPT-6 Sol on Plus, Pro, Business and Enterprise; GPT-6 Luna on Free and Go (from 8 Oct). Reasoning options run from Instant through Extra High. The Pro option uses GPT-6 Astra | verified | https://help.openai.com/en/articles/6825453-chatgpt-release-notes (7 Oct entry) | 7 Oct 2026 | Repo guides that name "GPT-5.6 Luna" are out of date. Decision 9 (no model names in patient copy) protects against the next change. |
| G2 | GPT-6.1 Sol (29 Sep 2026) and GPT-6.1 Terra (26 Oct 2026) run in ChatGPT Work and Codex only, on Plus, Pro, Business, Enterprise and Edu. Not in Chat | verified | Release notes, 29 Sep and 26 Oct entries; https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex | 29 Sep, 26 Oct 2026 | No change to the plan. |
| G3 | Naming trap: on 22 Sep OpenAI added "GPT-6 Sol and GPT-6 Luna in Work and Codex. These models are separate from the models available in Chat" | verified | Release notes, 22 Sep entry | 22 Sep 2026 | Same names, different models. Another reason for decision 9. |
| G4 | Free and Go have a Think button on the web (since 14 Aug 2026). Plus and Pro no longer auto-switch from Instant to Thinking (14 Sep 2026) | verified | Release notes, 14 Aug and 14 Sep entries | Aug to Sep 2026 | **Small correction to the brief:** the old guides' "Think" option is not wrong for Free and Go on the web; it is the right word there. "Choose Instant" is still stale for paid plans, where the picker now shows reasoning levels. |
| G5 | Project Instructions field: **no character limit is stated** on any official page opened today (Projects help, release notes). Third parties (Elephas, a Reddit report of 26 Sep 2026) say 8,000 characters; a Japanese write-up of 4 Oct 2026 found no official figure | not stated, needs live test | Projects help on help.openai.com; third-party pages as named | Opened today | Advolog uses a 7,000-character cap, including Hebrew. The live field limit is unconfirmed. |
| G6 | Global custom instructions (not project Instructions): 5,000 characters on Plus, Pro, Business, Enterprise and Education since 15 Jul 2026 (up from 1,500). Free and Go remain at 1,500 | verified | Release notes, 15 Jul entry | 15 Jul 2026 | Do not confuse with G5. Not used by Advolog. |
| G7 | Pasting more than 10,000 characters into the chat composer turns the paste into an attachment, on all plans. The user can click "Show in text field" to turn it back | verified | Release notes, 22 Jun and 4 Aug entries | Jun to Aug 2026 | **Affects option C ("starter plus") in the guides:** any starter paste longer than 10,000 characters arrives as a file, not as message text. Keep any paste under 10,000 characters, or tell the user what they will see. |
| G8 | Project files: whether ChatGPT searches them or loads them in full is **not stated**. The upload help says only that "Files saved as GPT knowledge or project files are handled differently from direct chat attachments" | not stated, needs live test | File uploads FAQ on help.openai.com | Opened today | Keep essential rules in Instructions and the modules in files. Check that the relevant passage is available before relying on it. |
| G9 | Project file limits: Free 5 files per project, Go and Plus 25, Pro, Business, Enterprise and Edu 40. Up to 10 files at once. Free users: 3 uploads a day. Text files up to 2M tokens each | verified | File uploads FAQ and Projects help on help.openai.com | Opened today | The Free 5-file limit and 3 uploads a day matter: the Free path must use five files or fewer, uploaded on one day only if three or fewer. |
| G10 | A project's memory setting can now be changed after creation (Default or Project-only). Shared projects stay project-only. **"ChatGPT Work is not available in projects using project-only memory."** | verified | Release notes, 14 Aug entry | 14 Aug 2026 | New. If the guide recommends project-only memory (privacy), the user loses Work inside that project. Say so in one line; it is a fair trade for patients. |
| G11 | Custom GPTs retire on 11 Dec 2026 (FedRAMP and approved-deferral workspaces: 11 Feb 2027) and migrate to plugins | verified | https://help.openai.com/en/articles/20001519 and release notes, 11 Sep entry | Sep 2026 | Advolog must not offer a Custom GPT. Decision unchanged. |
===== END package/setup/platform-facts.md (1/2) =====

===== END PART 26 =====
החלק הבא: advolog-part-27.md
