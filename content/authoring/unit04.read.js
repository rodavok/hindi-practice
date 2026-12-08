"use strict";
// Unit 4: reading passages and their questions. Every sentence is composed for the app from forms taught by the end of
// Unit 4 (होना only, no का). Questions ask about the people and the situation, mostly by putting two lines together;
// every wrong choice is contradicted by a line its explanation names. `say` is the one or two passage lines that answer
// the question: they are highlighted, read aloud and aligned after the answer. A passage's first three questions stand
// alone (the unit test may take just those), and no explanation gives away a later answer.
const {ask} = require("../../tools/author");

const passages = {
  monday: {title: "A Monday at home", hi: [
    "कल सोमवार था, लेकिन मैं कालेज में नहीं था ।",
    "मुझ को बुख़ार था और बहुत ज़ुकाम भी था ।",
    "माँ दफ़्तर में थीं और पिता जी बाज़ार में थे ।",
    "मैं घर पर एकदम अकेला था ।",
    "माँ को बहुत अफ़सोस था कि वे घर पर नहीं थीं ।",
    "रात को मेरा दोस्त मोहन यहाँ था ।",
    "मोहन मुझ से बड़ा है और बहुत होशियार है ।",
    "आज मैं बिलकुल ठीक हूँ, लेकिन मोहन को ज़ुकाम है ।",
    "मुझ को बहुत अफ़सोस है ।"]},
  sisters: {title: "Two sisters", hi: [
    "सीता और कमला बहिनें हैं ।",
    "सीता कमला से बड़ी है, लेकिन कमला सीता से लंबी है ।",
    "अब सीता वाराणसी में है और कमला दिल्ली में ।",
    "कमला पहले लंदन में थी ।",
    "लंदन में मौसम बहुत ख़राब था और कमला वहाँ बिलकुल ख़ुश नहीं थी ।",
    "सीता को दिल्ली पसंद नहीं है, क्योंकि वहाँ बहुत प्रदूषण है ।",
    "कमला को तो दिल्ली बहुत पसंद है ।"]}
};
// the evidence: one passage line, or two joined in passage order
const ev = (p, lines, en) => ({say: lines.map(i => passages[p].hi[i]).join(" "), en});

