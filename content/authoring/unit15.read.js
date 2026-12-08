"use strict";
// Unit 15: reading passages and their questions, composed from forms taught by the end of Unit 15 (participle +
// रहना, perfective + करना, से, जैसा, के बिना/के बजाय, ख़ुद, आपस में). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  watchman: {title: "The old watchman", hi: [
    "हमारी गली में एक बूढ़ा चौकीदार है ।",
    "वह हर रात गली में घूमा करता है ।",
    "पिछली रात अचानक बहुत बारिश होने लगी, लेकिन वह छाते के बिना घूमता रहा ।",
    "सुबह उसे बुख़ार था, लेकिन उसने डाक्टर के पास जाने से इनकार किया ।",
    "वह कहता है कि उस जैसे लोग कभी बीमार नहीं होते ।",
    "मेरी माँ उसके लिए गरम चाय और दवा ले गईं ।"]},
  friends: {title: "Old friends", hi: [
    "मोहन और प्रकाश बचपन से दोस्त हैं ।",
    "लेकिन आजकल वे आपस में बहुत लड़ते हैं ।",
    "मोहन ख़ुद को बहुत होशियार समझता है ।",
    "प्रकाश से बात करने के बजाय वह उसे गालियाँ देता है ।",
    "प्रकाश उस से नाराज़ नहीं होता, लेकिन उसे बहुत अफ़सोस होता है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- The old watchman
  ask("rd:0", "watchman", "What did the watchman do when it suddenly began to rain last night?", "He kept on walking his round, without an umbrella", [
    ["He went home at once", "घूमता रहा means “kept on walking about”."],
    ["He kept on walking, with an umbrella", "छाते के बिना means “without an umbrella”."],
    ["He stopped walking and waited", "घूमता रहा, with रहना, means he carried on."],
    ["He borrowed the narrator's umbrella", "He walked छाते के बिना, “without an umbrella”."],
    ["He went to the doctor", "घूमता रहा — he kept on walking about."]
  ], "घूमा करता है is the habitual “walks about regularly”. घूमता रहा is “kept walking”, and के बिना means “without”.",
  ev("watchman", [1, 2], "Every[1] night[2] he[0] {walks about}[5+6+7] the lane[3+4].", "{Last night}[0+1] suddenly[2] {it began to}[6] rain[4+5] hard[3], but[7] he[8] {kept on walking}[12+13] without[10+11] an umbrella[9].")),

  ask("rd:1", "watchman", "What happened in the morning?", "He had a fever, but he refused to go to the doctor", [
    ["He had a fever and went to the doctor", "इनकार किया means “refused”."],
    ["He was well, and went to the doctor anyway", "उसे बुख़ार था — he had a fever, and he refused the doctor."],
    ["He had a cold, but refused to go to the doctor", "बुख़ार means “fever”."],
    ["The doctor came to him", "डाक्टर के पास जाने से इनकार किया — he refused to see a doctor at all."],
    ["He had a fever, and the doctor refused to see him", "उसने … इनकार किया — it was the watchman who refused."]
  ], "X से इनकार करना is “to refuse X”, here the oblique infinitive जाने — डाक्टर के पास जाने से इनकार किया.",
  ev("watchman", [3], "{In the morning}[0] he[1] had[3] a fever[2], but[4] he[5] refused[10+11+12] to go[9] to[7+8] the doctor[6].")),

  ask("rd:2", "watchman", "Which of these is true?", "He thinks people like him never fall ill, and the narrator's mother took him tea and medicine", [
    ["He thinks people like him often fall ill, and the narrator's mother took him tea and medicine", "कभी with नहीं means “never”: कभी बीमार नहीं होते."],
    ["He thinks people like him never fall ill, and the narrator's mother took him to the doctor", "She took him गरम चाय और दवा, “hot tea and medicine”."],
    ["He thinks people like him never fall ill, and the narrator took him tea and medicine", "मेरी माँ … ले गईं — it was the narrator's mother."],
    ["He thinks people like him never fall ill, and the narrator's mother took him an umbrella", "She took him चाय और दवा, “tea and medicine”."],
    ["He thinks only people like him fall ill", "कभी बीमार नहीं होते means people like him “never fall ill”."]
  ], "उस जैसे लोग is “people like him”: जैसा works like a postposition after the oblique उस. ले गईं is “took”.",
  ev("watchman", [4, 5], "He[0] says[1+2] that[3] people[6] like[5] him[4] never[7+9] fall[10] ill[8].", "My[0] mother[1] took[8+9] him[2+3] hot[4] tea[5] and[6] medicine[7].")),

  // ---- Old friends
  ask("rd:3", "friends", "How long have Mohan and Prakash been friends, and how are things now?", "Since childhood, but these days they quarrel a lot", [
    ["Since last year, and these days they quarrel a lot", "बचपन से means “since childhood”."],
    ["Since childhood, and they never quarrel", "आपस में बहुत लड़ते हैं — they quarrel a lot between themselves."],
    ["They were friends as children, but aren't any more", "से with the present हैं means they still are: बचपन से दोस्त हैं."],
    ["Since childhood, and these days they get on very well", "लेकिन आजकल वे … बहुत लड़ते हैं — these days they quarrel a lot."],
    ["Since childhood, and they quarrel with other people", "आपस में means “among themselves”, with each other."]
  ], "से with a present-tense verb gives a situation still going on: बचपन से दोस्त हैं, “have been friends since childhood”. आपस में is “with each other”.",
  ev("friends", [0, 1], "Mohan[0] and[1] Prakash[2] {have been}[6] friends[5] since[4] childhood[3].", "But[0] {these days}[1] they[2] quarrel[6+7] a lot[5] {with each other}[3+4].")),

  ask("rd:4", "friends", "What is Mohan like?", "He thinks he is very clever, and he swears at Prakash instead of talking to him", [
    ["He thinks Prakash is very clever", "ख़ुद को means “himself”: मोहन ख़ुद को बहुत होशियार समझता है."],
    ["He thinks he is very clever, and he talks to Prakash instead of swearing at him", "It is the other way round: बात करने के बजाय … गालियाँ देता है, “instead of talking, swears”."],
    ["He thinks he is a fool, and he swears at Prakash", "होशियार means “clever”."],
    ["He thinks he is very clever, and Prakash swears at him", "वह उसे गालियाँ देता है — Mohan, वह, swears at Prakash, उसे."],
    ["He thinks he is very clever, and he never talks to anyone", "The passage says only that he swears at Prakash instead of talking to him."]
  ], "ख़ुद को … समझना is “to consider oneself”. X के बजाय is “instead of X”, here with the oblique infinitive करने.",
  ev("friends", [2, 3], "Mohan[0] thinks[5+6] himself[1+2] very[3] clever[4].", "Instead of[4+5] talking[2+3] to[1] Prakash[0] he[6] swears[8+9+10] at him[7].")),

  ask("rd:5", "friends", "How does Prakash take it?", "He doesn't get angry, but he feels very sorry", [
    ["He gets very angry", "नहीं makes it negative: उस से नाराज़ नहीं होता."],
    ["He doesn't care at all", "उसे बहुत अफ़सोस होता है — he feels very sorry."],
    ["He gets angry, and swears back", "प्रकाश उस से नाराज़ नहीं होता — he doesn't get angry."],
    ["He is glad", "अफ़सोस means “regret, sorrow”."],
    ["Mohan feels sorry, and Prakash gets angry", "Both halves are about प्रकाश — he doesn't get angry, and उसे बहुत अफ़सोस होता है."]
  ], "X से नाराज़ होना is “to get angry with X”. होता है describes what generally happens.",
  ev("friends", [4], "Prakash[0] {doesn't get}[4+5] angry[3] with[2] him[1], but[6] he[7] feels[10+11] very[8] sorry[9]."))
];

module.exports = {passages, items, test: 3, forms: {"घूमा": "ghūmā", "पिछली": "pichlī", "घूमता": "ghūmtā", "समझता": "samajhtā", "गालियाँ": "gāliyā̃"}, fake: {}, later: {}};
