"use strict";
// Appendix D (unit 22): reading passages and their questions, composed from Units 1–5 and the appendix's body and
// health words. See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  raj: {title: "Raj is ill", hi: [
    "मेरा बेटा राज बीमार है ।",
    "उसे बुख़ार है और उसके सिर में दर्द है ।",
    "उसे खाँसी भी है, लेकिन ज़ुकाम नहीं है ।",
    "आज हम अस्पताल में हैं ।",
    "डाक्टर साहब बहुत अच्छे हैं ।",
    "राज की दवा सुबह और शाम को है, और कल उसकी छुट्टी है ।"]},
  parents: {title: "My parents' health", hi: [
    "मेरे पिता जी की उम्र सत्तर साल है ।",
    "वे बहुत तंदुरुस्त हैं ।",
    "उनके दाँत अच्छे हैं और उनकी आँखें भी ठीक हैं ।",
    "लेकिन उनके घुटनों में दर्द है ।",
    "मेरी माँ की उम्र पैंसठ साल है ।",
    "वे पिता जी से छोटी हैं, लेकिन उनकी सेहत अच्छी नहीं है ।",
    "वे बहुत कमज़ोर हैं ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Raj is ill
  ask("rd:0", "raj", "What is wrong with Raj?", "A fever, a headache and a cough", [
    ["A fever, a headache and a cold", "लेकिन ज़ुकाम नहीं है — he has no cold."],
    ["A cold and a cough, but no fever", "उसे बुख़ार है — he has a fever."],
    ["A stomach ache and a fever", "The pain is in his head, सिर में."],
    ["Only a cough", "उसे बुख़ार है — he has a fever too."],
    ["A fever and a sore throat", "The pain is in his head, सिर में, and he has a cough."]
  ], "उसे बुख़ार है, उसके सिर में दर्द है and उसे खाँसी भी है. He has no cold, ज़ुकाम नहीं है.",
  ev("raj", [1, 2], "He has[0+2] a fever[1] and[3] his[4] head[5] hurts[6+7+8].", "He has[0+3] a cough[1] too[2], but[4] he has no[6+7] cold[5].")),

  ask("rd:1", "raj", "Where are Raj and the narrator today?", "At the hospital", [
    ["At home", "आज हम अस्पताल में हैं — they are at the hospital."],
    ["At school", "आज हम अस्पताल में हैं — they are at the hospital."],
    ["At the doctor's house", "अस्पताल is the hospital."]
  ], "आज हम अस्पताल में हैं.",
  Object.assign(ev("raj", [3], "Today[0] we[1] are[4] at[3] the hospital[2]."), {few: true})),

  ask("rd:2", "raj", "When is Raj's medicine, and what about tomorrow?", "Morning and evening, and tomorrow he has the day off", [
    ["Only in the morning, and tomorrow he has the day off", "सुबह और शाम को — morning and evening."],
    ["Morning and evening, and tomorrow he goes to the hospital again", "कल उसकी छुट्टी है — tomorrow is a day off."],
    ["Only in the evening, and tomorrow he has the day off", "सुबह और शाम को — morning and evening."],
    ["Three times a day, and tomorrow he has the day off", "सुबह और शाम को is twice, morning and evening."],
    ["Morning and evening, and tomorrow the doctor comes", "कल उसकी छुट्टी है — tomorrow is a day off."]
  ], "राज की दवा सुबह और शाम को है, and कल उसकी छुट्टी है, tomorrow he has a day off.",
  ev("raj", [5], "Raj's[0+1] medicine[2] is[7] in the morning[3] and[4] in the evening[5+6], and[8] tomorrow[9] he has[10+12] a day off[11].")),

  // ---- My parents' health
  ask("rd:3", "parents", "What is wrong with the father?", "His knees hurt", [
    ["His teeth hurt", "उनके दाँत अच्छे हैं — his teeth are good."],
    ["His eyes are bad", "उनकी आँखें भी ठीक हैं — his eyes are fine."],
    ["His neck hurts", "लेकिन उनके घुटनों में दर्द है — the pain is in his knees."],
    ["His back hurts", "The pain is in his knees, घुटनों में."],
    ["Nothing at all", "लेकिन उनके घुटनों में दर्द है — his knees hurt."]
  ], "लेकिन उनके घुटनों में दर्द है — his knees hurt.",
  ev("parents", [2, 3], "His[0] teeth[1] are[3] good[2] and[4] his[5] eyes[6] are[9] fine[8] too[7].", "But[0] his[1] knees[2] hurt[3+4+5].")),

  ask("rd:4", "parents", "How old are the parents?", "The father is seventy and the mother sixty-five", [
    ["The father is sixty-five and the mother seventy", "पिता जी की उम्र सत्तर साल है — the father is seventy."],
    ["Both are seventy", "माँ की उम्र पैंसठ साल है — the mother is sixty-five."],
    ["The father is seventy and the mother seventy-five", "पैंसठ is sixty-five."],
    ["The father is seventy-five and the mother sixty-five", "सत्तर is seventy."],
    ["The father is seventy and the mother fifty-five", "पैंसठ is sixty-five."]
  ], "सत्तर is 70 and पैंसठ is 65.",
  ev("parents", [0, 4], "My[0] father[1+2] is[7] seventy[5] years[6] old[3+4].", "My[0] mother[1] is[6] sixty-five[4] years[5] old[2+3].")),

  ask("rd:5", "parents", "Which of the parents is in better health?", "The father, though he is the older", [
    ["The mother, because she is the younger", "उनकी सेहत अच्छी नहीं है — her health is not good."],
    ["The mother, though she is the older", "वे पिता जी से छोटी हैं — she is younger than the father, and her health is not good."],
    ["The father, because he is the younger", "पिता जी से छोटी — the mother is the younger one."],
    ["Both are in good health", "उनकी सेहत अच्छी नहीं है — the mother's health is not good."],
    ["Neither is in good health", "वे बहुत तंदुरुस्त हैं — the father is very healthy."]
  ], "The father is very healthy, तंदुरुस्त. The mother is younger, पिता जी से छोटी, but her health is not good and she is very weak.",
  ev("parents", [1, 5], "He[0] is[3] very[1] healthy[2].", "She[0] is[5] younger[4] than[3] father[1+2], but[6] her[7] health[8] is[11] not[10] good[9]."))
];

module.exports = {passages, items};
