"use strict";
// Unit 5: reading passages and their questions, composed from forms taught by the end of Unit 5 (commands, का,
// को with objects, मुझे and the like). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  note: {title: "A note on the table", hi: [
    "बेटा, आज मैं दफ़्तर में हूँ और पापा बाज़ार में हैं ।",
    "दादी को दूध दो ।",
    "कुत्ते को खाना खिलाओ, लेकिन उसे दूध मत दो ।",
    "मेरी चाबी मेज़ पर है ।",
    "रात को धोबी को पैसे देना ।",
    "पैसे मेरी अलमारी में हैं ।",
    "और पापा की सिग्रेट मत छूना !"]},
  sharma: {title: "Whose is it?", hi: [
    "यह बड़ा मकान श्री शर्मा का है ।",
    "लाल गाड़ी उनकी है, लेकिन काली गाड़ी उनके बेटे की है ।",
    "उनकी बेटी का नाम संगीता है ।",
    "सफ़ेद कुत्ता संगीता का है ।",
    "शर्मा जी के नौकर का नाम राज है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- A note on the table
  ask("rd:0", "note", "Where are Mother and Papa today?", "Mother is at the office, Papa at the market", [
    ["Mother is at the market, Papa at the office", "It is the other way round: मैं दफ़्तर में हूँ is the mother writing, and पापा बाज़ार में हैं."],
    ["Both are at the office", "पापा बाज़ार में हैं — Papa is at the market."],
    ["Both are at home", "मैं दफ़्तर में हूँ और पापा बाज़ार में हैं — both are out."],
    ["Mother is at home, Papa at the market", "The writer says मैं दफ़्तर में हूँ, “I am at the office”."],
    ["Both are at the market", "The writer, the mother, says मैं दफ़्तर में हूँ."]
  ], "The note is written by the mother to her son, बेटा. मैं is the mother and पापा is his father.",
  ev("note", [0], "Son[0], today[1] I[2] am[5] at[4] the office[3] and[6] Papa[7] is[10] at[9] the market[8].")),

  ask("rd:1", "note", "What should the son give the dog?", "Food, but no milk", [
    ["Milk, but no food", "It is the other way round: खाना खिलाओ, “feed it”, and उसे दूध मत दो, “don't give it milk”."],
    ["Milk and food", "मत makes the command negative: उसे दूध मत दो, “don't give it milk”."],
    ["Nothing at all", "कुत्ते को खाना खिलाओ — “feed the dog”."],
    ["Only milk", "Milk is for दादी, “grandmother”. The dog gets खाना, “food”, and उसे दूध मत दो."],
    ["Grandmother's milk", "दादी को दूध दो is about grandmother. For the dog, उसे दूध मत दो."]
  ], "को marks who gets something: दादी को, कुत्ते को. मत before the verb makes a command negative: दूध मत दो, “don't give milk”.",
  ev("note", [1, 2], "Give[3] Grandmother[0+1] milk[2].", "Feed[2+3] the dog[0+1], but[4] {don't}[7] give[8] it[5] milk[6].")),

  ask("rd:2", "note", "Where are the key and the money?", "The key is on the table, the money in Mother's cupboard", [
    ["The key is in the cupboard, the money on the table", "It is the other way round: मेरी चाबी मेज़ पर है, and पैसे मेरी अलमारी में हैं."],
    ["Both are on the table", "पैसे मेरी अलमारी में हैं — the money is in the cupboard."],
    ["Both are in the cupboard", "मेरी चाबी मेज़ पर है — the key is on the table."],
    ["The key is on the table, the money with the dhobi", "The money is for the dhobi tonight, but now पैसे मेरी अलमारी में हैं."],
    ["The key is on the table, the money in Papa's cupboard", "मेरी अलमारी is “my cupboard”, the mother's, since she is writing."]
  ], "मेरी agrees with चाबी and अलमारी, which are feminine, and means the writer's, the mother's. पर is “on” and में “in”.",
  ev("note", [3, 5], "My[0] key[1] is[4] on[3] the table[2].", "The money[0] is[4] in[3] my[1] cupboard[2].")),

  ask("rd:3", "note", "What must the son not do?", "Touch Papa's cigarettes", [
    ["Give Grandmother milk", "दादी को दूध दो is a command to do it, with no मत."],
    ["Feed the dog", "कुत्ते को खाना खिलाओ is a command to do it, with no मत."],
    ["Pay the dhobi", "रात को धोबी को पैसे देना is a command to do it, for tonight."]
  ], "मत छूना is a negative command: “don't touch”. The infinitive छूना used as a command is a request for later, and पापा की agrees with सिग्रेट, which is feminine.",
  {...ev("note", [6], "And[0] {don't}[4] touch[5] Papa's[1+2] cigarettes[3]!"), few: true}),

  // ---- Whose is it?
  ask("rd:4", "sharma", "Whose is the black car?", "Mr Sharma's son's", [
    ["Mr Sharma's", "लाल गाड़ी उनकी है — Mr Sharma's car is the red one."],
    ["Mr Sharma's daughter's", "काली गाड़ी उनके बेटे की है — बेटा means “son”, not daughter."],
    ["Sangita's", "काली गाड़ी उनके बेटे की है, “his son's”."],
    ["Raj's", "काली गाड़ी उनके बेटे की है, “his son's”."],
    ["Both Mr Sharma's and his son's", "लेकिन sets the two cars apart: the red one is his, the black one his son's."]
  ], "In उनके बेटे की, बेटा is oblique, बेटे, before की. की agrees with गाड़ी, which is feminine.",
  ev("sharma", [1], "The red[0] car[1] is[3] his[2], but[4] the black[5] car[6] is[10] his[7] son's[8+9].")),

  ask("rd:5", "sharma", "Who is Sangita?", "Mr Sharma's daughter, who owns the white dog", [
    ["Mr Sharma's daughter, who owns the black car", "The black car is the son's: काली गाड़ी उनके बेटे की है."],
    ["Mr Sharma's wife, who owns the white dog", "उनकी बेटी means “his daughter”."],
    ["Mr Sharma's son's daughter", "उनकी बेटी is Mr Sharma's own daughter."],
    ["Mr Sharma's daughter, who owns the red car", "लाल गाड़ी उनकी है — the red car is Mr Sharma's."],
    ["The servant, who owns the white dog", "उनकी बेटी का नाम संगीता है — she is the daughter."]
  ], "उनकी बेटी का नाम संगीता है means “his daughter's name is Sangita”. In सफ़ेद कुत्ता संगीता का है, का agrees with कुत्ता.",
  ev("sharma", [2, 3], "His[0] daughter's[1+2] name[3] is[5] Sangita[4].", "The white[0] dog[1] is[4] Sangita's[2+3].")),

  ask("rd:6", "sharma", "Who is Raj?", "Mr Sharma's servant", [
    ["Mr Sharma's son", "नौकर means “servant”: शर्मा जी के नौकर का नाम राज है."],
    ["The owner of the black car", "The black car is उनके बेटे की, “his son's”, not the servant's."],
    ["The owner of the big house", "यह बड़ा मकान श्री शर्मा का है — the house is Mr Sharma's."],
    ["The owner of the white dog", "सफ़ेद कुत्ता संगीता का है — the dog is Sangita's."]
  ], "शर्मा जी के नौकर का नाम is “Mr Sharma's servant's name”. के is used because नौकर is followed by का, and the second का agrees with नाम.",
  {...ev("sharma", [4], "{Mr Sharma's}[0+1+2] servant's[3+4] name[5] is[7] Raj[6]."), few: true})
];

module.exports = {passages, items, test: 3, forms: {"उनकी": "unkī"}, fake: {}, later: {}};
