"use strict";
// Unit 13: reading passages and their questions, composed from forms taught by the end of Unit 13 (जब … तब, जो,
// infinitive + चाहिए and पड़ना, मिलना, लगना). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  brother: {title: "My brother in Allahabad", hi: [
    "जब से मेरा भाई इलाहाबाद गया है, तब से वह बहुत परेशान है ।",
    "उसे वहाँ बिलकुल अच्छा नहीं लगता ।",
    "उसे हर रोज़ दफ़्तर पहुँचने में दो घंटे लगते हैं ।",
    "उसे बस से जाना पड़ता है, क्योंकि उसके पास गाड़ी नहीं है ।",
    "जब बारिश होती है, तब उसे और भी देर लगती है ।",
    "मैंने उस से कहा कि उसे एक साइकिल ख़रीदनी चाहिए ।",
    "लेकिन वह कहता है कि अगले महीने वह दिल्ली लौट आएगा ।"]},
  prakash: {title: "A meeting in the market", hi: [
    "कल बाज़ार में मुझे एक आदमी मिला जो मेरे स्कूल में पढ़ता था ।",
    "उसका नाम प्रकाश है ।",
    "जिस लड़की से उसकी शादी हुई, वह मेरी सहेली की बहिन है ।",
    "प्रकाश ने मुझसे कहा कि मुझे उनके घर आना चाहिए ।",
    "अगले शनिवार को मैं उन से मिलने जाऊँगी ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- My brother in Allahabad
  ask("rd:0", "brother", "How has the narrator's brother felt since he went to Allahabad?", "Very unhappy: he doesn't like it there at all", [
    ["Very happy: he likes it there a lot", "नहीं makes it negative: उसे वहाँ बिलकुल अच्छा नहीं लगता."],
    ["Unhappy, though he likes the city", "उसे वहाँ बिलकुल अच्छा नहीं लगता — he doesn't like it at all."],
    ["He was unhappy before, but is fine now", "जब से … तब से means “ever since”: the trouble began when he went there."],
    ["Happy, but very busy", "वह बहुत परेशान है — he is very troubled."],
    ["He hasn't gone there yet", "गया है is the perfect, “has gone”: he is already there."]
  ], "जब से … तब से is “ever since … since then”. X को अच्छा लगना is “X likes”, and नहीं with बिलकुल makes it “not at all”.",
  ev("brother", [0, 1], "{Ever since}[0+1] my[2] brother[3] {has gone}[5+6] to Allahabad[4], {since then}[7+8] he[9] is[12] very[10] troubled[11].", "He[0] {doesn't like}[3+4+5] it there[1] {at all}[2].")),

  ask("rd:1", "brother", "How does he get to work, and how long does it take?", "By bus, and it takes two hours every day", [
    ["By car, and it takes two hours every day", "उसके पास गाड़ी नहीं है — he has no car."],
    ["By bus, and it takes one hour every day", "दो घंटे means “two hours”."],
    ["By bicycle, and it takes two hours every day", "He goes बस से, “by bus”. The bicycle is only the narrator's advice."],
    ["By bus, and it is quicker when it rains", "और भी देर लगती है means it takes even longer when it rains."],
    ["On foot, because the office is near", "उसे बस से जाना पड़ता है — he has to take the bus, and it takes दो घंटे."]
  ], "पहुँचने में दो घंटे लगते हैं is “it takes two hours to get there”: लगना agrees with the time. जाना पड़ता है means “has to go”.",
  ev("brother", [2, 3], "{Every day}[1+2] it takes[8+9] him[0] two[6] hours[7] {to get}[4+5] to the office[3].", "He[0] {has to}[4+5] go[3] by[2] bus[1], because[6] he[7] has[8+11] no[10] car[9].")),

  ask("rd:2", "brother", "What does the narrator advise, and what does the brother say?", "To buy a bicycle, but the brother says he'll come back to Delhi next month", [
    ["To buy a car, but the brother says he'll come back to Delhi", "साइकिल means “bicycle”: एक साइकिल ख़रीदनी चाहिए."],
    ["To come back to Delhi, and the brother agrees", "The advice is एक साइकिल ख़रीदनी चाहिए. Coming back is the brother's own plan."],
    ["To buy a bicycle, and the brother says he'll buy one next month", "अगले महीने वह दिल्ली लौट आएगा — next month he'll come back to Delhi."],
    ["To buy a bicycle, but the brother says he'll stay in Allahabad", "वह दिल्ली लौट आएगा — he'll come back to Delhi."],
    ["To buy a bicycle, but the brother says he'll come back next year", "अगले महीने means “next month”."]
  ], "उसे … ख़रीदनी चाहिए is “he should buy”: the infinitive agrees with साइकिल, which is feminine. लौट आएगा is “will come back”.",
  ev("brother", [5, 6], "I[0] told[3] him[1+2] that[4] he[5] should[9] buy[8] a[6] bicycle[7].", "But[0] he[1] says[2+3] that[4] {next month}[5+6] he[7] {will come back}[9+10] to Delhi[8].")),

  // ---- A meeting in the market
  ask("rd:3", "prakash", "Whom did the narrator meet, and how?", "By chance, a man who used to study at her school", [
    ["By arrangement, a man who used to study at her school", "मुझे … मिला means a chance meeting. A planned one would be से मिलना."],
    ["By chance, a man who teaches at her school", "पढ़ता था means “used to study”."],
    ["By chance, her friend's sister", "मुझे एक आदमी मिला — it was a man."],
    ["By chance, a man she had never seen before", "जो मेरे स्कूल में पढ़ता था — he went to her school."],
    ["By chance, a man who now studies at her school", "था makes it the past: पढ़ता था, “used to study”."]
  ], "X को Y मिलना is “X comes across Y” by chance. जो introduces “who”: जो मेरे स्कूल में पढ़ता था.",
  ev("prakash", [0], "Yesterday[0] in[2] the market[1] I[3] met[6] a[4] man[5] who[7] {used to study}[11+12] at[10] my[8] school[9].")),

  ask("rd:4", "prakash", "Who is Prakash's wife?", "The sister of the narrator's friend", [
    ["The narrator's friend", "मेरी सहेली की बहिन is “my friend's sister”."],
    ["The narrator's sister", "मेरी सहेली की बहिन is her friend's sister, not her own."],
    ["Prakash's own sister", "जिस लड़की से उसकी शादी हुई is the girl he married."],
    ["Prakash's friend's sister", "मेरी सहेली is the narrator's friend: मेरी, “my”."],
    ["The narrator herself", "वह मेरी सहेली की बहिन है — she is someone else, her friend's sister."]
  ], "जिस लड़की से … वह … is “the girl whom …, she …”: जिस is the oblique of जो, before से.",
  ev("prakash", [2], "The girl[1] whom[0] he[3] married[2+4+5], she[6] is[11] my[7] friend's[8+9] sister[10].")),

  ask("rd:5", "prakash", "What will the narrator do next Saturday, and why?", "Visit Prakash and his wife, because he asked her to come", [
    ["Run into Prakash at the market again", "उन से मिलने जाऊँगी is a planned visit, with से."],
    ["Prakash and his wife will visit her", "मैं … मिलने जाऊँगी — she will go to them."],
    ["Visit them next Sunday", "शनिवार means “Saturday”."],
    ["Visit Prakash and his wife, because her friend asked her to", "It was प्रकाश ने मुझसे कहा — Prakash asked her."],
    ["Visit Prakash at his school", "मुझे उनके घर आना चाहिए — he asked her to their home."]
  ], "आना चाहिए is “should come”. X से मिलना is a planned meeting, and मिलने जाऊँगी is “will go to meet”.",
  ev("prakash", [3, 4], "Prakash[0+1] told[3] me[2] that[4] I[5] should[9] come[8] to their[6] home[7].", "{Next Saturday}[0+1+2] I[3] {will go}[7] to meet[6] them[4+5]."))
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
