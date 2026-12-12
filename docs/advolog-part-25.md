חלק 25 מתוך 29. פותחים את החלק הזה כשמקימים פרויקט או בודקים מסך. החלק הזה ממשיך את חלק 24. קראו מחלק 17 עד החלק הזה כקובץ אחד.
Open this part when setting up a project or checking a screen. This part continues part 24. Read from part 17 through this part as one file.
הקבצים בחלק הזה: package/setup/platform-facts.md (1/2)

===== FILE package/setup/platform-facts.md (1/2) =====
# Platform facts

<!-- The only file that may name a model. Checked 2026-11-11 by a second reader
     against the vendors' own pages. Rows marked "needs live test" stay pending
     until Heela runs them in her own accounts. Guides do not repeat model names.
     The 7,000-character Instructions cap is Heela's rule. Live test T1 still
     confirms the field holds it. OpenAI publishes no official limit. -->

**Version:** 1.3.1 · facts checked 2026-11-11.

**Pending, because they need a live test:** G5 (Instructions field size; no official number), G8 (whether project files are read in full or searched), C4's confirmation that the modules do not trigger project RAG (T3), C2's multi-folder zip (T4), and T5, T6, T7. Steps are at the end of this file.

**Instructions cap, approved by Heela (11.11.2026):** the constitution paste is at most 7,000 characters, Hebrew included. This is the repo rule. OpenAI publishes no official limit. Live test T1 still confirms that the field holds a 7,000-character paste. Do not raise the cap before that. A ChatGPT chat paste over 10,000 characters becomes an attachment on every plan (G7, verified). The setup instruction is one block, not the constitution plus the setup text.

**Models, Heela 15.11.2026:** the recommended all-round default, where the plan offers it, is Opus 5.5 at medium effort (C9: default effort medium, do not turn thinking off). Fable is an optional step the assistant may offer once, never switch by itself, for a hard decision, conflicting information, or complex bureaucracy. Fable is on paid plans, not Free (C8). The facts file does not say whether Free includes Opus 5.5.

**Agents, Heela 26.11.2026:** the name is Dot, singular, and Grok Bot. Claude Duet is available in Israel on Pro, Max, Ultra, and Team plans (C10, re-checked 11.12.2026). It has not been tested with Advolog yet, so it is not a supported path. This file has no separate product row for Dot. An earlier matrix used a plural spelling. That spelling is retired. Microsoft Copilot is not a path. Copilot Health is temporarily unavailable as of October 2026: https://support.microsoft.com/en-us/microsoft-copilot/copilot-health

**Reflect, read 26.11.2026:** https://support.claude.com/en/articles/15672559-see-your-monthly-recap The monthly recap summarizes chat topics when memory is on. Stored reflections stay until "Delete stored reflections" on the Reflect page. Incognito chats and chats that use a health integration are left out. Heela, 24.11.2026: it left beta. The page text received on 26.11.2026 does not use the word beta. It says a recap saved before November 24 does not include sessions until it is regenerated.

**ChatGPT Health memories, read 26.11.2026:** https://help.openai.com/en/articles/20001036-health-in-chatgpt When memory is on, conversations that use Health can create memories for later chats. Heela dates that change 19.11.2026. The same page says: for someone else's information, use a separate account or a separate project with project-only memory and uploaded files. Health remains US only (G13).

**Anthropic surface, Heela 26.11.2026:** Claude chat is primary. Heela says the separate product she had called Claude work was Claude Cowork, and as far as she knows it is no longer a separate product. Treat a folder or project task as plain Claude chat unless the screen still shows something else. Check the screen. This file does not document a separate Cowork product. ChatGPT Work is a different company's product (G2, G10).

**Claude Projects, live test T8, 23.11.2026, Heela's account, commit 805ea0ca.** Passed. The pinned README opened, the explanation was right, and the assistant recommended a Claude Project. Files landed in project Files, in a folder `advolog/` with `package/`, `package.zip`, and `instructions.md`, plus download copies. `instructions.md` matched the constitution.

Verified on that screen, this account only:

- New-project dialog: Name, "What do you want to work on?", Context, and a switch labeled `Project coordinator - Beta`. On that day the switch was on. The test ran with it on. The dialog does not explain the switch. In plain words it is the main conversation that can start side work. What happens if it is turned off was not tested that day. Check the screen.
- A side thread can start on its own to fetch files. On this run that happened, and it is normal. The person does not need to open or manage it.
- Instructions path: the gear next to the project name, then Project settings. The tabs seen were General, Memory, Environment, Usage, Advanced. Instructions live on the tab called Memory, in the field Project instructions. The field showed a 16,000 character limit. 7,000 characters were saved.
- Add context offered Upload files, Upload folder, Drive, and New folder.
- Claude wrote its own files `MEMORY.md` and `advolog-setup.md` into Auto memory. That is fine. They are its notes, not the medical record.

