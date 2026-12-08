"use strict";
// Unit 16: reading passages and their questions, composed from forms taught by the end of Unit 16 (conjunct verbs
// with का/की, याद, कहीं, repetition, या … या, न … न). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  glasses: {title: "Grandmother's glasses", hi: [
    "मेरी दादी बहुत बूढ़ी हैं ।",
    "उन्हें पुरानी बातें अच्छी तरह याद हैं, लेकिन कल की बातें याद नहीं रहतीं ।",
    "उन्हें अपने गाँव की बहुत याद आती है ।",
    "मेरी माँ दिन भर उनकी देखभाल करती हैं ।",
    "कल दादी ने अपना चश्मा कहीं रख दिया, और सबने घंटे भर उसकी तलाश की ।",
    "चश्मा न अलमारी में था, न मेज़ पर ।",
    "आख़िर पता चला कि चश्मा दादी के सिर पर ही था ।"]},
  trip: {title: "Agra or Lucknow?", hi: [
    "इस शनिवार को हम या तो आगरा जाएँगे या लखनऊ ।",
    "पिता जी आगरा जाना चाहते हैं, क्योंकि वहाँ उनके एक पुराने दोस्त रहते हैं ।",
    "माँ लखनऊ जाना चाहती हैं, क्योंकि वहाँ तरह तरह की मिठाइयाँ मिलती हैं ।",
    "मेरा छोटा भाई न आगरा जाना चाहता है, न लखनऊ ।",
    "वह घर पर रहकर कंप्यूटर पर खेलना चाहता है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Grandmother's glasses
  ask("rd:0", "glasses", "What can Grandmother remember?", "Things from long ago, but not what happened yesterday", [
    ["What happened yesterday, but not things from long ago", "It is the other way round: पुरानी बातें … याद हैं, and कल की बातें याद नहीं रहतीं."],
    ["Everything, old and new", "कल की बातें याद नहीं रहतीं — yesterday's things don't stay in her memory."],
    ["Nothing at all", "पुरानी बातें अच्छी तरह याद हैं — she remembers old things well."],
    ["Only a few old things, and only faintly", "अच्छी तरह means “well”: पुरानी बातें अच्छी तरह याद हैं."],
    ["Things from long ago, and tomorrow's plans", "कल की बातें here are yesterday's: याद नहीं रहतीं, they don't stay in her memory."]
  ], "X को Y याद है is “X remembers Y”, with Y as the subject. याद नहीं रहतीं is “don't stay remembered”, feminine plural to agree with बातें.",
  ev("glasses", [1], "She[0] remembers[5+6] old[1] things[2] well[3+4], but[7] yesterday's[8+9] things[10] {don't stay}[12+13] {in her memory}[11].")),

  ask("rd:1", "glasses", "Which of these is true of Grandmother?", "She misses her village a lot, and the narrator's mother looks after her all day", [
    ["She doesn't miss her village at all, and the narrator's mother looks after her all day", "There is no नहीं — अपने गाँव की बहुत याद आती है, “she misses her village a lot”."],
    ["She misses her village a lot, and she looks after the narrator's mother all day", "मेरी माँ … उनकी देखभाल करती हैं — the mother looks after Grandmother."],
    ["She misses her village a lot, and the narrator looks after her all day", "मेरी माँ … देखभाल करती हैं — it is the narrator's mother."],
    ["She misses her village a lot, and the narrator's mother looks after her only at night", "दिन भर means “all day”."],
    ["She misses the city a lot, and the narrator's mother looks after her all day", "अपने गाँव की याद is her village, गाँव."]
  ], "X को Y की याद आती है is “X misses Y”. की देखभाल करना is “to look after”, with the person cared for before की.",
  ev("glasses", [2, 3], "She[0] misses[5+6+7] her[1] village[2+3] {a lot}[4].", "My[0] mother[1] {looks after}[5+6+7] her[4] {all day}[2+3].")),

  ask("rd:2", "glasses", "What happened to Grandmother's glasses yesterday?", "She put them down somewhere, and everyone searched for an hour", [
    ["Someone stole them", "दादी ने अपना चश्मा कहीं रख दिया — she put them down herself."],
    ["She put them down somewhere, and nobody looked for them", "सबने … उसकी तलाश की — everyone looked for them."],
    ["She broke them", "रख दिया means “put down”."],
    ["She put them down somewhere, and everyone searched all day", "घंटे भर means “for an hour”."],
    ["The narrator's mother hid them", "दादी ने … रख दिया — Grandmother put them down."]
  ], "कहीं means “somewhere”. की तलाश करना is “to search for”: सबने … उसकी तलाश की, with की agreeing with तलाश.",
  ev("glasses", [4], "Yesterday[0] Grandmother[1+2] put[6+7] her[3] glasses[4] somewhere[5], and[8] everyone[9] searched for[12+13+14] them {for an hour}[10+11].")),

  ask("rd:3", "glasses", "Where were the glasses in the end?", "On Grandmother's own head", [
    ["In the cupboard", "न अलमारी में था — they were not in the cupboard."],
    ["On the table", "न मेज़ पर — they were not on the table."],
    ["In both the cupboard and on the table", "न … न means “neither … nor”."],
    ["On the narrator's mother's head", "दादी के सिर पर means on Grandmother's head."],
    ["Nobody ever found them", "आख़िर पता चला — in the end they found out where they were."]
  ], "न … न means “neither … nor”. ही after सिर पर stresses it: right there on her own head.",
  ev("glasses", [5, 6], "The glasses[0] were[4] neither[1] in[3] the cupboard[2] nor[5] on[7] the table[6].", "{In the end}[0] {it turned out}[1+2] that[3] the glasses[4] were[10] {right on}[8+9] Grandmother's[5+6] head[7].")),

  // ---- Agra or Lucknow?
  ask("rd:4", "trip", "Where will the family go this Saturday?", "Either to Agra or to Lucknow", [
    ["To Agra and then to Lucknow", "या तो … या means “either … or”, one or the other."],
    ["To Delhi", "The choice is between आगरा and लखनऊ."],
    ["Nowhere: they will stay at home", "हम … जाएँगे says the family will go somewhere."],
    ["To Agra, because everyone wants to", "या तो … या — it is one or the other, not yet settled."],
    ["To Lucknow next month", "इस शनिवार को means “this Saturday”."]
  ], "या तो … या is “either … or”. जाएँगे is the future.",
  ev("trip", [0], "{This Saturday}[0+1+2] we[3] {will go}[7] either[4+5] to Agra[6] or[8] to Lucknow[9].")),

  ask("rd:5", "trip", "Who wants to go where, and why?", "Father to Agra, to see an old friend, and Mother to Lucknow, for its sweets", [
    ["Father to Lucknow, for its sweets, and Mother to Agra, to see an old friend", "The people are swapped: पिता जी आगरा जाना चाहते हैं, माँ लखनऊ."],
    ["Father to Agra, for its sweets, and Mother to Lucknow, to see an old friend", "The reasons are swapped: Father's friend is in Agra, and the sweets are in Lucknow."],
    ["Both want to go to Agra", "माँ लखनऊ जाना चाहती हैं — Mother wants Lucknow."],
    ["Both want to go to Lucknow", "पिता जी आगरा जाना चाहते हैं — Father wants Agra."],
    ["Father to Agra, to see his brother, and Mother to Lucknow, for its sweets", "उनके एक पुराने दोस्त is “an old friend of his”."]
  ], "Each reason follows क्योंकि. तरह तरह की is “all kinds of”, repeated for variety, and मिलती हैं is “are to be had”.",
  ev("trip", [1, 2], "Father[0+1] wants[4+5] to go[3] to Agra[2], because[6] there[7] lives[12+13] an[9] old[10] friend[11] of his[8].", "Mother[0] wants[3+4] to go[2] to Lucknow[1], because[5] there[6] {all kinds of}[7+8+9] sweets[10] {are to be had}[11+12].")),

  ask("rd:6", "trip", "What does the little brother want?", "To go to neither city, and to stay at home playing on the computer", [
    ["To go to both cities", "न … न means “neither … nor”."],
    ["To go to Agra with Father", "न आगरा जाना चाहता है — he doesn't want Agra."],
    ["To go to Lucknow for the sweets", "न लखनऊ — he doesn't want Lucknow either."],
    ["To stay at home and study", "कंप्यूटर पर खेलना is “to play on the computer”."],
    ["To stay at the friend's house in Agra", "घर पर रहकर means “staying at home”."]
  ], "न … न is “neither … nor”. रहकर is the conjunctive participle, “staying”.",
  ev("trip", [3, 4], "My[0] little[1] brother[2] wants[6+7] to go[5] neither[3] to Agra[4] nor[8] to Lucknow[9].", "He[0] wants[7+8] to stay[3] at[2] home[1] and play[6] on[5] the computer[4]."))
];

module.exports = {passages, items, test: 3, forms: {"रहतीं": "rahtī̃", "रहकर": "rahkar"}, fake: {}, later: {}};
