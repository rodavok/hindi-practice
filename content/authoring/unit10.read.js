"use strict";
// Unit 10: reading passages and their questions, composed from forms taught by the end of Unit 10 (the subjunctive,
// चाहना, अगर … तो, -वाला). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  suhas: {title: "London or home?", hi: [
    "सुहास लंदन जाना चाहता है ।",
    "उसके पिता जी चाहते हैं कि वह भारत में ही रहे ।",
    "पिता जी कहते हैं कि अगर सुहास लंदन जाएगा, तो घर पर कोई मदद करनेवाला नहीं होगा ।",
    "सुहास की माँ कहती हैं कि शायद लंदन में उसे अच्छा काम मिले ।",
    "सुहास को पता नहीं है कि वह क्या करे ।"]},
  milk: {title: "The milkman", hi: [
    "हमारा दूधवाला हर सुबह छह बजे आता है ।",
    "अगर वह देर से आता है, तो माँ को बहुत गुस्सा आता है ।",
    "कल वह नहीं आएगा, क्योंकि उसकी गाय बीमार है ।",
    "माँ चाहती हैं कि मैं सुबह बाज़ार से दूध लाऊँ ।",
    "अगर दुकान बंद होगी, तो मैं नीचेवाले पड़ोसी से थोड़ा दूध लूँगा ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- London or home?
  ask("rd:0", "suhas", "Who wants what?", "Suhas wants to go to London, his father wants him to stay in India", [
    ["His father wants to go to London, Suhas wants to stay in India", "It is the other way round: सुहास लंदन जाना चाहता है, and his father wants कि वह भारत में ही रहे."],
    ["Both want Suhas to go to London", "उसके पिता जी चाहते हैं कि वह भारत में ही रहे — his father wants him to stay."],
    ["Both want Suhas to stay in India", "सुहास लंदन जाना चाहता है — Suhas wants to go."],
    ["Suhas wants to go to London, and his father wants to go with him", "वह भारत में ही रहे is “that he should stay in India”."],
    ["Suhas wants his father to go to London", "जाना चाहता है with no कि means Suhas wants to go himself."]
  ], "When the subject wants to do something himself, चाहना takes the infinitive: जाना चाहता है. When he wants someone else to do it, चाहना takes कि and the subjunctive: चाहते हैं कि वह … रहे. ही after भारत में means “right here in India”.",
  ev("suhas", [0, 1], "Suhas[0] wants[3+4] {to go}[2] to London[1].", "His[0] father[1+2] wants[3+4] him[6] to stay[10] in[8] India[7] itself[9].")),

  ask("rd:1", "suhas", "What is Suhas's father afraid of?", "If Suhas goes, there will be nobody at home to help", [
    ["If Suhas stays, there will be nobody at home to help", "The अगर clause is about going: अगर सुहास लंदन जाएगा."],
    ["If Suhas goes, he won't find any work", "The father's worry comes after तो — घर पर कोई मदद करनेवाला नहीं होगा."],
    ["If Suhas goes, someone else will help at home", "कोई … नहीं means “nobody”: कोई मदद करनेवाला नहीं होगा."]
  ], "अगर … तो is “if … then”. मदद करनेवाला means “someone to help”, and कोई … नहीं “nobody”.",
  {...ev("suhas", [2], "Father[0+1] says[2+3] that[4] if[5] Suhas[6] {goes}[8] to London[7], then[9] {there will be}[16] no[15] one[12] at[11] home[10] {to help}[13+14]."), few: true}),

  ask("rd:2", "suhas", "What does Suhas's mother think?", "That perhaps he will find good work in London", [
    ["That he will certainly find good work in London", "शायद means “perhaps”, and मिले, the subjunctive, leaves it uncertain."],
    ["That he will find good work in India", "लंदन में means “in London”."],
    ["That he should stay in India", "That is the father's wish. The mother speaks of work लंदन में, “in London”."],
    ["That he won't find any work in London", "There is no नहीं — शायद लंदन में उसे अच्छा काम मिले."],
    ["That his father will find work in London", "उसे is Suhas: उसे अच्छा काम मिले, “he may find good work”."]
  ], "शायद with the subjunctive, here मिले, says something may happen. उसे … काम मिले is “he may get work”.",
  ev("suhas", [3], "Suhas's[0+1] mother[2] says[3+4] that[5] perhaps[6] in[8] London[7] he[9] {may find}[12] good[10] work[11].")),

  ask("rd:3", "suhas", "And Suhas himself?", "He doesn't know what to do", [
    ["He has decided to stay in India", "सुहास को पता नहीं है कि वह क्या करे — he doesn't know what to do."],
    ["He has decided to go to London", "सुहास को पता नहीं है — he doesn't know yet."],
    ["He knows exactly what to do", "नहीं makes it negative: पता नहीं है, “doesn't know”."],
    ["He no longer wants to go", "Nothing takes back the first sentence: सुहास लंदन जाना चाहता है. He just doesn't know what to do."],
    ["He wants his mother to decide", "The passage says only सुहास को पता नहीं है कि वह क्या करे."]
  ], "X को पता है means “X knows”, and नहीं makes it negative. क्या करे uses the subjunctive for a question of what to do.",
  ev("suhas", [4], "Suhas[0+1] {doesn't know}[2+3+4] what[5+7] he[6] {should do}[8].")),

  // ---- The milkman
  ask("rd:4", "milk", "What happens if the milkman comes late?", "Mother gets very angry", [
    ["Mother doesn't mind", "बहुत गुस्सा आता है — she gets very angry."],
    ["The milkman gets angry", "माँ को … गुस्सा आता है — it is Mother who gets angry."],
    ["Mother goes to the market for milk", "The तो clause says माँ को बहुत गुस्सा आता है. The market comes in tomorrow's plan."],
    ["Mother gets a little angry", "बहुत means “very”: बहुत गुस्सा."],
    ["The narrator gets milk from the neighbour", "Here the तो clause is about Mother's anger: माँ को बहुत गुस्सा आता है."]
  ], "X को गुस्सा आता है means “X gets angry”. अगर with the imperfective, आता है, states what always happens.",
  ev("milk", [1], "If[0] he[1] comes[4+5] late[2+3], then[6] Mother[7+8] gets[11+12] very[9] angry[10].")),

  ask("rd:5", "milk", "Why won't the milkman come tomorrow?", "His cow is ill", [
    ["He is ill", "उसकी गाय बीमार है — it is his cow that is ill."],
    ["Mother is angry with him", "The reason comes after क्योंकि — उसकी गाय बीमार है."],
    ["The shop is closed", "The closed shop is only a maybe, in the narrator's plan. The milkman's reason is उसकी गाय बीमार है."],
    ["He always comes late", "The reason after क्योंकि is उसकी गाय बीमार है, “his cow is ill”."],
    ["His neighbour's cow is ill", "उसकी गाय means “his cow”."]
  ], "कल with the future, आएगा, means “tomorrow”. क्योंकि gives the reason.",
  ev("milk", [2], "Tomorrow[0] he[1] {will not}[2] come[3], because[4] his[5] cow[6] is[8] ill[7].")),

  ask("rd:6", "milk", "What will the narrator do tomorrow?", "Fetch milk from the market, or from the neighbour downstairs if the shop is closed", [
    ["Fetch milk from the neighbour downstairs, or from the market if the neighbour is out", "The market comes first: माँ चाहती हैं कि मैं … बाज़ार से दूध लाऊँ. The neighbour is for when the shop is closed."],
    ["Wait for the milkman", "कल वह नहीं आएगा — the milkman isn't coming."],
    ["Fetch milk from the neighbour upstairs", "नीचेवाले means “downstairs”."],
    ["Fetch milk from the market, or go without if the shop is closed", "The तो clause says what he will do then: नीचेवाले पड़ोसी से थोड़ा दूध लूँगा."],
    ["Ask Mother to fetch the milk", "माँ चाहती हैं कि मैं … दूध लाऊँ — Mother wants the narrator to fetch it."]
  ], "माँ चाहती हैं कि मैं … लाऊँ uses the subjunctive for what Mother wants him to do. नीचेवाला means “the one downstairs”.",
  ev("milk", [3, 4], "Mother[0] wants[1+2] me[4] to fetch[9] milk[8] from[7] the market[6] in the morning[5].", "If[0] the shop[1] {is closed}[2+3], then[4] I[5] {will get}[11] {a little}[9] milk[10] from[8] the neighbour[7] downstairs[6]."))
];

module.exports = {passages, items, test: 3, forms: {"कहती": "kahtī"}, fake: {}, later: {}};
