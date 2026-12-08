"use strict";
// Unit 8: reading passages and their questions, composed from forms taught by the end of Unit 8 (continuous tenses,
// के पास and का for “have”, oblique time phrases, dates). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  saturday: {title: "Saturday morning", hi: [
    "आज शनिवार है ।",
    "पिता जी बग़ीचे में अख़बार पढ़ रहे हैं ।",
    "माँ रसोईघर में सब्ज़ी बना रही हैं ।",
    "मेरी छोटी बहिन अभी सो रही है, क्योंकि उस को बुख़ार है ।",
    "मेरे भाई के पास नई साइकिल है और वह गली में उसे चला रहा है ।",
    "मैं अपने कमरे में यह कहानी लिख रहा हूँ ।"]},
  sita: {title: "Sita's birthday", hi: [
    "सीता की दो बहिनें और एक भाई है ।",
    "उसका भाई मोहन अस्पताल में डाक्टर है ।",
    "मोहन के पास बहुत पैसे हैं, लेकिन उसके पास बिलकुल समय नहीं है ।",
    "सीता के पास बहुत समय है, लेकिन पैसे नहीं हैं ।",
    "अगले महीने पाँच जून को सीता का जन्मदिन है ।",
    "उस दिन मोहन सीता के साथ आगरा जा रहा है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Saturday morning
  ask("rd:0", "saturday", "What are the parents doing?", "Father is reading the paper in the garden, Mother is cooking in the kitchen", [
    ["Mother is reading the paper in the garden, Father is cooking in the kitchen", "It is the other way round: पिता जी … अख़बार पढ़ रहे हैं, and माँ … सब्ज़ी बना रही हैं."],
    ["Father is reading the paper in the kitchen, Mother is cooking in the garden", "The places are swapped: पिता जी बग़ीचे में, माँ रसोईघर में."],
    ["Both are in the garden", "माँ रसोईघर में … बना रही हैं — Mother is in the kitchen."],
    ["Father is writing a story in the garden", "पढ़ रहे हैं means “is reading”, and what he reads is अख़बार, “the paper”."],
    ["Both are still asleep", "पढ़ रहे हैं and बना रही हैं — both are busy. The one asleep is the little sister."]
  ], "पढ़ रहे हैं and बना रही हैं are the present continuous, “is reading”, “is making”. सब्ज़ी बनाना is “to cook vegetables”.",
  ev("saturday", [1, 2], "Father[0+1] {is reading}[5+6+7] the paper[4] in[3] the garden[2].", "Mother[0] {is cooking}[3+4+5+6] in[2] the kitchen[1].")),

  ask("rd:1", "saturday", "Which of these is true of the narrator's sister?", "She is the younger one, and she is asleep because she has a fever", [
    ["She is the older one, and she is asleep because she has a fever", "छोटी बहिन means “younger sister”."],
    ["She is the younger one, and she is out in the garden", "अभी सो रही है — she is asleep now."],
    ["She is the younger one, and she is asleep because it is Saturday", "The reason comes after क्योंकि — उस को बुख़ार है, “she has a fever”."],
    ["She is the younger one, and she is awake but ill", "सो रही है means “is sleeping”."],
    ["She is the younger one, and she is helping Mother in the kitchen", "मेरी छोटी बहिन अभी सो रही है — she is asleep."]
  ], "सो रही है is “is sleeping”, feminine for the sister. With an illness the person takes को — उस को बुख़ार है.",
  ev("saturday", [3], "My[0] younger[1] sister[2] {is sleeping}[4+5+6] now[3], because[7] she[8+9] has[11] a fever[10].")),

  ask("rd:2", "saturday", "What does the narrator's brother have, and what is he doing with it?", "A new bicycle, which he is riding in the lane", [
    ["An old bicycle, which he is riding in the lane", "नई means “new”: नई साइकिल."],
    ["A new car, which he is driving in the lane", "साइकिल means “bicycle”."],
    ["A new bicycle, which he is riding in the garden", "गली means “lane”. The garden is where Father is reading."],
    ["A new bicycle, which his sister is riding", "वह … चला रहा है is masculine, so the brother is riding it. The sister is asleep."],
    ["A new bicycle, which he is cleaning in the lane", "चला रहा है means “is riding”, not cleaning."]
  ], "X के पास is “X has” for things one carries or uses. चलाना means “to ride, drive”, and उसे is the bicycle.",
  ev("saturday", [4], "My[0] brother[1] has[2+3+6] a new[4] bicycle[5] and[7] he[8] {is riding}[12+13+14] it[11] in[10] the lane[9].")),

  ask("rd:3", "saturday", "What is the narrator doing, and where?", "Writing this story in his room", [
    ["Reading the paper in his room", "Father is the one reading अख़बार. The narrator says यह कहानी लिख रहा हूँ."],
    ["Writing a letter in his room", "कहानी means “story”: यह कहानी."],
    ["Writing this story in the garden", "अपने कमरे में means “in my own room”."],
    ["Sleeping in his room", "It is the little sister who is asleep. The narrator लिख रहा है, “is writing”."],
    ["Riding his bicycle in the lane", "That is मेरे भाई, “my brother”."]
  ], "लिख रहा हूँ is “am writing”, masculine for the narrator. अपने means “my own” and agrees with कमरे.",
  ev("saturday", [5], "I[0] {am writing}[6+7+8] this[4] story[5] in[3] my[1] room[2].")),

  // ---- Sita's birthday
  ask("rd:4", "sita", "How many brothers and sisters does Sita have?", "Two sisters and one brother", [
    ["One sister and two brothers", "दो बहिनें is “two sisters” and एक भाई “one brother”."],
    ["Two sisters and no brother", "और एक भाई है — “and one brother”."],
    ["Three sisters", "दो बहिनें means “two sisters”."],
    ["Two brothers", "There is only एक भाई, “one brother”."],
    ["One sister and one brother", "बहिनें is the plural: दो बहिनें, “two sisters”."]
  ], "With relatives “have” is X का, की, के — सीता की agrees with बहिनें, which is feminine. The verb agrees with the nearer item, एक भाई, so it is है.",
  ev("sita", [0], "Sita[0+1] has[7] two[2] sisters[3] and[4] one[5] brother[6].")),

  ask("rd:5", "sita", "How are Mohan and Sita different?", "Mohan has money but no time, Sita has time but no money", [
    ["Mohan has time but no money, Sita has money but no time", "It is the other way round: मोहन के पास बहुत पैसे हैं, and सीता के पास बहुत समय है."],
    ["Both have a lot of money", "सीता के पास … पैसे नहीं हैं — Sita has no money."],
    ["Both have a lot of time", "उसके पास बिलकुल समय नहीं है — Mohan has no time at all."],
    ["Mohan has time and money, Sita has neither", "Mohan has बिलकुल समय नहीं, “no time at all”, and Sita has बहुत समय."],
    ["Mohan has money and time, Sita has only time", "उसके पास बिलकुल समय नहीं है — Mohan has no time."]
  ], "X के पास is “X has” for money and time. लेकिन sets each person's riches against what they lack.",
  ev("sita", [2, 3], "Mohan[0] has[1+2+5] a lot of[3] money[4], but[6] he[7] has[8+12] no[11] time[10] {at all}[9].", "Sita[0] has[1+2+5] a lot of[3] time[4], but[6] {she has}[9] no[8] money[7].")),

  ask("rd:6", "sita", "What is happening on 5 June?", "It is Sita's birthday, and Mohan is going to Agra with her", [
    ["It is Mohan's birthday, and Sita is going to Agra with him", "सीता का जन्मदिन means “Sita's birthday”."],
    ["It is Sita's birthday, and she is going to Agra alone", "मोहन सीता के साथ … जा रहा है — Mohan is going with her."],
    ["It is Sita's birthday, and Mohan is working at the hospital", "उस दिन, “that day”, मोहन … आगरा जा रहा है — he is going to Agra."],
    ["It was Sita's birthday last month", "अगले महीने means “next month”, not last month, which would be पिछले महीने."],
    ["It is Sita's birthday, and Mohan is going to Agra without her", "के साथ means “with”: सीता के साथ."]
  ], "अगले महीने is “next month”, with no postposition. जा रहा है is the continuous used for a planned journey.",
  ev("sita", [4, 5], "{Next month}[0+1] on[4] {5 June}[2+3] {it is}[8] Sita's[5+6] birthday[7].", "{That day}[0+1] Mohan[2] {is going}[7+8+9] to Agra[6] with[4+5] Sita[3]."))
];

module.exports = {passages, items, test: 3, forms: {"सो": "so"}, fake: {}, later: {}};
