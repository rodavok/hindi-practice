"use strict";
// Appendix B (unit 20): reading passages and their questions, composed from Units 1–5 and the appendix's days, months,
// seasons and times. See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  birthday: {title: "A birthday on Wednesday", hi: [
    "आज सोमवार है, पहली जून ।",
    "परसों मेरे भाई का जन्मदिन है ।",
    "शाम को साढ़े छह बजे उनके घर पर खाना है ।",
    "लेकिन बुधवार को मेरी हिन्दी की क्लास पाँच बजे से सात बजे तक है ।",
    "भाई को यह बात मालूम नहीं है ।"]},
  delhi: {title: "The year in Delhi", hi: [
    "दिल्ली में मई और जून के महीने बहुत गरम हैं ।",
    "जुलाई और अगस्त वर्षा के महीने हैं ।",
    "जाड़ों में, दिसंबर और जनवरी में, यहाँ बहुत सर्दी है ।",
    "मेरी बहिन को गर्मी पसंद नहीं है ।",
    "उसे जाड़ा बहुत पसंद है, क्योंकि जाड़ों में यहाँ मौसम बहुत अच्छा है ।",
    "लेकिन मुझे जाड़ा पसंद नहीं है, क्योंकि मुझे सर्दी बिलकुल पसंद नहीं है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- A birthday on Wednesday
  ask("rd:0", "birthday", "On what day and date is the brother's birthday?", "Wednesday, the 3rd of June", [
    ["Monday, the 1st of June", "That is today — आज सोमवार है, पहली जून."],
    ["Tuesday, the 2nd of June", "परसों is two days away, not one."],
    ["Wednesday, the 3rd of July", "जून is June."],
    ["Saturday, the 3rd of June", "Two days after Monday is Wednesday, बुधवार."],
    ["Saturday, the 30th of May", "With है, परसों looks ahead, not back."]
  ], "With है, परसों is “the day after tomorrow”. Two days after Monday the 1st is Wednesday the 3rd.",
  ev("birthday", [0, 1], "Today[0] is[2] Monday[1], {the first}[3] of June[4].", "{The day after tomorrow}[0] is[5] my[1] brother's[2+3] birthday[4].")),

  ask("rd:1", "birthday", "What is the problem on the evening of the birthday?", "The narrator's class runs until seven, but the meal is at half past six", [
    ["The class starts at half past six", "The class is पाँच बजे से, from five."],
    ["The meal is at seven", "साढ़े छह is half past six."],
    ["The class is on Thursday", "बुधवार is Wednesday, the day of the birthday."],
    ["The meal is at the narrator's own house", "उनके घर पर is at the brother's house."],
    ["The class runs until eight", "सात बजे तक is until seven."]
  ], "The meal is साढ़े छह बजे, at half past six, but on Wednesday the class is पाँच बजे से सात बजे तक, from five until seven.",
  ev("birthday", [2, 3], "There is[9] a meal[8] at[7] his[5] house[6] at {half past}[2] six[3+4] in the evening[0+1].", "But[0] on[2] Wednesday[1] my[3] Hindi[4+5] class[6] is[13] from[9] five[7+8] until[12] seven[10+11].")),

  ask("rd:2", "birthday", "Does the brother know about the class?", "No", [
    ["Yes, he knows about it", "भाई को यह बात मालूम नहीं है — he doesn't know."],
    ["He knows, and so the meal is at seven", "The meal is at साढ़े छह, half past six."]
  ], "With मालूम the person who knows takes को, and नहीं makes it “doesn't know”.",
  Object.assign(ev("birthday", [4], "{The brother}[0+1] {doesn't}[5] know[4+6] this[2+3]."), {few: true})),

  // ---- The year in Delhi
  ask("rd:3", "delhi", "Which months are the rains in Delhi?", "July and August", [
    ["May and June", "जुलाई और अगस्त वर्षा के महीने हैं — the rains are July and August."],
    ["December and January", "जुलाई और अगस्त वर्षा के महीने हैं — the rains are July and August."],
    ["June and July", "जुलाई और अगस्त वर्षा के महीने हैं — the rains are July and August."],
    ["August and September", "The rains are जुलाई और अगस्त, July and August."],
    ["January and February", "जुलाई और अगस्त वर्षा के महीने हैं — the rains are July and August."]
  ], "वर्षा is “the rains”. जुलाई और अगस्त वर्षा के महीने हैं.",
  ev("delhi", [1], "July[0] and[1] August[2] are[6] the months[5] of[4] the rains[3].")),

  ask("rd:4", "delhi", "Who likes the winter, and why?", "The sister, because the weather is very good then", [
    ["The narrator, because the weather is very good then", "मुझे जाड़ा पसंद नहीं है — the narrator does not like it."],
    ["The sister, because it is very hot then", "जाड़ों में यहाँ बहुत सर्दी है — it is very cold then."],
    ["The sister, because of the rains", "The rains are in July and August, not in winter."],
    ["Both of them", "मुझे जाड़ा पसंद नहीं है — the narrator does not like it."],
    ["Neither of them", "उसे जाड़ा बहुत पसंद है — the sister likes it very much."]
  ], "उसे, the sister, likes the winter, क्योंकि, because, the weather is very good then.",
  ev("delhi", [4], "She[0] likes[3+4] winter[1] {very much}[2], because[5] in[7] winter[6] the weather[9] here[8] is[12] very[10] good[11].")),

  ask("rd:5", "delhi", "Is Delhi cold in May?", "No, May is one of the very hot months", [
    ["Yes, May is very cold", "मई और जून के महीने बहुत गरम हैं — May and June are very hot."],
    ["Yes, May is in the winter", "The winter is दिसंबर और जनवरी, December and January."],
    ["No, but it rains all through May", "The rains are जुलाई और अगस्त, July and August."]
  ], "गरम is “hot”. मई और जून के महीने बहुत गरम हैं.",
  Object.assign(ev("delhi", [0], "In[1] Delhi[0] the months[6] of[5] May[2] and[3] June[4] are[9] very[7] hot[8]."), {few: true}))
];

module.exports = {passages, items};
