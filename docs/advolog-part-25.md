חלק 25 מתוך 29. פותחים את החלק הזה כשמקימים פרויקט או בודקים מסך. החלק הזה ממשיך את חלק 24. קראו מחלק 17 עד החלק הזה כקובץ אחד.
Open this part when setting up a project or checking a screen. This part continues part 24. Read from part 17 through this part as one file.
הקבצים בחלק הזה: package/setup/platform-facts.md (1/2)

===== FILE package/setup/platform-facts.md (1/2) =====
# Platform facts

**Version:** 1.3.1 · facts checked 2026-11-11.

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
===== END package/setup/platform-facts.md (1/2) =====

===== END PART 25 =====
החלק הבא: advolog-part-26.md
