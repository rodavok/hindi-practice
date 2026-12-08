"use strict";
// Unit 7: reading passages and their questions, composed from forms taught by the end of Unit 7 (the past habitual,
// कोई/कुछ, चाहिए, ordinals, बंद करना and the like). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  village: {title: "Summers in the village", hi: [
    "बचपन में मैं गर्मियों में अपनी दादी के साथ गाँव में रहता था ।",
    "वहाँ बिजली नहीं थी, लेकिन हम बहुत ख़ुश थे ।",
    "मेरी दादी हर सुबह पाँच बजे उठती थीं ।",
    "मैं देर तक सोता था, क्योंकि छुट्टी थी ।",
    "शाम को हम गाँव के बच्चों के साथ खेलते थे ।",
    "गाँव में कोई डाक्टर नहीं था ।",
    "अब दादी शहर में रहती हैं, लेकिन उन को शहर बिलकुल पसंद नहीं है ।"]},
  guests: {title: "Guests on Saturday", hi: [
    "हर शनिवार को हमारे घर पर कुछ मेहमान आते हैं ।",
    "उनके लिए हमें चावल, दाल और कुछ फल चाहिए ।",
    "घर में चावल और दाल है, लेकिन कोई फल नहीं है ।",
    "पहली दुकान बंद है और दूसरी दुकान बहुत दूर है ।",
    "तीसरी दुकान नज़दीक है, लेकिन वहाँ फल बहुत महँगे हैं ।",
    "माँ को महँगे फल नहीं चाहिए ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Summers in the village
  ask("rd:0", "village", "When did the narrator stay in the village, and with whom?", "In the summers of his childhood, with his grandmother", [
    ["All year round, with his grandmother", "गर्मियों में means “in the summers”, not all year."],
    ["In the summers of his childhood, with his parents", "अपनी दादी के साथ means “with his grandmother”."],
    ["Now, every summer, with his grandmother", "रहता था is the past habitual, and बचपन में means “in childhood”."],
    ["In the summers of his childhood, alone", "के साथ means “with”: अपनी दादी के साथ."],
    ["In the summers of his childhood, with other children", "He lived अपनी दादी के साथ, “with his grandmother”. The village children come later, as playmates."]
  ], "रहता था is the past habitual, “used to live”. बचपन में is “in childhood” and गर्मियों में “in the summers”.",
  ev("village", [0], "{In childhood}[0+1] I[2] {used to live}[11+12] {in the summers}[3+4] with[7+8] my[5] grandmother[6] in[10] the village[9].")),

  ask("rd:1", "village", "What was life in the village like?", "There was no electricity, but they were very happy", [
    ["There was electricity, and they were very happy", "नहीं makes it negative: बिजली नहीं थी, “there was no electricity”."],
    ["There was no electricity, and they were unhappy", "लेकिन turns it round: हम बहुत ख़ुश थे, “we were very happy”."],
    ["There was electricity, but they were unhappy", "Both halves are reversed: बिजली नहीं थी, and हम बहुत ख़ुश थे."],
    ["They were happy because there was electricity", "बिजली नहीं थी — there was no electricity at all."],
    ["There was no electricity, and nobody was happy", "हम बहुत ख़ुश थे — “we were very happy”."]
  ], "बिजली means “electricity”, and थी agrees with it because it is feminine. लेकिन sets the hardship against their happiness.",
  ev("village", [1], "There[0] {there was}[3] no[2] electricity[1], but[4] we[5] were[8] very[6] happy[7].")),

  ask("rd:2", "village", "Who got up early, and why did the narrator sleep late?", "His grandmother rose at five, and he slept late because it was the holidays", [
    ["He rose at five, and his grandmother slept late", "उठती थीं is feminine and goes with दादी. The narrator says मैं देर तक सोता था."],
    ["His grandmother rose at five, and he slept late because he was ill", "The reason comes after क्योंकि — छुट्टी थी, “it was the holidays”."],
    ["Both of them rose at five", "मैं देर तक सोता था — the narrator slept late."],
    ["His grandmother rose at five, and he slept late because there was no electricity", "The reason after क्योंकि is छुट्टी थी, “it was the holidays”."],
    ["Both of them slept late", "मेरी दादी हर सुबह पाँच बजे उठती थीं — his grandmother rose at five every morning."]
  ], "उठती थीं is the past habitual in the respectful plural for दादी. देर तक means “till late”, and छुट्टी “holiday”.",
  ev("village", [2, 3], "My[0] grandmother[1] {used to get up}[6+7] every[2] morning[3] at five[4] o'clock[5].", "I[0] {used to sleep}[3+4] {till late}[1+2], because[5] {it was}[7] the holidays[6].")),

  ask("rd:3", "village", "Which of these is true?", "The village had no doctor, and Grandmother now lives in the city", [
    ["The village had a doctor, and Grandmother now lives in the city", "कोई … नहीं means “no …, not any”: गाँव में कोई डाक्टर नहीं था."],
    ["The village had no doctor, and Grandmother still lives there", "अब दादी शहर में रहती हैं — now she lives in the city."],
    ["The village had a doctor, and Grandmother still lives there", "There was कोई डाक्टर नहीं, “no doctor”, and अब, “now”, she lives शहर में, “in the city”."],
    ["The village had no doctor, and Grandmother likes the city", "नहीं makes it negative: उन को शहर बिलकुल पसंद नहीं है."],
    ["The village had no doctor, and the narrator now lives with Grandmother", "The passage says only अब दादी शहर में रहती हैं. The narrator lived with her in childhood, बचपन में."]
  ], "कोई with नहीं means “no, not any”. अब means “now”, and with पसंद the person, उन को, takes को.",
  ev("village", [5, 6], "In[1] the village[0] {there was}[5] no[2+4] doctor[3].", "Now[0] Grandmother[1] lives[4+5] in[3] the city[2], but[6] she[7+8] {does not like}[11+12+13] the city[9] {at all}[10].")),

  // ---- Guests on Saturday
  ask("rd:4", "guests", "What do they need for the guests that isn't in the house?", "Fruit", [
    ["Rice", "घर में चावल और दाल है — there is rice in the house."],
    ["Dal", "घर में चावल और दाल है — there is dal in the house."],
    ["Rice and dal", "Both are already there: घर में चावल और दाल है."],
    ["Nothing", "कोई फल नहीं है — there is no fruit."],
    ["Fruit and rice", "There is rice already: घर में चावल … है."]
  ], "X को Y चाहिए means “X needs Y”: हमें, “we”, need rice, dal and some fruit. कोई फल नहीं है means “there is no fruit”.",
  ev("guests", [1, 2], "For[1] them[0] we[2] need[8] rice[3], dal[4] and[5] some[6] fruit[7].", "In[1] the house[0] {there is}[5] rice[2] and[3] dal[4], but[6] {there is}[10] no[7+9] fruit[8].")),

  ask("rd:5", "guests", "What is wrong with the first two shops?", "The first is closed and the second is very far", [
    ["The first is very far and the second is closed", "It is the other way round: पहली दुकान बंद है, और दूसरी दुकान बहुत दूर है."],
    ["Both are closed", "दूसरी दुकान बहुत दूर है — the second is very far, not closed."],
    ["Both are very far", "पहली दुकान बंद है — the first is closed."],
    ["The first is closed and the second is very expensive", "दूसरी दुकान बहुत दूर है — the second is very far away."],
    ["Nothing: both are open and nearby", "पहली दुकान बंद है और दूसरी दुकान बहुत दूर है."]
  ], "पहली and दूसरी are “first” and “second”, feminine to agree with दुकान. बंद means “closed” and दूर “far”.",
  ev("guests", [3], "The first[0] shop[1] is[3] closed[2] and[4] the second[5] shop[6] is[9] very[7] far[8].")),

  ask("rd:6", "guests", "Why won't they buy fruit at the third shop?", "Its fruit is very expensive, and Mother doesn't want expensive fruit", [
    ["It is too far away", "तीसरी दुकान नज़दीक है — the third shop is near."],
    ["It is closed", "The closed one is पहली दुकान, “the first shop”. The third is नज़दीक, “near”."],
    ["Its fruit is cheap but bad", "महँगे means “expensive”: वहाँ फल बहुत महँगे हैं."],
    ["Its fruit is expensive, but Mother wants it anyway", "नहीं makes it negative: माँ को महँगे फल नहीं चाहिए."],
    ["It has no fruit", "वहाँ फल बहुत महँगे हैं — there is fruit, but it is very expensive."]
  ], "तीसरी means “third”. माँ को … नहीं चाहिए means “Mother does not want”, with the person taking को.",
  ev("guests", [4, 5], "The third[0] shop[1] is[3] near[2], but[4] there[5] the fruit[6] is[9] very[7] expensive[8].", "Mother[0+1] {does not want}[4+5] expensive[2] fruit[3]."))
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
