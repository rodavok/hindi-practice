"use strict";
// Unit 11: reading passages and their questions, composed from forms taught by the end of Unit 11 (the perfective,
// the ने construction). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  camera: {title: "Grandfather's camera", hi: [
    "पिछले हफ़्ते मेरे दादा जी गंगा के घाट पर घूमने गए ।",
    "वहाँ उन्होंने एक दुकानदार से एक सस्ता कैमरा ख़रीदा ।",
    "शाम को दादा जी घर लौटे और उन्होंने कैमरा खोला ।",
    "कैमरा बिलकुल बेकार था, और दादा जी को बहुत गुस्सा आया ।",
    "अगले दिन वे फिर घाट पर गए, लेकिन दुकानदार वहाँ नहीं था ।",
    "किसी ने उन से कहा कि वह आदमी दुकानदार नहीं, चोर था ।"]},
  pinki: {title: "Pinki's birthday", hi: [
    "कल पिंकी का जन्मदिन था ।",
    "सुबह उसकी दादी ने उसे एक लाल साड़ी दी ।",
    "पिंकी ने साड़ी पहनी और बहुत ख़ुश हुई ।",
    "दोपहर को उसकी सहेलियाँ आईं ।",
    "उन्होंने गाने गाए और गरम समोसे खाए ।",
    "रात को मुन्ना ने पिंकी का नया गिलास तोड़ा ।",
    "लेकिन पिंकी नाराज़ नहीं हुई ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Grandfather's camera
  ask("rd:0", "camera", "What did Grandfather buy, and where?", "A cheap camera, from a shopkeeper at the ghats", [
    ["A cheap camera, from a shop in the market", "He was गंगा के घाट पर, “at the ghats of the Ganges”, not in the market."],
    ["An expensive camera, from a shopkeeper at the ghats", "सस्ता means “cheap”: एक सस्ता कैमरा."],
    ["A cheap camera, which a shopkeeper gave him as a gift", "ख़रीदा means “bought”."],
    ["A cheap radio, from a shopkeeper at the ghats", "कैमरा means “camera”."],
    ["He sold a camera to a shopkeeper", "उन्होंने एक दुकानदार से … ख़रीदा — he bought it from the shopkeeper."]
  ], "उन्होंने … कैमरा ख़रीदा is the ने construction: the verb agrees with कैमरा, which is masculine. X से ख़रीदना is “to buy from X”.",
  ev("camera", [0, 1], "{Last week}[0+1] my[2] grandfather[3+4] went[10] {for a stroll}[9] to[8] the ghats[7] of[6] the Ganges[5].", "There[0] he[1] bought[8] a[5] cheap[6] camera[7] from[4] a[2] shopkeeper[3].")),

  ask("rd:1", "camera", "What did he find when he opened the camera at home?", "It was completely useless, and he got very angry", [
    ["It worked well, and he was very happy", "बेकार means “useless”, and दादा जी को बहुत गुस्सा आया, “Grandfather got very angry”."],
    ["It was useless, but he didn't mind", "दादा जी को बहुत गुस्सा आया — he got very angry."],
    ["It was a little old, and he got very angry", "बिलकुल बेकार means “completely useless”."],
    ["It worked well, but he got angry about the price", "कैमरा बिलकुल बेकार था — the camera was useless."],
    ["It was useless, and the shopkeeper got very angry", "दादा जी को … गुस्सा आया — it was Grandfather who got angry."]
  ], "X को गुस्सा आया means “X got angry”: the verb agrees with गुस्सा, so it is the masculine आया.",
  ev("camera", [2, 3], "{In the evening}[0+1] Grandfather[2+3] returned[5] home[4] and[6] he[7] opened[9] the camera[8].", "The camera[0] was[3] completely[1] useless[2], and[4] Grandfather[5+6+7] got[10] very[8] angry[9].")),

  ask("rd:2", "camera", "What happened the next day?", "The shopkeeper had gone, and someone said he was really a thief", [
    ["The shopkeeper was there, and he gave the money back", "दुकानदार वहाँ नहीं था — the shopkeeper wasn't there."],
    ["The shopkeeper had gone, and someone said he was ill", "चोर means “thief”: वह आदमी दुकानदार नहीं, चोर था."],
    ["The shopkeeper had gone, and Grandfather himself said he was a thief", "किसी ने means “someone”: किसी ने उन से कहा."],
    ["The shopkeeper had gone, and someone said he was an honest shopkeeper", "नहीं goes with दुकानदार — दुकानदार नहीं, चोर था, “not a shopkeeper, a thief”."],
    ["Grandfather stayed at home", "अगले दिन वे फिर घाट पर गए — he went back to the ghats."]
  ], "किसी ने is the ने form of कोई, “someone”. दुकानदार नहीं, चोर था is “was not a shopkeeper but a thief”.",
  ev("camera", [4, 5], "{The next day}[0+1] he[2] went[6] to[5] the ghats[4] again[3], but[7] the shopkeeper[8] was[11] not[10] there[9].", "Someone[0+1] told[4] him[2+3] that[5] that[6] man[7] was[11] not[9] a shopkeeper[8], but a thief[10].")),

  // ---- Pinki's birthday
  ask("rd:3", "pinki", "What did Pinki get, and from whom?", "A red sari from her grandmother", [
    ["A red sari from her friends", "दादी ने उसे … दी — her grandmother gave it."],
    ["A white sari from her grandmother", "लाल means “red”: एक लाल साड़ी."],
    ["A red sari from Munna", "उसकी दादी ने उसे … दी — it was her grandmother."],
    ["A new glass from her grandmother", "दादी gave a साड़ी, “sari”. The glass comes later, and Munna breaks it."],
    ["She gave her grandmother a red sari", "ने marks the giver: दादी ने उसे … दी, so the grandmother gave it to Pinki."]
  ], "दादी ने उसे साड़ी दी is the ने construction: the giver takes ने, the receiver को (उसे), and दी agrees with साड़ी, which is feminine.",
  ev("pinki", [1], "{In the morning}[0] her[1] grandmother[2+3] gave[8] her[4] a[5] red[6] sari[7].")),

  ask("rd:4", "pinki", "What did Pinki's friends do?", "They came at midday, sang songs and ate hot samosas", [
    ["They came in the evening, sang songs and ate hot samosas", "दोपहर को means “at midday”."],
    ["They came at midday, sang songs and ate cold samosas", "गरम means “hot”: गरम समोसे."],
    ["They came at midday and Pinki sang songs for them", "उन्होंने गाने गाए — they, the friends, sang."],
    ["They came at midday and gave her a sari", "The sari came from दादी, “grandmother”."],
    ["They came at midday and sang, but ate nothing", "गरम समोसे खाए — they ate hot samosas."]
  ], "आईं is intransitive, so सहेलियाँ takes no ने and the verb agrees with it. उन्होंने … खाए is transitive and agrees with समोसे.",
  ev("pinki", [3, 4], "{At midday}[0+1] her[2] friends[3] came[4].", "They[0] sang[2] songs[1] and[3] ate[6] hot[4] samosas[5].")),

  ask("rd:5", "pinki", "What happened at night, and how did Pinki take it?", "Munna broke her new glass, but she didn't get angry", [
    ["Pinki broke Munna's new glass, and he didn't get angry", "ने marks who did it: मुन्ना ने पिंकी का नया गिलास तोड़ा."],
    ["Munna broke her new glass, and she got very angry", "नहीं makes it negative: पिंकी नाराज़ नहीं हुई."],
    ["Munna broke her old glass, but she didn't get angry", "नया means “new”: नया गिलास."],
    ["Munna broke her camera, but she didn't get angry", "गिलास means “glass”."],
    ["Munna gave her a new glass, and she was happy", "तोड़ा means “broke”."]
  ], "मुन्ना ने … गिलास तोड़ा is the ने construction, with तोड़ा agreeing with गिलास. नाराज़ हुई, “got angry”, is intransitive and agrees with पिंकी.",
  ev("pinki", [5, 6], "{At night}[0+1] Munna[2+3] broke[8] Pinki's[4+5] new[6] glass[7].", "But[0] Pinki[1] {did not}[3] get[4] angry[2]."))
];

module.exports = {passages, items, test: 3, forms: {"हफ़्ते": "hafte", "घूमने": "ghūmne", "ख़रीदा": "kharīdā"}, fake: {}, later: {}};
