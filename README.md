# Hindi Practice

A click-only practice app for learning Hindi, unit by unit. It is built to go alongside *Complete Hindi* (Teach Yourself) by Rupert Snell with Simon Weightman, and it follows that book's order. It doesn't replace the book: you read a unit there, then practise it here.

This is a personal, non-commercial study project. It is not affiliated with or endorsed by the authors, John Murray Learning or Teach Yourself.

## What's covered

All 18 units of the book, each with 77–90 hand-written items, two short reading passages, generated word lessons (Words, Listen, Match) and a 22-item unit test. Every unit passes the validator; units 10–18 have not yet been clicked through in a browser. Open questions about the Hindi are listed in [PROGRESS.md](PROGRESS.md).

## What makes it different

- **It only uses what you've been taught.** A ledger records every word form and grammar point, unit by unit. The authoring tool refuses any sentence that uses something the book hasn't reached yet, so a unit never surprises you with words from later in the book.
- **Every answer is explained.** Each item has a "Why" panel saying why the answer is right, and each wrong choice has its own note on why it doesn't fit. Wrong choices are meant to be plausible (other forms of the same word, words of the same kind), so you have to think about the mistake.
- **Original sentences.** The book supplies the syllabus: which words, which grammar, in which order. Every sentence and reading passage in the app was written for it; none is copied from the book's dialogues, passages or exercises.
- **Honest about the grammar.** Where the book's rule differs from everyday Hindi, items follow the book, keep the colloquial form out of the choices, and say "the book teaches X here" rather than calling the other form wrong.
- **Sounds in colour.** Each Hindi word can be shown glyph by glyph with one colour per sound, so you can see which part of a conjunct or vowel sign makes which sound. The colours are worked out from the font's own glyph shapes.
- **A pen that writes along with the voice.** While a sentence is read aloud, the Hindi on screen is redrawn stroke by stroke in time with the speech, one sound colour at a time.
- **Word pages and a glossary.** Tap a word to see its meanings, the forms you've been taught, rules that apply to it, sentences you've already met and related words. Grammar terms and special rules unlock the first time they come up after an answer.
- **Romanised hints** under every Hindi word, in the book's own scheme, which you can switch off.
- **Reason check (optional).** After you answer, you can pick which reasons explain the answer before the Why panel opens.
- **Spaced review, Mistakes and word review.** Items you miss come back after 1, 2, 4, 8, 16 and 32 days. The app tracks which words you know and serves unseen words first.
- **Three levels.** Easy, Standard and Hard change the number of choices, the extra tiles in sentence building, and the pairs in matching.
- **Rewards that never get in the way.** XP, a daily goal, badges and a streak (a diya, which ghee keeps lit through a missed day). Pearls earned from perfect scores buy looks for Motu the peachick, confetti and accent colours. There are no timers and no lives, and nothing hides the explanation.
- **Ask Claude.** When the page is hosted on claude.ai, a wrong answer offers "Ask Claude to explain more": a short explanation that only uses grammar from the units you have studied.
- **Works anywhere, offline.** One self-contained HTML page, an installable web app that runs offline, or an Android app with practice reminders. Progress stays on the device, with backup and restore to a file, and syncs between devices when the page is hosted on claude.ai.

## Building

Needs Node.js. You do not need the book to build the app.

```bash
node tools/build.js
```

This writes `dist/index.html` (open it in a browser), `dist/artifact.html` and `dist/web/` (the installable web app: upload the folder to any static HTTPS host).

```bash
node tools/validate.js
```

This checks every unit against the ledger and the content rules. The Android app is built with `node tools/apk.js`; its header lists the JDK and Android SDK it needs.

Authors of new units need their own copy of the book: see [CLAUDE.md](CLAUDE.md) for the rules and [content/SCHEMA.md](content/SCHEMA.md) for the format.

## Credits

- **Syllabus:** *Complete Hindi* (Teach Yourself), Rupert Snell with Simon Weightman, John Murray Learning, 2016. The order of topics, the vocabulary chosen for each unit, the grammar points, the spellings and the romanisation scheme follow that book. If you use this app, please buy the book; the app makes little sense without it. No text, audio or page images from the book are included in this repository.
- **Fonts:** Mukta and Tiro Devanagari Hindi (loaded from Google Fonts) and Noto Sans Devanagari (used for the sound colours, pen strokes and app icon, `tools/fonts/`), all under the SIL Open Font License.
- **Written with** Claude (Anthropic).

"Teach Yourself" is a trademark of its owner, used here only to identify the book.
