"use strict";
// Unit 14: reading passages and their questions, composed from forms taught by the end of Unit 14 (the passive,
// infinitive + लगना and देना, जितना … उतना, जैसा … वैसा). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  pond: {title: "The village pond", hi: [
    "हमारे गाँव के बीच में एक पुराना तालाब है ।",
    "पहले उसका पानी बहुत साफ़ था, और गाँव के सब कपड़े वहीं धोए जाते थे ।",
    "पिछले साल तालाब के पास एक नया पुल बनाया गया ।",
    "तब से वहाँ बहुत-से लोग आने लगे हैं, और पानी गंदा होने लगा है ।",
    "अब वहाँ कपड़े नहीं धोए जाते ।",
    "गाँव के बूढ़े लोग कहते हैं कि जितने ज़्यादा लोग आएँगे, पानी उतना ही गंदा होगा ।"]},
  teacher: {title: "The new teacher", hi: [
    "हमारे स्कूल में एक नए अध्यापक आए हैं ।",
    "वे जैसा पढ़ाते हैं, वैसा कोई और नहीं पढ़ाता ।",
    "वे हमें क्लास में हिन्दी के गीत गाने देते हैं ।",
    "पहले दिन जब उन्होंने एक मज़ाक़ सुनाया, तब सब बच्चे हँसने लगे ।",
    "लेकिन जो बच्चे शरारत करते हैं, उन्हें वे डाँटते भी हैं ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- The village pond
  ask("rd:0", "pond", "What was the pond like before, and what was it used for?", "Its water was very clean, and the village's clothes were washed there", [
    ["Its water was dirty, and the village's clothes were washed there", "साफ़ means “clean”: पानी बहुत साफ़ था."],
    ["Its water was clean, but nobody washed clothes there", "सब कपड़े वहीं धोए जाते थे — all the clothes were washed there."],
    ["It was new, and the village's clothes were washed there", "पुराना means “old”: एक पुराना तालाब."],
    ["Its water was clean, and only a few clothes were washed there", "सब कपड़े means “all the clothes”."],
    ["Its water was clean, and it was outside the village", "गाँव के बीच में means “in the middle of the village”."]
  ], "धोए जाते थे is the passive in the past habitual, “used to be washed”. वहीं is वहाँ with ही, “right there”.",
  ev("pond", [0, 1], "In[4] the middle[3] of[2] our[0] village[1] {there is}[8] an[5] old[6] pond[7].", "Before[0] its[1] water[2] was[5] very[3] clean[4], and[6] all[9] the clothes[10] of[8] the village[7] {used to be washed}[12+13+14] {right there}[11].")),

  ask("rd:1", "pond", "What changed last year, and what has happened since?", "A bridge was built, and since then many people come and the water is getting dirty", [
    ["A bridge was built, and since then fewer people come", "बहुत-से लोग आने लगे हैं — many people have started coming."],
    ["A new pond was dug, and the water is getting dirty", "पुल means “bridge”: एक नया पुल बनाया गया."],
    ["A bridge was built, and since then the water is getting cleaner", "गंदा means “dirty”: पानी गंदा होने लगा है."],
    ["The old bridge was broken, and people stopped coming", "एक नया पुल बनाया गया — a new bridge was built, and people started coming."],
    ["A bridge was built ten years ago", "पिछले साल means “last year”."]
  ], "बनाया गया is the passive, “was built”. आने लगे हैं and होने लगा है are the oblique infinitive with लगना, “have begun to”.",
  ev("pond", [2, 3], "{Last year}[0+1] a[5] new[6] bridge[7] {was built}[8+9] near[3+4] the pond[2].", "{Since then}[0+1] {a great many}[3] people[4] {have begun}[6+7] to come[5] there[2], and[8] the water[9] {has begun}[12+13] to get[11] dirty[10].")),

  ask("rd:2", "pond", "What do the old people of the village say?", "The more people come, the dirtier the water will get", [
    ["The more people come, the cleaner the water will get", "गंदा means “dirty”: पानी उतना ही गंदा होगा."],
    ["The fewer people come, the dirtier the water will get", "जितने ज़्यादा लोग means “the more people”."],
    ["The young people say the water will get dirtier", "बूढ़े लोग means “old people”."]
  ], "जितना … उतना is “the more … the more”. ही after उतना stresses it.",
  {...ev("pond", [5], "The old[2] people[3] of[1] the village[0] say[4+5] that[6] the more[7+8] people[9] come[10], the[12] dirtier[13+14] the water[11] {will get}[15]."), few: true}),

  // ---- The new teacher
  ask("rd:3", "teacher", "Which of these is true of the new teacher?", "Nobody else teaches as he does, and he lets the class sing Hindi songs", [
    ["He teaches just like everyone else, and he lets the class sing Hindi songs", "वैसा कोई और नहीं पढ़ाता — nobody else teaches that way."],
    ["Nobody else teaches as he does, but he never lets the class sing", "गाने देते हैं means “lets sing”, with no नहीं."],
    ["Nobody else teaches as he does, and he sings Hindi songs to the class", "हमें … गाने देते हैं — he lets us sing. The singers are the children."],
    ["He is a new student, and he sings Hindi songs", "अध्यापक means “teacher”."],
    ["Nobody else teaches as he does, and he lets the class sing English songs", "हिन्दी के गीत are Hindi songs."]
  ], "जैसा … वैसा is “as … so”: the way he teaches, nobody else does. The oblique infinitive with देना means “to let”: गाने देते हैं, “lets sing”.",
  ev("teacher", [1, 2], "{The way}[1] he[0] teaches[2+3], nobody[5+7] else[6] teaches[8] {like that}[4].", "He[0] lets[8+9] us[1] sing[7] Hindi[4+5] songs[6] in[3] class[2].")),

  ask("rd:4", "teacher", "What happened on the first day?", "He told a joke, and all the children began to laugh", [
    ["He told a joke, but nobody laughed", "सब बच्चे हँसने लगे — all the children began to laugh."],
    ["A child told a joke, and the teacher laughed", "उन्होंने एक मज़ाक़ सुनाया — the teacher told it."],
    ["He sang a song, and the children laughed", "मज़ाक़ means “joke”."],
    ["He told a joke, and the children began to cry", "हँसने लगे means “began to laugh”."],
    ["He told a joke, and only a few children laughed", "सब बच्चे means “all the children”."]
  ], "जब … तब is “when … then”. हँसने लगे is “began to laugh”, and takes no ने.",
  ev("teacher", [3], "{On the first}[0] day[1], when[2] he[3] told[6] a[4] joke[5], then[7] all[8] the children[9] {began to}[11] laugh[10].")),

  ask("rd:5", "teacher", "How does he treat the children who misbehave?", "He scolds them as well", [
    ["He never scolds anyone", "डाँटते भी हैं means “scolds as well”."],
    ["He scolds the well-behaved children", "जो बच्चे शरारत करते हैं are the naughty ones."],
    ["The naughty children scold him", "उन्हें वे डाँटते हैं — he, वे, scolds them, उन्हें."]
  ], "जो बच्चे …, उन्हें … is “the children who …, them …”. भी adds the scolding to the fun.",
  {...ev("teacher", [4], "But[0] the children[2] who[1] misbehave[3+4+5], them[6] he[7] scolds[8+10] too[9]."), few: true})
];

module.exports = {passages, items, test: 3, forms: {"पढ़ाते": "paṛhāte", "देते": "dete", "डाँटते": "ḍā̃ṭte"}, fake: {}, later: {}};
