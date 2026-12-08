"use strict";
// Unit 17: reading passages and their questions, composed from forms taught by the end of Unit 17 (past and
// hypothetical conditionals with अगर … होता, हालाँकि … फिर भी, compound verbs with डालना, बैठना, पड़ना).
// See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  bus: {title: "The night bus", hi: [
    "कल रात कुछ डाकू हमारी बस में घुस आए ।",
    "उन्होंने सब यात्रियों को लूट लिया ।",
    "एक आदमी ने उन्हें रोकने की कोशिश की, लेकिन डाकुओं ने उसकी घड़ी तोड़ डाली ।",
    "हालाँकि मेरे पास ज़्यादा पैसे नहीं थे, फिर भी उन्होंने मेरी क़ीमती घड़ी ले ली ।",
    "अगर मैं रात की बस के बजाय सुबह की रेलगाड़ी से आता, तो यह सब नहीं होता ।",
    "अब मैं कभी रात को सफ़र नहीं करूँगा ।"]},
  wedding: {title: "My sister's wedding", hi: [
    "पिछले महीने मेरी बहिन की शादी हुई ।",
    "हालाँकि बहुत गर्मी थी, फिर भी सब लोग ख़ूब नाचे ।",
    "खाना देर से आया, और मेरे चाचा गुस्से में कुछ ऊल-जलूल कह बैठे ।",
    "यह सुनकर मेरी बहिन रो पड़ी ।",
    "लेकिन जब चाचा ने माफ़ी माँगी, तो वह हँस पड़ी और सब ठीक हो गया ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- The night bus
  ask("rd:0", "bus", "What happened on the bus last night?", "Some robbers forced their way in and robbed all the passengers", [
    ["Some robbers forced their way in and robbed only the narrator", "सब यात्रियों को लूट लिया — they robbed all the passengers."],
    ["Some passengers robbed the driver", "The robbers were डाकू who came in from outside, and they robbed the यात्री."],
    ["Some robbers forced their way in but took nothing", "लूट लिया means “robbed”, so they did take things."],
    ["Some robbers forced their way in this morning", "कल रात means “last night”."],
    ["Some robbers stopped the bus outside, but couldn't get in", "बस में घुस आए — they forced their way into the bus."]
  ], "घुस आना is “to force one's way in”. लूट लेना is a compound verb: लेना shows the robbers did it for their own gain.",
  ev("bus", [0, 1], "{Last night}[0+1] some[2] robbers[3] {forced their way}[7+8] into[6] our[4] bus[5].", "They[0] robbed[4+5] all[1] the passengers[2+3].")),

  ask("rd:1", "bus", "What happened to the man who tried to stop the robbers?", "They smashed his watch", [
    ["They took his watch", "तोड़ डाली means “smashed”, not “took”."],
    ["He stopped them, and they ran away", "लेकिन shows his attempt failed: रोकने की कोशिश की is only “tried to stop”."],
    ["He smashed one robber's watch", "डाकुओं ने उसकी घड़ी तोड़ डाली — the robbers smashed his watch."],
    ["He smashed his own watch", "डाकुओं ने shows the robbers did the smashing."],
    ["Nobody tried to stop them", "एक आदमी ने उन्हें रोकने की कोशिश की — one man tried."]
  ], "की कोशिश करना is “to try to”, with the oblique infinitive रोकने before की. डालना after तोड़ makes the act violent and final.",
  ev("bus", [2], "A[0] man[1+2] tried[5+6+7] to stop[4] them[3], but[8] the robbers[9+10] smashed[13+14] his[11] watch[12].")),

  ask("rd:2", "bus", "What does the narrator say about what he lost?", "He didn't have much money, but they still took his valuable watch", [
    ["He had a lot of money, and they took it all", "मेरे पास ज़्यादा पैसे नहीं थे — he didn't have much money."],
    ["He didn't have much money, so they took nothing from him", "फिर भी … ले ली — even so, they took something."],
    ["He didn't have much money, and they smashed his watch", "ले ली means “took”. Smashing was what happened to the other man's watch."],
    ["He didn't have much money, but they took his cheap watch", "क़ीमती means “valuable”."],
    ["He gave the robbers his watch himself, to save his money", "उन्होंने … ले ली — the robbers took it."]
  ], "हालाँकि … फिर भी is “although … even so”. मेरे पास … नहीं थे is “I didn't have”.",
  ev("bus", [3], "Although[0] I {didn't have}[1+2+5+6] much[3] money[4], {even so}[7+8] they[9] took[13+14] my[10] valuable[11] watch[12].")),

  ask("rd:3", "bus", "What does the narrator wish, and what has he decided?", "That he had come by the morning train, and he will never travel at night again", [
    ["That he had come by the night bus, and he will never travel at night again", "He did come by the night bus. रात की बस के बजाय means “instead of the night bus”."],
    ["That he had come by the morning bus, and he will never travel at night again", "सुबह की रेलगाड़ी is the morning train."],
    ["That he had come by the morning train, and from now on he will travel only at night", "कभी … नहीं means “never”: कभी रात को सफ़र नहीं करूँगा."],
    ["That he had stayed at home, and he will never travel again", "सुबह की रेलगाड़ी से आता — he wishes he had come by train. Only night travel is ruled out, रात को."],
    ["That the robbers had come by train, and he will never travel at night again", "अगर मैं … आता is about himself, मैं."]
  ], "अगर … आता, तो … नहीं होता is a past conditional: “if I had come, this would not have happened”. The imperfective participle with no है or था carries it.",
  ev("bus", [4, 5], "If[0] I[1] {had come}[11] by[10] the morning[7+8] train[9] {instead of}[5+6] the night[2+3] bus[4], {all this}[13+14] {would not have happened}[15+16].", "Now[0] I[1] {will never travel}[2+5+6+7] {at night}[3+4].")),

  // ---- My sister's wedding
  ask("rd:4", "wedding", "What was the wedding like?", "It was very hot, but everyone still danced a lot", [
    ["It was very hot, so nobody danced", "फिर भी … ख़ूब नाचे — even so, they danced a lot."],
    ["It was cold, but everyone danced a lot", "बहुत गर्मी थी — it was very hot."],
    ["It was very hot, and only the bride danced", "सब लोग … नाचे — everyone danced."],
    ["It was very hot, and everyone danced a lot, because it was the narrator's brother's wedding", "मेरी बहिन की शादी — it was his sister's wedding."],
    ["It was very hot, and everyone danced a lot, but that was years ago", "पिछले महीने means “last month”."]
  ], "हालाँकि … फिर भी is “although … even so”. ख़ूब is “a lot, heartily”.",
  ev("wedding", [0, 1], "{Last month}[0+1] my[2] sister[3] {got married}[4+5+6].", "Although[0] {it was}[3] very[1] hot[2], {even so}[4+5] everyone[6+7] danced[9] {a lot}[8].")),

  ask("rd:5", "wedding", "Why did the sister burst into tears?", "The food was late, and her uncle angrily blurted out some nonsense", [
    ["Because the food was bad", "खाना देर से आया — the food was late, not bad."],
    ["Because her uncle said something kind", "गुस्से में … ऊल-जलूल — he spoke in anger, and talked nonsense."],
    ["Because the narrator blurted out some nonsense", "मेरे चाचा … कह बैठे — it was the uncle."],
    ["Because the food never came", "खाना देर से आया — it came, but late."],
    ["Because it was too hot", "यह सुनकर — she cried on hearing what was said."]
  ], "कह बैठना is “to blurt out”: बैठना after a stem marks something done rashly. रो पड़ना is “to burst into tears”, sudden, with पड़ना.",
  ev("wedding", [2, 3], "The food[0] came[3] late[1+2], and[4] my[5] uncle[6] {blurted out}[11+12] some[9] nonsense[10] {in anger}[7+8].", "Hearing[1] this[0], my[2] sister[3] {burst into tears}[4+5].")),

  ask("rd:6", "wedding", "How did it end?", "The uncle apologised, the sister burst out laughing, and everything was all right", [
    ["The sister apologised, and the uncle burst out laughing", "It is the other way round: चाचा ने माफ़ी माँगी, and वह, the sister, laughed."],
    ["The uncle apologised, but the sister went on crying", "हँस पड़ी means “burst out laughing”."],
    ["The uncle left without a word", "चाचा ने माफ़ी माँगी — he apologised."],
    ["Nobody apologised, and things stayed bad", "सब ठीक हो गया — everything turned out all right."],
    ["The narrator apologised for his uncle", "चाचा ने shows the uncle apologised himself."]
  ], "जब … तो is “when … then”. हँस पड़ना is “to burst out laughing”, and ठीक हो गया is “became all right”.",
  ev("wedding", [4], "But[0] when[1] the uncle[2+3] apologised[4+5], she[7] {burst out laughing}[8+9] and[10] everything[11] {became all right}[12+13+14]."))
];

module.exports = {passages, items, test: 3, forms: {"घुस": "ghus", "यात्रियों": "yātriyõ", "रोकने": "rokne", "नाचे": "nāce", "कह": "kah"}, fake: {}, later: {}};
