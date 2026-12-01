"use strict";
// Unit 17: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit17.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const UNF = "An unfulfilled condition uses the imperfective participle with no auxiliary in both halves.";
const SUP = "A real supposition here uses the perfective in the अगर clause.";

const more = {
  "if:0": [["हुए", "हुए is masculine plural. बारिश is feminine singular: हुई."], ["होती", `होती makes an unfulfilled condition, but the result रहेंगे is a plain future. ${SUP}`], ["थी", "थी is past: “if it was raining”. The result is in the future."]],
  "if:1": [["थे", `थे is past. ${UNF}`], ["होती", "होती is feminine. पैसे is masculine plural: होते."]],
  "if:2": [["जाती", "जाती is feminine. वह here is a man, as करता shows."], ["जाए", `जाए is the subjunctive. ${UNF}`]],
  "if:3": [["आएँगी", `आएँगी is the future. ${UNF}`], ["आईं", `आईं is the perfective, a supposition. ${UNF}`], ["आएँ", `आएँ is the subjunctive. ${UNF}`]],
  "if:4": [["होंगे", `होंगे is the future. ${UNF}`], ["होता", "होता is singular. हम is plural: होते."], ["हों", `हों is the subjunctive. ${UNF}`]],
  "if:5": [["If Papa were here, he'd be very angry.", "ख़ुश means “happy”."], ["If Mama were here, she'd be very happy.", "पापा means “Papa”."], ["If Papa is here, he'll be very happy.", "होते makes it unfulfilled: “if he were”."]],
  "if:6": [["If you'd come a bit later, you'd have got your food hot.", "पहले means “earlier”."], ["If you'd come a bit earlier, you'd have got your food cold.", "गरम means “hot”."], ["If you come a bit earlier, you'll get your food hot.", "आते … मिलता makes it unfulfilled: “if you'd come”."]],
  "if:7": [["पहुँचती", `पहुँचती makes an unfulfilled condition, but the result जाएँगे is a plain future. ${SUP}`], ["पहुँचना", "पहुँचना is the infinitive. The अगर clause needs a verb: पहुँची."], ["पहुँचकर", "पहुँचकर means “having arrived”. The अगर clause needs a verb: पहुँची."]],
  "if:8": [["अगर वह यहाँ हो तो मदद करेगा ।", "हो … करेगा is an open condition: “if he is here”."], ["अगर वह यहाँ होगा तो मदद करेगा ।", "होगा … करेगा is an open condition: “if he is here”."], ["अगर वह यहाँ था तो उसने मदद की ।", "था … की states a past fact: “if he was here, he helped”."]],
  "if:9": [["आती", "आती is feminine. The speaker is a man."], ["आऊँ", `आऊँ is the subjunctive. ${UNF}`], ["आते", "आते is plural. मैं is singular: आता."]],
  "if:10": [["होती", "होती is feminine. सब कुछ takes the masculine: होता."], ["होते", "होते is plural. सब कुछ is singular: होता."], ["हो", `हो is the subjunctive. ${UNF}`]],
  "if:11": [["If he'd listened to me, all this would have happened.", "न होता means “would not have happened”."], ["If I'd listened to him, none of this would have happened.", "उसने means “he”, and मेरी बात means “what I said”."], ["Since he listened to me, none of this has happened.", "सुनी होती … न होता is unfulfilled: “if he had listened”."]],

  "hl:0": [["जब", "जब means “when”. “Although” is हालाँकि."], ["चाहे", "चाहे means “whether”. “Although” is हालाँकि."]],
  "hl:1": [["सब", "सब भी means “all too”. “All the same” is फिर भी."], ["कि", "कि means “that”. “All the same” is फिर भी."], ["यहाँ", "यहाँ means “here”. “All the same” is फिर भी."]],
  "hl:2": [["क्योंकि", "क्योंकि means “because”. “Although”, with तथापि, is यद्यपि."], ["जब", "जब means “when”. “Although”, with तथापि, is यद्यपि."]],
  "hl:3": [["फिर", "फिर alone means “then” or “again”. With यद्यपि the answer is तथापि."], ["क्योंकि", "क्योंकि means “because”. With यद्यपि the answer is तथापि."], ["तब", "तब means “then”. With यद्यपि the answer is तथापि."]],
  "hl:4": [["Although Sita is rich, she still helps everyone.", "नहीं makes it “isn't rich”."], ["Although Sita isn't rich, everyone helps her.", "वह सबकी मदद करती है means she helps everyone."], ["Although Sita isn't rich, she still helps her brother.", "सबकी means “everyone's”."]],
  "hl:5": [["क्योंकि … इस लिए", "That means “because … so”."], ["अगर … तो", "That means “if … then”."], ["चाहे … चाहे", "That means “whether … or”."]],
  "hl:6": [["Although the watch is new, it still keeps good time.", "पुरानी means “old”."], ["Although the watch is old, it doesn't keep good time.", "ठीक चलती है means “keeps good time”."], ["Although the watch was old, it still kept good time.", "है and चलती है are present."]],
  "hl:7": [["कि", "कि means “that”. “All the same” is तो भी."], ["से", "से means “from”. “All the same” is तो भी."], ["न", "न makes things negative. “All the same” is तो भी."]],

  "cv:0": [["डाली", "डाली is feminine singular. With ने the verb agrees with आम, masculine plural: डाले."], ["लिया", "लिया is singular. With ने the verb agrees with आम, masculine plural."]],
  "cv:1": [["राज से", "से means “from” or “with”. बैठना takes no ने, so राज stays direct."], ["राज का", "का means “of”. बैठना takes no ने, so राज stays direct."]],
  "cv:2": [["पड़ीं", "पड़ीं is feminine plural. बच्चे is masculine plural: पड़े."], ["बैठे", "रो बैठना is not used. “Burst into tears” is रो पड़े."]],
  "cv:3": [["पड़ीं", "पड़ीं is feminine plural. लोग is masculine plural: पड़े."], ["डाले", "निकल डाले is not used. “Rushed out” is निकल पड़े."], ["पड़ते", "पड़ते needs an auxiliary and means a habit. “Rushed out” is निकल पड़े."]],
  "cv:4": [["उठे", "उठे is plural. वह here is one man: उठा."], ["बैठा", "चिल्ला बैठा suggests doing it foolishly. “Cried out” is चिल्ला उठा."]],
  "cv:5": [["रखीं", "रखीं is feminine plural. With ने the verb agrees with खाना, masculine singular: रखा."], ["रहा", "बना रहा needs मैं, not मैंने, and means “am making”. Made and kept ready is बना रखा."]],
  "cv:6": [["रखे", "रखे is masculine. मिठाइयाँ is feminine plural: रखी हैं."], ["रहीं", "ख़रीद रही would mean “is buying”, and it does not go with ने. Bought and kept ready is ख़रीद रखी."], ["रखती", "रखती needs a habit sense. “Has bought” is ख़रीद रखी हैं."]],
  "cv:7": [["The bandits looted half the village.", "पूरे means “whole”."], ["The villagers looted the bandits.", "डाकुओं ने marks the bandits as the doers."], ["The bandits burned the whole village.", "लूट means “loot”."]],
  "cv:8": [["राज ग़लती कर बैठी ।", "बैठी is feminine. Raj is a man."], ["राज ग़लती कर उठा ।", "उठना suggests the start of something. Foolishness is बैठना."], ["राज ग़लती कर रखा ।", "रखना suggests keeping something ready. Foolishness is बैठना."]],
  "cv:9": [["डाले", "डाले is masculine. With ने the verb agrees with खिड़कियाँ, feminine plural: डालीं."], ["बैठीं", "बैठना takes no ने, and the sentence has किसी ने. The sentence needs डालीं."], ["उठीं", "उठना takes no ने, and the sentence has किसी ने. The sentence needs डालीं."]],
  "cv:10": [["The police have released the thieves.", "पकड़ means “catch, hold”."], ["The police were holding the thieves.", "है is present: “are holding”."], ["The police are holding the thief.", "चोरों is plural: “thieves”."]],
  "cv:11": [["पड़ना", "पड़ना adds suddenness. Foolishness is बैठना."], ["डालना", "डालना suggests doing something thoroughly. Foolishness is बैठना."], ["लेना", "लेना suggests the benefit flows to the doer. Foolishness is बैठना."]],
  "cv:12": [["डाले", "डाले is plural. With को on the object the verb is masculine singular: डाला."], ["उठा", "उठना takes no ने, and the sentence has किसी ने. The sentence needs डाला."], ["पड़ा", "पड़ना takes no ने, and the sentence has किसी ने. The sentence needs डाला."]],
  "cv:13": [["I've saved up a lot of money.", "कुछ means “some”."], ["He has saved up some money.", "मैंने means “I”."], ["I'll save up some money.", "रखे हैं means “have saved and kept”."]],

  "rg:0": [m("शुरू", "start", "The formal word for “finished” is समाप्त."), m("तैयार", "ready", "The formal word for “finished” is समाप्त.")],
  "rg:1": [["उत्तर", "उत्तर is the formal word for “answer”."], m("बात", "matter” or “thing"), m("समाचार", "news")],
  "rg:2": [m("महीना", "month"), m("समय", "time"), m("दिन", "day")],
  "rg:3": [m("रास्ता", "road” or “way"), m("सवाल", "question"), m("सलाह", "advice")],
  "rg:4": [["हफ़्ता", "हफ़्ता is the everyday word itself. The formal word is सप्ताह."], m("दिन", "day"), m("घंटा", "hour")],
  "rg:5": [m("मतलब", "meaning"), m("बात", "matter” or “thing"), ["उत्तर", "उत्तर is the formal word itself. The everyday one is जवाब."]],
  "rg:6": [["मुझे इस किताब की आवश्यकता है ।", "This mixes styles: किताब is everyday, आवश्यकता formal."], ["मुझे इस पुस्तक की ज़रूरत है ।", "This mixes styles: पुस्तक is formal, ज़रूरत everyday."], ["मुझे यह पुस्तक चाहिए ।", "पुस्तक is formal, but चाहिए is the everyday way to say “need”."]],
  "rg:7": [m("सरल", "easy", "The everyday word for “difficult” is मुश्किल."), m("ख़ास", "special", "The everyday word for “difficult” is मुश्किल."), m("भारी", "heavy", "The everyday word for “difficult” is मुश्किल.")],
  "rg:8": [["ज़रूरत", "The dotted z of ज़रूरत shows a Persian origin."], ["ग़लती", "The dotted g of ग़लती shows a Persian origin."], ["सफ़र", "The dotted f of सफ़र shows a Persian origin."]],
  "rg:9": [["पर", "पर is an everyday word for “but”."], m("और", "and"), m("या", "or")],

  "mn:0": [["If I'd got the scholarship, I'd have gone to Delhi to study.", "विदेश means “abroad”."], ["If I'd got the job, I'd have gone abroad to study.", "छात्रवृत्ति means “scholarship”."], ["If I hadn't got the scholarship, I'd have gone abroad to study.", "There is no न in the sentence."]],
  "mn:1": [["Because of the rain no buses are running today.", "हड़ताल means “strike”."], ["Because of the strike no trains are running today.", "बस means “bus”."], ["Because of the strike some buses are running today.", "कोई … नहीं means “no”."]],
  "mn:2": [["This medicine takes effect very slowly.", "जल्दी means “quickly”."], ["This tea takes effect very quickly.", "दवा means “medicine”."], ["This medicine took effect very quickly.", "पड़ता है is present: “takes effect”."]],
  "mn:3": [["Several houses burned down in the riot.", "दुकानें means “shops”."], ["Several shops burned down in the storm.", "दंगे means “riot”."], ["Several shops were burning in the riot.", "जल गईं means “burned down”."]],
  "mn:4": [["We all disagree with this plan.", "सहमत means “in agreement”."], ["They all agree with this plan.", "हम means “we”."], ["We all agreed with this plan.", "हैं is present: “agree”."]],
  "mn:5": [["The tight rope broke.", "ढीली means “loose”."], ["The loose rope didn't break.", "There is no नहीं in the sentence."], ["The loose thread broke.", "रस्सी means “rope”."]],
  "mn:6": [["This is an extremely valuable ring.", "घड़ी means “watch”."], ["That is an extremely valuable watch.", "यह means “this”."], ["This is a fairly valuable watch.", "निहायत means “extremely”."]],

  "us:0": [["subjunctive forms", "The subjunctive makes an open condition. An unfulfilled one uses the imperfective participle with no auxiliary."], ["conjunctive participles", "An unfulfilled condition uses the imperfective participle with no auxiliary."], ["commands", "An unfulfilled condition uses the imperfective participle with no auxiliary."]],
  "us:1": [["a wish, “if only Mohan would come”", "A perfective in the अगर clause makes a supposition: “supposing Mohan comes”."], ["a command to Mohan", "It is not a command. A perfective in the अगर clause makes a supposition."], ["that Mohan is coming right now", "It is a supposition: “supposing Mohan comes”."]],
  "us:2": [["never, as in वह बेच दिया", "A compound takes ने when both verbs take it, as in बेच दिया."], ["always, as in उसने लड़ बैठा", "Only when both verbs take ने, उसने बेच दिया, but वह लड़ बैठा."], ["the object takes को, as in चोर को", "को on the object makes no difference. Both verbs must take ने."]],
  "us:3": [["बैठना", "बैठना suggests doing something foolishly. Suddenness is पड़ना."], ["लेना", "लेना suggests the benefit flows to the doer. Suddenness is पड़ना."], ["देना", "देना suggests the benefit flows away from the doer. Suddenness is पड़ना."]],
  "us:4": [["डालना", "डालना suggests doing something thoroughly. The start is उठना."], ["लेना", "लेना suggests the benefit flows to the doer. The start is उठना."], ["देना", "देना suggests the benefit flows away from the doer. The start is उठना."]],
  "us:5": [["मदद", "मदद is the everyday word for “help”."], ["इस्तेमाल", "इस्तेमाल is the everyday word for “use”."], ["सवाल", "सवाल is the everyday word for “question”."]],
  "us:6": [["इस लिए", "इस लिए means “so, that's why”, which answers क्योंकि. हालाँकि is answered by फिर भी."], ["कि", "कि means “that”. हालाँकि is answered by फिर भी or तो भी."], ["और", "और means “and”. हालाँकि is answered by फिर भी or तो भी."]]
};

const fake = {};
const later = {"आएँगी": "āẽgī", "पहुँचती": "pahũctī", "बैठीं": "baiṭhī̃", "रखती": "rakhtī"};

module.exports = {more, fake, later, few: []};