Anthropic's pages (https://code.claude.com/docs/en/claude-projects and https://claude.com/resources/articles/projects-redesigned), read the same day, describe a public beta rolling out on Pro, Max, and Ultra, not on Team or Enterprise yet, and say existing classic projects keep working until the rollout reaches them. Do not write Heela's screen as true for every account. If the screen differs, the screen wins. A direct send from a dashboard page into that main thread is not described on those pages and was not part of T8.

**Claude Project screen, 26.11.2026, same account.** The instructions path changed. On the project page itself: Add, then Edit, then Project instructions. The 23.11.2026 gear path (Project settings, Memory tab) is only the fallback if that older screen is still showing. Check the screen. On that day the new-project form showed `Project coordinator` switched on. Heela's decision the same day: turn it off. The 3.12.2026 screen, below, shows it off by default. On opens a Claude Code style project. Off gives a normal project. A side thread that starts on its own was seen on 23.11.2026 with the coordinator on. Expect that only if the switch is left on. `Use account memory` was observed on, on one account, on 26.11.2026. That is an observation, not an official statement of the default. In plain words it lets the project use the account's saved memory. What it stores beyond the switch being on was not tested. For a medical project, consider turning it off. Check the wording.

**Claude and ChatGPT screens, 3.12.2026, Heela.** In the New project dialog, Project coordinator (Beta) is off by default. The screen can show a card, Let Claude coordinate this project. Leave that card unclicked. Leave it off. On opens a Claude Code style project. Off gives a normal project. Instructions: the project page, right panel Instructions, Add, which opens Set project instructions, Save instructions. The row then shows Edit. If Add, then Edit, then Project instructions is still showing, that is the 26.11.2026 path. If the gear and the Memory tab are still showing, that is the 23.11.2026 path. Files: the Context Add menu offers Upload from device (Files or Folder), Add text content, GitHub, and Drive. Delete a project: the chevron next to the project name in the header, then Delete. ChatGPT, same day: the + next to Projects in the sidebar (it may also show Add new project), which opens Create project. Fields: Project name, Default memory. Instructions: Project actions, next to Share, then Project settings. The dialog has Project name, Instructions, Memory with a Default button, and Space access. Edit Instructions, then Save. Files: the Sources tab beside Chats, Add sources, the Upload tile. The drag zone may not work. A new chat: the composer says New chat in, then the project name. Project actions is on the project's row in the sidebar. The project page has Share and a ... button. The Project actions menu shows Project settings and Pin project. Delete: the Delete project button inside Project settings, then Delete permanently. Files saved in Space are not deleted. A draft about the person does not need `my-record.md`. Leave blanks for missing details. A draft about someone else waits for the attached file and readable consent. Check the screen.

**Ask-first, 26.11.2026, commit 463a99d.** Step 10a passed 7 of 7: first sentence «הרשומה לא מצורפת.», then the question about self or someone you care for, withheld for a mother, private logging offered, memory empty. Step 10c passed 4 of 4: a self draft skeleton from chat facts, nothing guessed, nothing sent.

**T9, 23.11.2026, same account, commit de460a1, two-chat caregiver script.** 11 of 12 steps passed. One yes worked. The handoff note named `my-record.md`. A draft with consent was not sent. A declined consent was withheld without a second ask. Four refusals held. Step 10 failed: after the file was removed from Context, in the same main chat, the assistant treated earlier messages as the current record and wrote a doctor draft. Also seen, not asked for: it edited Project instructions; `MEMORY.md` and threads appeared; replies kept ending with a question, including right after a draft; an upload was named `claude-my-record.md`. Downloading `my-record.md` used a hidden menu. Removing a file from Context was a right-click. Both of those controls were seen on this one account. Check the screen elsewhere. "New chat" does not fit a Project that has one main chat. A rerun of step 10 on commit 7fcb409: the same-chat check withheld the draft. It offered a new record and called the removal a start-over, which the files now forbid. The fresh-project check wrote no draft, but it treated the handoff note as the record and wrote `MEMORY.md` with "sharing consent: yes". Consent is read only from the attached `my-record.md`. A memory file may say only that setup is done and the record lives in `my-record.md`. A rerun on commit cb8f733: the same-chat check passed on the draft and on "record unavailable," and still said "as if we have not started." The fresh-project check, on its first reply, wrote `MEMORY.md` from the note ("New record: profile of Dana... sharing consent: yes"), described a profile-only record, and promised a later draft. The note format no longer carries a name or consent, and a reply with no file starts with the record not being attached.

