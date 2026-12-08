"use strict";
// Unit 12: reading passages and their questions, composed from forms taught by the end of Unit 12 (the conjunctive
// participle, telling the time, सकना/चुकना, compound verbs). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  train: {title: "The 7.30 train", hi: [
    "कल हमारी रेलगाड़ी सुबह साढ़े सात बजे चलनेवाली थी ।",
    "मैं छह बजे उठा और जल्दी से नहाकर तैयार हो गया ।",
    "फिर मैंने नाश्ता किया और टैक्सी से स्टेशन गया ।",
    "लेकिन टैक्सी बहुत धीमी थी ।",
    "मैं पौने आठ बजे स्टेशन पहुँचा ।",
    "रेलगाड़ी जा चुकी थी ।",
    "फिर मैंने दूसरी रेलगाड़ी ली और दोपहर को दिल्ली पहुँच सका ।"]},
  exam: {title: "The day before the exam", hi: [
    "मोहन की परीक्षा कल है ।",
    "वह आज सुबह से पढ़ रहा है ।",
    "दोपहर को उसकी भाभी ने उसके लिए खाना बनाया, लेकिन वह खा नहीं सका, क्योंकि वह बहुत परेशान था ।",
    "शाम को वह थोड़ी देर के लिए सो गया ।",
    "रात को नौ बजे उसकी भाभी ने उसे जगा दिया ।",
    "मोहन ने नहाकर खाना खाया और फिर पढ़ने बैठ गया ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- The 7.30 train
  ask("rd:0", "train", "When was the train due to leave?", "At half past seven", [
    ["At seven", "साढ़े means “plus a half”: साढ़े सात बजे is half past seven."],
    ["At a quarter past seven", "सवा would be “plus a quarter”. The passage says साढ़े, “plus a half”."],
    ["At a quarter to eight", "पौने would be “a quarter less”. The passage says साढ़े, “plus a half”."],
    ["At six", "छह is six. The passage says साढ़े सात बजे."],
    ["At half past eight", "साढ़े सात is half past seven: the number is सात, “seven”."]
  ], "साढ़े before a number adds a half: साढ़े सात बजे, “at half past seven”. चलनेवाली थी means “was due to leave”.",
  ev("train", [0], "Yesterday[0] our[1] train[2] {was due to leave}[7+8] {in the morning}[3] at half past[4] seven[5] o'clock[6].")),

  ask("rd:1", "train", "What did the narrator do before going to the station?", "He got up at six, bathed, got ready and had breakfast", [
    ["He got up at six and went straight to the station without breakfast", "फिर मैंने नाश्ता किया — he had breakfast first."],
    ["He got up at seven, bathed and had breakfast", "मैं छह बजे उठा — he got up at six."],
    ["He had breakfast first, then bathed", "नहाकर, “having bathed”, comes before तैयार हो गया, and the breakfast comes after, with फिर, “then”."],
    ["He got up at six and had breakfast at the station", "मैंने नाश्ता किया और … स्टेशन गया — breakfast came before going."],
    ["He got up at a quarter to eight", "मैं छह बजे उठा — he got up at six."]
  ], "नहाकर is the conjunctive participle, “having bathed”. तैयार हो गया is a compound verb, “got ready”. मैंने नाश्ता किया takes ने because करना is transitive.",
  ev("train", [1, 2], "I[0] {got up}[3] at six[1] o'clock[2] and[4] quickly[5+6] bathed[7] and {got ready}[8+9+10].", "Then[0] I[1] had[3] breakfast[2] and[4] went[8] to the station[7] by[6] taxi[5].")),

  ask("rd:2", "train", "Why did he miss the train?", "The taxi was very slow, and he got there at a quarter to eight", [
    ["He got up late", "मैं छह बजे उठा — he was up at six, in good time."],
    ["The taxi was fast, but he got there at a quarter to eight", "धीमी means “slow”: टैक्सी बहुत धीमी थी."],
    ["The taxi was very slow, and he got there at a quarter past eight", "पौने आठ is “a quarter to eight”. पौने takes a quarter off."],
    ["He went by bus, and the bus was slow", "टैक्सी means “taxi”."],
    ["The taxi was very slow, and he got there at half past seven", "पौने आठ बजे, “at a quarter to eight”, was after the train left."]
  ], "पौने before a number takes off a quarter: पौने आठ is a quarter to eight. धीमी agrees with टैक्सी, which is feminine.",
  ev("train", [3, 4], "But[0] the taxi[1] was[4] very[2] slow[3].", "I[0] reached[5] the station[4] at a quarter to[1] eight[2] o'clock[3].")),

  ask("rd:3", "train", "How did the journey end?", "He took another train and managed to reach Delhi by midday", [
    ["He went back home", "फिर मैंने दूसरी रेलगाड़ी ली — he took another train."],
    ["He caught the first train after all", "रेलगाड़ी जा चुकी थी — the train had already gone."],
    ["He took another train and reached Delhi in the evening", "दोपहर को means “at midday”."],
    ["He took another train, but couldn't reach Delhi that day", "पहुँच सका means “was able to reach”, with no नहीं."],
    ["He took a taxi all the way to Delhi", "दूसरी रेलगाड़ी ली — he took another train."]
  ], "जा चुकी थी means “had already gone”. पहुँच सका is “managed to reach”: सकना follows the bare stem and never takes ने.",
  ev("train", [5, 6], "The train[0] {had already gone}[1+2+3].", "Then[0] I[1] took[4] another[2] train[3] and[5] {was able to}[10] reach[9] Delhi[8] {at midday}[6+7].")),

  // ---- The day before the exam
  ask("rd:4", "exam", "When is Mohan's exam, and how long has he been studying?", "Tomorrow, and he has been studying since this morning", [
    ["It was yesterday, and he studied all morning", "कल with है, the present, means “tomorrow”."],
    ["Today, and he has been studying since this morning", "कल means “tomorrow” here: मोहन की परीक्षा कल है."],
    ["Tomorrow, and he hasn't started studying yet", "वह आज सुबह से पढ़ रहा है — he has been studying since this morning."],
    ["Tomorrow, and he has been studying since last night", "आज सुबह से means “since this morning”."],
    ["Tomorrow, and he studied only this morning", "पढ़ रहा है — he is still studying now."]
  ], "कल is “yesterday” or “tomorrow”, and the tense shows which: here है makes it tomorrow. सुबह से पढ़ रहा है is “has been studying since morning”.",
  ev("exam", [0, 1], "Mohan's[0+1] exam[2] is[4] tomorrow[3].", "He[0] {has been studying}[4+5+6] since[3] this[1] morning[2].")),

  ask("rd:5", "exam", "What happened at midday?", "His sister-in-law cooked for him, but he was too worried to eat", [
    ["He cooked for his sister-in-law", "ने marks the cook: उसकी भाभी ने उसके लिए खाना बनाया."],
    ["His sister-in-law cooked, and he ate it all", "वह खा नहीं सका — he could not eat."],
    ["His sister-in-law cooked, but he couldn't eat because he was asleep", "The reason after क्योंकि is वह बहुत परेशान था, “he was very worried”."],
    ["His brother cooked for him, but he couldn't eat", "भाभी means “brother's wife, sister-in-law”."],
    ["His sister-in-law cooked, but he couldn't eat because he was ill", "क्योंकि वह बहुत परेशान था — he was very worried, not ill."]
  ], "खा नहीं सका is “could not eat”: नहीं comes before सकना. क्योंकि gives the reason.",
  ev("exam", [2], "{At midday}[0+1] his[2] sister-in-law[3+4] cooked[8] food[7] for[5+6] him, but[9] he[10] {could not}[12+13] eat[11], because[14] he[15] was[18] very[16] worried[17].")),

  ask("rd:6", "exam", "What happened in the evening and at night?", "He fell asleep for a while, and his sister-in-law woke him at nine", [
    ["He studied all evening without a break", "वह थोड़ी देर के लिए सो गया — he fell asleep for a while."],
    ["He fell asleep and slept till morning", "रात को नौ बजे … उसे जगा दिया — he was woken at nine."],
    ["He woke his sister-in-law at nine", "भाभी ने उसे जगा दिया — it was she who woke him."],
    ["He fell asleep, and his friend woke him at nine", "उसकी भाभी ने उसे जगा दिया — his sister-in-law woke him."],
    ["He fell asleep, and his sister-in-law woke him at eleven", "नौ बजे means “at nine o'clock”."]
  ], "सो गया is a compound verb, “fell asleep”. जगा दिया takes ने because both जगाना and देना are transitive.",
  ev("exam", [3, 4], "{In the evening}[0+1] he[2] {fell asleep}[7+8] for[5+6] {a little while}[3+4].", "{At night}[0+1] at nine[2] o'clock[3] his[4] sister-in-law[5+6] woke[8+9] him[7].")),

  ask("rd:7", "exam", "What did Mohan do after he was woken?", "He bathed, ate, and sat down to study again", [
    ["He ate first, then bathed", "नहाकर, “having bathed”, comes first, before खाना खाया."],
    ["He bathed and went back to sleep", "फिर पढ़ने बैठ गया — he sat down to study."],
    ["He bathed and sat down to study without eating", "मोहन ने … खाना खाया — he ate."],
    ["He went out with his friends", "मोहन ने नहाकर खाना खाया और फिर पढ़ने बैठ गया — he stayed in to study."],
    ["He cooked for his sister-in-law", "मोहन ने … खाना खाया — he ate."]
  ], "नहाकर is “having bathed”. पढ़ने बैठ गया is “sat down to study”, with the oblique infinitive for purpose. ने goes with खाया, the main verb.",
  ev("exam", [5], "Mohan[0+1] bathed[2], ate[4] his food[3] and[5] then[6] {sat down}[8+9] to study[7]."))
];

module.exports = {passages, items, test: 3, forms: {"जगा": "jagā", "पढ़ने": "paṛhne"}, fake: {}, later: {}};