const items = [
  // ---- A Monday at home
  ask("rd:0", "monday", "Why wasn't the narrator at college yesterday?", "He was ill", [
    ["His friend Mohan was ill", "मुझ को is “I” in a को construction, so the fever and the cold in the second sentence are the narrator's own."],
    ["It was Sunday", "सोमवार is “Monday”: कल सोमवार था, “yesterday was Monday”."],
    ["He had a cold, but no fever", "The second sentence names both: मुझ को बुख़ार था, “I had a fever”, and बहुत ज़ुकाम भी, “a bad cold too”."],
    ["He was at the market with his father", "The reason comes in the next sentence, and it is the narrator's own: मुझ को बुख़ार था, “I had a fever”."],
    ["He was at the office with his mother", "The reason comes in the next sentence, and it is the narrator's own: मुझ को बुख़ार था, “I had a fever”."]
  ], "The second sentence gives the reason: मुझ को बुख़ार था, “I had a fever”, and he had a bad cold too. With बुख़ार and ज़ुकाम the person who has them takes को, and था agrees with the illness.",
  ev("monday", [0, 1], "Yesterday[0] was[2] Monday[1], but[3] I[4] was[8] not[7] at[6] college[5]. I[9+10] had[12+17] a fever[11] and[13] {a bad}[14] cold[15] too[16].")),

  ask("rd:1", "monday", "During the day, who was at home with the narrator?", "No one", [
    ["His mother", "माँ दफ़्तर में थीं — his mother was at the office."],
    ["His father", "पिता जी बाज़ार में थे — his father was at the market."],
    ["His mother and father", "Both were out: माँ दफ़्तर में थीं और पिता जी बाज़ार में थे."],
    ["Mohan", "The narrator was एकदम अकेला, “all alone”, so no one was there, Mohan included."],
    ["His father and Mohan", "पिता जी बाज़ार में थे, and the narrator was एकदम अकेला, “all alone”."]
  ], "एकदम अकेला means “all alone”. The sentence before it sends both parents out of the house.",
  ev("monday", [2, 3], "Mother[0] was[3] at[2] the office[1] and[4] father[5+6] was[9] at[8] the market[7]. I[10] was[15] {all alone}[13+14] at[12] home[11].")),

  ask("rd:2", "monday", "How did the narrator's mother feel?", "Sorry that she wasn't at home", [
    ["Glad that she wasn't at home", "अफ़सोस means “regret, sorrow”, not gladness: माँ को बहुत अफ़सोस था."],
    ["Sorry that he wasn't at college", "What follows कि is what she was sorry about: वे घर पर नहीं थीं, “she was not at home”."],
    ["Sorry that she was at the market", "माँ दफ़्तर में थीं — she was at the office. It was the father who was at the market."],
    ["Sorry that Mohan was ill", "The कि clause is about the mother herself: वे घर पर नहीं थीं, “she was not at home”."],
    ["Angry that he wasn't at college", "The sentence says अफ़सोस, “sorrow”, and what follows कि is about her: वे घर पर नहीं थीं."]
  ], "माँ को अफ़सोस था means “mother was sorry”. कि introduces what she was sorry about. वे is the respectful plural for the mother, so the verb is थीं.",
  ev("monday", [4], "Mother[0+1] was[4] very[2] sorry[3] that[5] she[6] was[10] not[9] at[8] home[7].")),

  ask("rd:3", "monday", "Which of these is true of Mohan?", "He is older than the narrator, and very clever", [
    ["He is younger than the narrator", "से marks the one compared with: मोहन मुझ से बड़ा है means Mohan is older than “me”, the narrator."],
    ["He is the narrator's brother", "The narrator calls him मेरा दोस्त, “my friend”."],
    ["He was there in the morning", "रात को means “at night”."],
    ["He is not very clever", "There is no नहीं — बहुत होशियार है means “is very clever”."],
    ["He was at college with the narrator", "The narrator was not at college: मैं कालेज में नहीं था."]
  ], "In मोहन मुझ से बड़ा है, से marks the one compared with, so Mohan is the older. बड़ा said of a person means “older”.",
  ev("monday", [5, 6], "{At night}[0+1] my[2] friend[3] Mohan[4] was[6] here[5]. Mohan[7] is[11] older[10] than[9] me[8] and[12] is[15] very[13] clever[14].")),

  ask("rd:4", "monday", "How are the two friends today?", "The narrator is well, but Mohan has a cold", [
    ["Mohan is well, but the narrator has a cold", "It is the other way round: मैं बिलकुल ठीक हूँ is the narrator, and मोहन को ज़ुकाम है."],
    ["Both still have a cold", "The narrator says मैं बिलकुल ठीक हूँ, “I am perfectly well”."],
    ["Both are well", "लेकिन मोहन को ज़ुकाम है — “but Mohan has a cold”."],
    ["The narrator is well, but Mohan has a fever", "बुख़ार is “fever”, which the narrator had yesterday. Mohan has ज़ुकाम, “a cold”."],
    ["The narrator still has a fever, but Mohan is well", "आज मैं बिलकुल ठीक हूँ — today the narrator is perfectly well."]
  ], "आज means “today”. लेकिन turns from the narrator to Mohan, who now has the cold.",
  ev("monday", [7], "Today[0] I[1] am[4] {perfectly well}[2+3], but[5] Mohan[6+7] has[9] a cold[8].")),

  // ---- Two sisters
  ask("rd:5", "sisters", "Which of these is true of Sita?", "She is older than Kamla, but shorter", [
    ["She is younger than Kamla, and shorter", "से marks the one compared with: सीता कमला से बड़ी है means Sita is older than Kamla."],
    ["She is older than Kamla, and taller", "After लेकिन the sentence turns round: कमला सीता से लंबी है, Kamla is taller than Sita."],
    ["She is younger than Kamla, but taller", "Both halves are reversed. Sita is older, and कमला सीता से लंबी है makes Kamla the taller."],
    ["She is the same age as Kamla", "बड़ी with से is a comparison: Sita is older than Kamla."],
    ["She is Kamla's mother", "The first sentence says they are बहिनें, “sisters”."]
  ], "In X Y से बड़ी है, से marks the one compared with, so X is the older. Here that is Sita. लेकिन turns to the other comparison, where Kamla comes first: कमला सीता से लंबी है.",
  ev("sisters", [1], "Sita[0] is[4] older[3] than[2] Kamla[1], but[5] Kamla[6] is[10] taller[9] than[8] Sita[7].")),

  ask("rd:6", "sisters", "Where are the two sisters now?", "Sita is in Varanasi and Kamla is in Delhi", [
    ["Sita is in Delhi and Kamla is in Varanasi", "Each name comes just before its city: सीता वाराणसी में है और कमला दिल्ली में."],
    ["Sita is in Varanasi and Kamla is in London", "थी is the past, and पहले means “before”: London is where Kamla was. अब, “now”, she is in दिल्ली."],
    ["Both are in Delhi", "अब सीता वाराणसी में है — Sita is in Varanasi."],
    ["Both are in Varanasi", "The sentence ends कमला दिल्ली में — Kamla is in Delhi."],
    ["Sita is in London and Kamla is in Delhi", "London is not Sita's city at all. अब सीता वाराणसी में है."]
  ], "अब means “now”. In कमला दिल्ली में the verb है is left out, because the first half already has it.",
  ev("sisters", [2, 3], "Now[0] Sita[1] is[4] in[3] Varanasi[2] and[5] Kamla[6] in[8] Delhi[7]. Kamla[9] was[13] in[12] London[11] before[10].")),

  ask("rd:7", "sisters", "What was London like for Kamla?", "The weather was bad and she wasn't happy at all", [
    ["The weather was bad, but she was very happy", "नहीं makes it negative: बिलकुल ख़ुश नहीं थी, “was not at all happy”."],
    ["The weather was good and she was happy", "मौसम बहुत ख़राब था — the weather was very bad, and she was ख़ुश नहीं, “not happy”."],
    ["The weather was good, but she wasn't happy", "ख़राब means “bad”: मौसम बहुत ख़राब था."],
    ["The weather was bad, but she liked it there", "ख़ुश नहीं थी means she was “not happy” there."],
    ["The weather was bad, but she was a little happy", "बिलकुल with नहीं means “not at all”: बिलकुल ख़ुश नहीं थी."]
  ], "बिलकुल … नहीं means “not at all”. थी is the past for one woman, and था goes with मौसम, which is masculine.",
  ev("sisters", [4], "In[1] London[0] the weather[2] was[5] very[3] bad[4] and[6] Kamla[7] was[12] not[11] {at all}[9] happy[10] there[8].")),

  ask("rd:8", "sisters", "Why doesn't Sita like Delhi?", "There is a lot of pollution there", [
    ["The weather there is very bad", "That is said of London: लंदन में मौसम बहुत ख़राब था. After क्योंकि, Sita's reason is प्रदूषण, “pollution”."],
    ["Kamla isn't there", "Kamla is there now: अब … कमला दिल्ली में."],
    ["There is very little pollution there", "बहुत means “a lot”: बहुत प्रदूषण है."],
    ["She wasn't happy there before", "That is said of Kamla in London: कमला वहाँ बिलकुल ख़ुश नहीं थी."]
  ], "क्योंकि means “because”, and the reason follows it: वहाँ बहुत प्रदूषण है. With पसंद the person takes को, and नहीं makes it negative.",
  {...ev("sisters", [5], "Sita[0+1] {does not like}[3+4+5] Delhi[2], because[6] there[7] is[10] {a lot of}[8] pollution[9]."), few: true}),

  ask("rd:9", "sisters", "How does Kamla feel about Delhi?", "She likes it very much", [
    ["She doesn't like it either", "तो sets Kamla against Sita: कमला को तो दिल्ली बहुत पसंद है, “Kamla, though, likes Delhi very much”."],
    ["She doesn't like it, because of the pollution", "That is Sita's view: सीता को दिल्ली पसंद नहीं है."],
    ["She liked London more", "Kamla was बिलकुल ख़ुश नहीं, “not at all happy”, in London."],
    ["She likes it a little", "बहुत means “very much”: बहुत पसंद है."],
    ["She has never been there", "अब … कमला दिल्ली में — Kamla is in Delhi now."]
  ], "तो after a word sets it against something else. कमला को तो means “Kamla, for her part” and contrasts her with Sita, who does not like Delhi.",
  ev("sisters", [5, 6], "Sita[0+1] {does not like}[3+4+5] Delhi[2], because[6] there[7] is[10] {a lot of}[8] pollution[9]. Kamla[11+12], though[13], likes[16+17] Delhi[14] {very much}[15].")),
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