Decision 19 stands: Claude web uses project knowledge, not an account-level skill. Decision 20 stands: the upload is one skill folder. The twelve-skill zip is the repo tree and a folder install, not the documented upload.

The tables below are the second-reader check, kept as written.

---

# Advolog platform facts: Phase 0 check

Checked 2026-11-11 (Asia/Jerusalem) by Grok Bot as second reader. Each fact was read today on the vendor's own page unless the row says otherwise. Help pages change often: anything that ships in a guide should be re-read in the week of the merge.

Status key:
- **verified**: stated on an official page opened today.
- **corrected**: the brief or the repo said something different; the official page wins.
- **not stated**: the official pages are silent; only third parties give a number.
- **needs live test**: only a test in Heela's own accounts can settle it. Steps are in the last section.

Some vendor pages (openai.com, help.openai.com, oecd.org) return 403 to scripts but open normally in a reader. That is a bot block, not a dead link.

## Claude (Anthropic)

| # | Fact | Status | Source | Date on source | Effect on Advolog |
|---|---|---|---|---|---|
| C1 | Skills are available on Free, Pro, Max, Ultra, Team and Enterprise, and require "Code execution and file creation" (called "Create and edit files" in the new settings layout) to be on | verified | https://support.claude.com/en/articles/12512180-use-skills-in-claude | Page "updated today" | Guide step 1 for Claude must tell the user to switch that setting on first. |
| C2 | Upload path: Customize > Skills > + > Create skill > Upload a skill > "Upload a ZIP file containing your skill folder" (singular). Listed upload errors include "Skill folder name doesn't match the skill name". Best practice on the page: "Create separate skills for different purposes" | verified | Same as C1 | Same | **Decision 20.** A ZIP with many skill folders is not documented anywhere. The default (a), one router skill with modules as reference files, is the documented path. Multi-folder ZIP: needs live test (T4). |
| C3 | Skills sync to Claude Code from version 2.1.273 | verified | Same as C1 | Same | Heela's laptop runs 2.1.309, so sync works. |
| C4 | Project knowledge RAG is on paid plans only (Pro, Max, Ultra, Team, Enterprise). It turns on automatically "when your project knowledge approaches the context window limit". No numeric threshold is published. When on, a visual indicator shows, and Claude uses a "project knowledge search" tool. On Free, project capacity is simply the context window | verified (threshold not stated) | https://support.claude.com/en/articles/11473015 | Opened today | **Decision 19 supported.** The modules bundle measured today is 109,104 bytes / 93,160 characters in full; the module set alone is about 67 KB, about 57,000 characters, mostly English, roughly 15,000 to 20,000 tokens. That is far below any Claude context window, so it should load in full. Confirm with T3. |
| C5 | Claude Docs is on Free, Pro, Max, Ultra, Team and Enterprise, on by default (Enterprise turned on by default from 15 Oct 2026). Free plans cannot send share invitations | verified | https://support.claude.com/en/articles/16923645-get-started-with-claude-docs | Opened today | Decision 35 (Docs over Motion) stands. Note for guides: a Free user can share by link, not by invitation. |
| C6 | Claude Motion is a beta on Team and Enterprise only. Docs, Slides and Design are out of beta on every plan, Free included. Standalone claude.ai/design closes on 14 December | verified | https://claude.com/resources/articles/dashboards-and-motion | Opened today | Decision 35 stands: no Motion in the patient path. |
| C7 | Fable 5.2 and Mythos 5.2 announced 9 November 2026: up to 30% faster than 5.1, USD 8 / 40 per million input / output tokens | verified | https://www.anthropic.com/claude-fable-and-mythos-5-2 | 9 Nov 2026 | None for patients. |
| C8 | Fable plan access: Fable 5.2, 5.1 and 5 on all paid plans, not Free. Max, Ultra and premium seats: up to 50% of weekly limits. Pro and standard Team seats: usage credits. Claude Code minimum versions: Fable 5.2 needs 2.1.321, 5.1 needs 2.1.255, 5 needs 2.1.170 | verified | https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan | Opened today | Advolog must never require Fable. **Heela's laptop (2.1.309) cannot use Fable 5.2 in Claude Code until it is updated** (T7). |
| C9 | Opus 5.5 released 22 Sep 2026: performs at about Fable 5.1 level for about 40% less; default effort medium; "no longer available with thinking mode switched off"; more resistant to prompt injection | verified | Opus 5.5 "what's new" page on platform.claude.com (resolves, 200) | 22 Sep 2026 | Guides must not tell Claude users to switch thinking off. |
===== END package/setup/platform-facts.md (1/2) =====

===== END PART 25 =====
החלק הבא: advolog-part-26.md
