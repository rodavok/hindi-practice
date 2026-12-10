# Prompt for the next session

Paste the text below into a new Claude Code chat opened in this folder.

---

Continue the Hindi practice app. Read `CLAUDE.md` first, including "Lessons from Units 1–13". Then read `PROGRESS.md` and `content/SCHEMA.md`.

**Where things stand**
- All 18 units are done and committed on `master`, one commit per unit. The remote is https://github.com/rodavok/hindi-practice (public). Keep the PDF, page images and `dist/` out of it.
- `node tools/validate.js` passes with no warnings.
- Units 1–9 were click-tested in the browser. Units 10–18 were not item by item: when they were written the browser pane refused `dist/index.html` and `http://localhost`, so only the validator, an alignment dump and a manual read checked them. The pane now opens the build over a server from `.claude/launch.json` (`preview_start` with name `dist`, or `dist-2` if that port is taken; navigate to the port in `runtimeArgs`, even if the tool reports another), which later features were tested with.
- `dist/artifact.html` was last republished to https://claude.ai/artifact/ALQsr6PWsLSuLkKLYZhHeb on 2026-11-21 (version 13: Hindi word endings in explanations, cleanup pass). To update it again, publish to that URL and leave `capabilities` out. The Android app is `dist/hindi-practice.apk` from `tools/apk.js`.

**Open, not started (ask before doing):**
- Browser-test Units 10–18 on Normal and Hard, over that server.
- Review the "Sentences I'm unsure about" lists in `PROGRESS.md` for Units 14–18 with a Hindi speaker if possible.
- `tools/glyphs.js` has no visarga (ः) rule, so दुःख was left out of Unit 18. Adding it would let the word back in.
- Audio: propose one free, local, Hindi-capable TTS option, preferably Piper, before installing anything. Only `spd-say` is on the machine now. The build already embeds clips from `audio/unitNN/manifest.json`.
- The local "Explain more" server for `/api/explain`, which reads the API key from an env var and never puts it in the page.
- The Devanagari script and sound system (book pp. xxi–xxxiv): no alphabet, vowel-sign, consonant-chart or conjunct lessons exist yet. Details in `PROGRESS.md`, “Known issues and not yet done”.
- Appendixes 1–7 (book pp. 257–264): numbers to 100, money, calendar, kinship, body and health, letterwriting, verb-tense summary. Many of their words are not in the ledger. Details in `PROGRESS.md`.
