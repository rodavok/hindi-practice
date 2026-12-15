"use strict";
// Appendix A (unit 19): reading passages and their questions, composed from Units 1–5 and the appendix's numbers and
// prices. See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  kurta: {title: "Two kurtas", hi: [
    "सीता और राज बाज़ार में हैं ।",
    "एक दुकान में लाल और सफ़ेद कुरते हैं ।",
    "लाल कुरता साढ़े चार सौ रुपये का है ।",
    "सफ़ेद कुरता सिर्फ़ ढाई सौ रुपये का है ।",
    "सीता को लाल कुरता पसंद है, लेकिन वह बहुत महँगा है ।",
    "राज के थैले में सिर्फ़ तीन सौ रुपये हैं ।"]},
  village: {title: "Grandmother's village", hi: [
    "मेरी दादी जी एक छोटे गाँव में हैं ।",
    "उनकी उम्र बयासी साल है ।",
    "उनकी बहिन उन से चार साल बड़ी हैं ।",
    "पहले गाँव में पाँच सौ लोग थे ।",
    "अब वहाँ सिर्फ़ ढाई सौ लोग हैं ।",
    "बहुत-सारे लोग अब दिल्ली में हैं, क्योंकि वहाँ काम है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Two kurtas
  ask("rd:0", "kurta", "How much more does the red kurta cost than the white one?", "Rs 200", [
    ["Rs 250", "250, ढाई सौ, is the white kurta's own price. The red one is साढ़े चार सौ, 450."],
    ["Rs 150", "That would make the red one 400, but it is साढ़े चार सौ, 450."],
    ["Rs 100", "That would make the red one 350, but it is साढ़े चार सौ, 450."],
    ["Rs 225", "That would make the red one 475, but it is साढ़े चार सौ, 450."],
    ["Nothing: the white one costs more", "The white one is सिर्फ़ ढाई सौ, “only 250”."]
  ], "साढ़े चार सौ is 450 and ढाई सौ is 250, so the red kurta costs 200 more.",
  ev("kurta", [2, 3], "The red[0] kurta[1] costs[6+7] {four and a half hundred}[2+3+4] rupees[5].", "The white[0] kurta[1] costs[6+7] only[2] {two and a half hundred}[3+4] rupees[5].")),

  ask("rd:1", "kurta", "Who likes the red kurta, and what is wrong with it?", "Sita likes it, but it is very expensive", [
    ["Raj likes it, but it is very expensive", "सीता को लाल कुरता पसंद है — it is Sita who likes it."],
    ["Sita likes it, but it is too big", "महँगा is “expensive”, not “big”."],
    ["Sita likes it, but it is very cheap", "महँगा is “expensive”. “Cheap” would be सस्ता."],
    ["Sita likes it, but the shop has no red kurtas", "एक दुकान में लाल और सफ़ेद कुरते हैं — the shop has red ones and white ones."],
    ["Sita likes the white one, because the red one is expensive", "सीता को लाल कुरता पसंद है — she likes the red one."]
  ], "With पसंद the person who likes something takes को — सीता को लाल कुरता पसंद है. महँगा is “expensive”.",
  ev("kurta", [4], "Sita[0+1] likes[4+5] the red[2] kurta[3], but[6] it[7] is[10] very[8] expensive[9].")),

  ask("rd:2", "kurta", "Which kurta is there enough money in Raj's bag for?", "Only the white one", [
    ["Only the red one", "The red one is साढ़े चार सौ, 450, more than the तीन सौ, 300, in the bag."],
    ["Both of them", "Together they come to 700, and the bag has only तीन सौ, 300."],
    ["Neither of them", "The white one is ढाई सौ, 250, less than the तीन सौ, 300, in the bag."],
    ["The red one, with 150 left over", "The red one is साढ़े चार सौ, 450, more than the तीन सौ, 300, in the bag."],
    ["The white one, with 150 left over", "300 less 250 leaves 50, not 150."]
  ], "Raj has तीन सौ, 300. That is enough for the white kurta, ढाई सौ, 250, but not for the red one, साढ़े चार सौ, 450.",
  ev("kurta", [3, 5], "The white[0] kurta[1] costs[6+7] only[2] {two and a half hundred}[3+4] rupees[5].", "In[3] Raj's[0+1] bag[2] there are[8] only[4] {three hundred}[5+6] rupees[7].")),

  // ---- Grandmother's village
  ask("rd:3", "village", "How old is the grandmother's sister?", "86", [
    ["78", "बड़ी is “older”: she is four years older, not younger."],
    ["82", "बयासी, 82, is the grandmother's own age."],
    ["84", "चार is four, not two."],
    ["92", "चार is four, not ten."],
    ["85", "बयासी is 82, and 82 and four make 86."]
  ], "The grandmother is बयासी, 82, and her sister is चार साल बड़ी, “four years older”: 86. से marks the one compared with.",
  ev("village", [1, 2], "Her[0] age[1] is[4] eighty-two[2] years[3].", "Her[0] sister[1] is[7] four[4] years[5] older[6] than[3] her[2].")),

  ask("rd:4", "village", "How has the village changed?", "It has half as many people as before", [
    ["It has twice as many people as before", "पहले, “before”, there were पाँच सौ, 500. अब, “now”, there are ढाई सौ, 250."],
    ["It has fifty fewer people than before", "500 down to 250 is 250 fewer, not fifty."],
    ["It has a hundred and fifty people now", "अब … ढाई सौ लोग — there are 250 now."],
    ["It has five hundred people now", "पाँच सौ, 500, was the number before, पहले."],
    ["It has grown into a big town", "The grandmother's village is छोटे, “small”."]
  ], "पहले गाँव में पाँच सौ लोग थे — there were 500 before. Now there are only ढाई सौ, 250, half as many.",
  ev("village", [3, 4], "Before[0], there were[6] {five hundred}[3+4] people[5] in[2] the village[1].", "Now[0] there are[6] only[2] {two and a half hundred}[3+4] people[5] there[1].")),

  ask("rd:5", "village", "Why are many of the village's people in Delhi now?", "Because there is work there", [
    ["Because the grandmother is in Delhi", "The grandmother is in the village: एक छोटे गाँव में."],
    ["Because the village is very big", "The village is छोटे, “small”."],
    ["Because there are five hundred people in Delhi", "पाँच सौ, 500, is how many lived in the village before."]
  ], "क्योंकि gives the reason: वहाँ काम है, “there is work there”.",
  Object.assign(ev("village", [5], "Many[0] people[1] are[5] in[4] Delhi[3] now[2], because[6] there is[9] work[8] there[7]."), {few: true}))
];

module.exports = {passages, items};
