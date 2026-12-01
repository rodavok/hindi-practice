"use strict";
// Unit 3: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit03.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const P = {
  "में": "में means “in”.",
  "पर": "पर means “on” or “at”.",
  "से": "से means “from”, “since” or “with”.",
  "तक": "तक means “up to” or “until”.",
  "को": "को marks a time, as in रात को “at night”.",
  "का": "का means “of” or “'s”, as in “Sita's”."
};
const p = w => [w, P[w]];

const more = {
  "pp:0": [p("तक"), p("को"), p("का")],
  "pp:1": [p("से"), p("को"), p("का")],
  "pp:2": [["पर", "कहाँ पर asks “where”: “Where are you?”. “Where from” is कहाँ से."], p("को"), p("का")],
  "pp:3": [p("तक"), p("को"), p("का")],
  "pp:4": [p("में"), p("पर"), p("का")],
  "pp:5": [p("पर"), ["और", "और means “and”: “The night and the garden …”. “At night” is रात को."]],
  "pp:6": [["में", "सुबह में would mean “in the morning”, not “since the morning”."], p("पर"), p("का")],
  "pp:7": [p("तक"), p("को"), p("का")],
  "pp:8": [p("से"), p("तक"), p("का")],
  "pp:9": [p("पर"), ["तक", "तक means “up to”, and it already ends the phrase: वहाँ तक. The start needs से, “from”."], p("का")],

  "ob:0": [not("कमरें", "-ें is a feminine plural ending. कमरा is masculine, and before में it becomes कमरे."), m("रसोईघर", "kitchen", "The sentence needs “room”, कमरे."), m("घर", "house” or “home", "The sentence needs “room”, कमरे.")],
  "ob:1": [not("बग़ीचें", "-ें is a feminine plural ending. बग़ीचा is masculine, and before में it becomes बग़ीचे."), m("कमरे", "room", "The sentence needs “garden”, बग़ीचे."), m("रसोईघर", "kitchen", "The sentence needs “garden”, बग़ीचे.")],
  "ob:2": [not("घरे", "a masculine noun ending in a consonant does not change in the oblique singular, and its oblique plural is घरों."), m("कमरों", "rooms", "The sentence needs “houses”, घरों."), m("शहरों", "towns", "The sentence needs “houses”, घरों.")],
  "ob:3": [["मेज़े", "Not a word: मेज़ is feminine. Its oblique plural, before पर, is मेज़ों."], m("पलंगों", "beds", "The sentence needs “tables”, मेज़ों."), m("अलमारियों", "cupboards", "The sentence needs “tables”, मेज़ों.")],
  "ob:4": [not("कमराओं", "-ओं follows feminine nouns in -ा, as in माताओं. कमरा drops its -ा: कमरों."), m("घरों", "houses", "The sentence needs “rooms”, कमरों."), m("रसोईघरों", "kitchens", "The sentence needs “rooms”, कमरों.")],
  "ob:5": [["लड़की", "लड़की is singular. उन is plural, “those”, so the noun is the oblique plural, लड़कियों."], ["लड़कों", "लड़कों means “boys”. Sangeeta is one of the girls, लड़कियों."], m("छात्राओं", "female students", "The sentence needs “girls”, लड़कियों.")],
  "ob:6": [["आदमियाँ", "Not a word: -ियाँ is a feminine plural ending. आदमी is masculine, and before में its plural is आदमियों."], m("लड़कों", "boys", "The sentence needs “men”, आदमियों."), not("आदमीओं", "the -ी shortens before the ending: आदमियों.")],
  "ob:7": [m("बाथरूम", "bathroom", "The sentence needs “kitchen”, रसोईघर."), m("बग़ीचे", "garden", "The sentence needs “kitchen”, रसोईघर."), m("कमरे", "room", "The sentence needs “kitchen”, रसोईघर.")],
  "ob:8": [not("दरवाज़ें", "-ें is a feminine plural ending. दरवाज़ा is masculine, and before पर its plural is दरवाज़ों."), m("खिड़कियों", "windows", "The sentence needs “doors”, दरवाज़ों."), m("दीवारों", "walls", "The sentence needs “doors”, दरवाज़ों.")],
  "ob:9": [not("शहरें", "-ें is a feminine plural ending. शहर is masculine and stays शहर in the oblique singular."), m("गाँव", "village", "The sentence needs “town”, शहर."), m("परिवार", "family", "The sentence needs “town”, शहर.")],
  "ob:10": [not("दराज़े", "a feminine noun ending in a consonant does not change in the oblique singular: दराज़ में."), m("अलमारी", "cupboard", "The sentence needs “drawer”, दराज़."), m("कमरे", "room", "The sentence needs “drawer”, दराज़.")],

  "of:0": [["कमरा", "कमरा is the plain singular, used when no postposition follows."], not("कमरें", "-ें is a feminine plural ending. The oblique plural of कमरा is कमरों."), not("कमरो", "the oblique plural ends in -ों, with the nasal sign: कमरों.")],
  "of:1": [["लड़की", "लड़की is the singular, the same before a postposition or not."], ["लड़कों", "लड़कों is the oblique plural of लड़का, “boy”."], not("लड़कियो", "the oblique plural ends in -ियों, with the nasal sign: लड़कियों.")],
  "of:2": [not("आदमियाँ", "-ियाँ is a feminine plural ending. The oblique plural of आदमी is आदमियों."), not("आदमीयों", "the -ी shortens before the ending: आदमियों."), ["लोगों", "लोगों is the oblique plural of लोग, “people”."]],
  "of:3": [["हिन्दू", "हिन्दू is the plain form, singular or plural, used when no postposition follows."], not("हिन्दुएँ", "-एँ is a feminine plural ending. हिन्दू is masculine."), not("हिन्दुओ", "the oblique plural ends in -ओं, with the nasal sign: हिन्दुओं.")],
  "of:5": [["माता", "माता is the singular."], ["पिताओं", "पिताओं is the oblique plural of पिता, “father”."], not("मातायों", "a feminine noun in -ा keeps the -ा and adds -ओं: माताओं.")],
  "of:7": [["चिड़िया", "चिड़िया is the singular."], not("चिड़ियें", "a feminine noun in -िया adds only the nasal sign in the plain plural, चिड़ियाँ, and -ों before a postposition, चिड़ियों."), not("चिड़ियो", "the oblique plural ends in -ों, with the nasal sign: चिड़ियों.")],
  "of:8": [not("कपड़ें", "-ें is a feminine plural ending. कपड़ा is masculine: कपड़े before a postposition."), ["पर्दे", "पर्दे is the oblique singular of पर्दा, “curtain”."], not("कपड़ाओं", "a masculine noun in -ा drops the -ा before -ों: कपड़ों, and that is the plural anyway.")],
  "of:9": [["दीवारों", "दीवारों is the oblique plural. In the singular a feminine noun ending in a consonant does not change."], not("दीवारी", "a feminine noun ending in a consonant does not change in the oblique singular."), not("दीवारा", "a feminine noun ending in a consonant does not change in the oblique singular.")],
  "of:10": [not("पर्दें", "-ें is a feminine plural ending. पर्दा is masculine: पर्दे before a postposition."), not("पर्दी", "पर्दा is masculine, so -ा changes to -े before a postposition, never to -ी."), ["कपड़े", "कपड़े is the oblique singular of कपड़ा, “garment”."]],

  "aj:0": [m("छोटे", "small", "The sentence needs “big”, बड़े."), ["बड़ों", "An adjective never takes -ों. Before कमरे it takes -े: बड़े."], m("साफ़", "clean", "The sentence needs “big”, बड़े.")],
  "aj:1": [m("लाल", "red", "The sentence needs “black”, काली."), m("सफ़ेद", "white", "The sentence needs “black”, काली."), m("छोटी", "small", "The sentence needs “black”, काली.")],
  "aj:2": [m("तुम्हारी", "your", "The sentence needs “my”, मेरी."), m("आपकी", "your", "The sentence needs “my”, मेरी."), ["मुझ", "मुझ is the form of मैं used before a postposition, as in मुझ से. “My” is मेरा, मेरे, मेरी."]],
  "aj:3": [m("मेरे", "my", "The sentence needs “your”, आपके."), ["आप", "आप means “you”. “Your” is आपका, आपके, आपकी."], ["उस", "उस घर means “that house”. The sentence needs “your”, आपके."]],
  "aj:4": [m("बड़े", "big", "The sentence needs “small”, छोटे."), m("सुन्दर", "beautiful", "The sentence needs “small”, छोटे."), m("पुराने", "old", "The sentence needs “small”, छोटे.")],
  "aj:5": [["छोटी", "छोटी is feminine. कमरा is masculine."], m("बड़े", "big", "The sentence needs “small”, छोटे."), m("ख़ाली", "empty", "The sentence needs “small”, छोटे.")],
  "aj:6": [["आपके", "आपके is “your” for आप. This is said to तुम."], m("मेरे", "my", "The sentence needs “your”, तुम्हारे."), ["तुम", "तुम means “you”. “Your” is तुम्हारा, तुम्हारे, तुम्हारी."]],
  "aj:7": [m("तुम्हारे", "your", "The sentence needs “my”, मेरे."), m("आपके", "your", "The sentence needs “my”, मेरे."), ["मुझ", "मुझ is the form of मैं used before a postposition, as in मुझ से. “My” is मेरा, मेरे, मेरी."]],
  "aj:8": [m("काली", "black", "The sentence needs “white”, सफ़ेद."), m("लाल", "red", "The sentence needs “white”, सफ़ेद."), m("छोटी", "small", "The sentence needs “white”, सफ़ेद.")],
  "aj:10": [["आपकी", "आपकी is “your” for आप. This is said to तुम."], m("मेरी", "my", "The sentence needs “your”, तुम्हारी."), ["तुम", "तुम means “you”. “Your” is तुम्हारा, तुम्हारे, तुम्हारी."]],
  "aj:11": [m("तुम्हारे", "your", "The sentence needs “my”, मेरे."), m("आपके", "your", "The sentence needs “my”, मेरे."), ["मुझ", "मुझ is the form of मैं used before a postposition, as in मुझ से. “My” is मेरा, मेरे, मेरी."]],

  "pr:0": [m("उस", "that", "The sentence needs “this”, इस."), ["ये", "ये is plural, “these”, and it changes to इन before a postposition."], m("किस", "which", "The sentence needs “this”, इस.")],
  "pr:1": [m("इन", "these", "The sentence needs “those”, उन."), m("किन", "which", "The sentence needs “those”, उन."), ["वह", "वह is singular, and it changes to उस before a postposition."]],
  "pr:2": [m("इस", "this", "The sentence asks “which”, किस."), m("उस", "that", "The sentence asks “which”, किस."), ["क्या", "क्या asks “what”. Before a noun with a postposition, “which” is किस."]],
  "pr:3": [["तुझ", "तुझ is the form of तू before a postposition. तुझ से means “from you”."], ["उस", "उस से means “from him” or “from her”."], ["हम", "हम से means “from us”."]],
  "pr:4": [["इस", "इस में means “in this”."], ["किस", "किस में asks “in which” or “in what”."], ["वे", "वे is plural, and it changes to उन before a postposition."]],
  "pr:5": [m("इन", "these", "The sentence asks “which”, किन."), m("उन", "those", "The sentence asks “which”, किन."), ["क्या", "क्या asks “what”. Before a plural noun with a postposition, “which” is किन."]],
  "pr:6": [m("उन", "those", "The sentence needs “these”, इन."), m("किन", "which", "The sentence needs “these”, इन."), ["उस", "उस is singular, “that”. अलमारियों is plural."]],
  "pr:8": [["मुझ", "मुझ से नाराज़ means “angry with me”."], ["उस", "उस से नाराज़ means “angry with him” or “angry with her”."], ["उन", "उन से नाराज़ means “angry with them”."]],
  "pr:9": [["तुझ", "तुझ से means “with you”, from तू."], ["उस", "उस से means “with him” or “with her”."], ["हम", "हम से means “with us”."]],
  "pr:10": [["मुझ", "मुझ से means “with me”."], ["हम", "हम से means “with us”."], ["तुम", "तुम से means “with you”."]],

  "mn:0": [["There is a bird on the stone.", "खिड़की means “window”. A stone is पत्थर."], ["There is a bird at the door.", "खिड़की means “window”. A door is दरवाज़ा."], ["Is there a bird at the window?", "The sentence ends in a full stop and has no क्या, so it is a statement."]],
  "mn:1": [["The bird is not at the window.", "There is no नहीं in the sentence."], ["The birds are at the window.", "चिड़िया and है are singular: one bird."], ["The bird is at the door.", "खिड़की means “window”. A door is दरवाज़ा."]],
  "mn:2": [["Those people are here in the morning.", "से here means “since”: सुबह से is “since the morning”."], ["Those people have been there since the morning.", "यहाँ means “here”. “There” is वहाँ."], ["That man has been here since the morning.", "वे लोग is plural, “those people”."]],
  "mn:3": [["My father is in London and my mother is in India.", "भाई means “brother” and बहिन means “sister”."], ["My brother and my sister are both in London.", "मेरी बहिन भारत में says the sister is in India."], ["Your brother is in London and your sister is in India.", "मेरा and मेरी mean “my”."]],
  "mn:4": [["All the furniture in that house is new.", "पुराना means “old”. New is नया."], ["Some of the furniture in that house is old.", "सारा means “all”."], ["All the furniture in that room is old.", "घर means “house”. A room is कमरा."]],
  "mn:5": [["Which village are you from?", "शहर means “town” or “city”. A village is गाँव."], ["Which city is he from?", "आप means “you”."], ["Are you from this city?", "किस asks “which”. “This” is इस."]],
  "mn:6": [["That village is very beautiful at night.", "यह means “this”. “That” is वह."], ["This town is very beautiful at night.", "गाँव means “village”. A town is शहर."], ["This village is not very beautiful at night.", "There is no नहीं in the sentence."]],
  "mn:7": [["Well, perhaps he is not ill today.", "There is no नहीं in the sentence."], ["Well, perhaps he is angry today.", "बीमार means “ill”. Angry is नाराज़."], ["Well, perhaps he was ill today.", "है is present: “is”, not “was”."]],

  "us:0": [["कुरसी पर अख़बार हैं ।", "हैं makes अख़बार plural: “There are newspapers on the chair”."], ["कुरसी में अख़बार है ।", "में means “in”. “On” is पर."], ["कुरसी से अख़बार है ।", "से means “from”. “On” is पर."]],
  "us:1": [["कुरसी कहाँ है ?", "The sentence says where the newspaper is, not where the chair is."], ["कितने अख़बार हैं ?", "The sentence does not count the newspapers. It says where one is."], ["कुरसी कैसी है ?", "The sentence says where the newspaper is, not what the chair is like."]],
  "us:2": [["When an adjective comes before it", "An adjective before a noun does not make it oblique. A postposition after it does."], ["When the sentence is a question", "A question does not change the case. A postposition after the noun does."], ["When it comes first in the sentence", "Word order does not change the case. A postposition after the noun does."]],
  "us:3": [["मैं, हम, आप", "मैं changes to मुझ before a postposition, as in मुझ से."], ["तू, तुम, आप", "तू changes to तुझ before a postposition, as in तुझ से."], ["हम, तुम, ये", "ये changes to इन before a postposition, as in इन में."]],
  "us:4": [["only क्या", "किस serves both: किस से “from whom”, किस में “in what”."], ["only वह", "The oblique of वह is उस."], ["only ये", "The oblique of ये is इन."]],
  "us:5": [["तुझसे", "तुझसे means “from you”, from तू."], ["मुझे से", "मुझे is a different form of मैं, and it is never followed by से."], ["मुझ", "मुझ alone leaves out से, “from”."]],
  "us:6": [["Direct, because पर never changes a noun", "पर is a postposition, so मेज़ is oblique. A feminine noun just looks the same in the oblique singular."], ["Direct plural", "मेज़ is singular here. Before पर its plural would be मेज़ों."], ["Neither, because पर makes no difference to a noun", "Before a postposition every noun is oblique, even when its form does not change."]],
  "us:7": [["सफ़ेद दीवार पर", "दीवार is singular: “on the white wall”."], ["सफ़ेद दीवारों में", "में means “in”. “On” is पर."], ["सफ़ेदों दीवारों पर", "Not a word: an adjective never takes -ों, and सफ़ेद never changes."]]
};

const fake = {
  "कमरें": "kamrẽ", "बग़ीचें": "bagīcẽ", "घरे": "ghare", "मेज़े": "meze", "कमराओं": "kamrāõ", "आदमियाँ": "ādmiyā̃", "आदमीओं": "ādmīõ",
  "दरवाज़ें": "darvāzẽ", "शहरें": "śahrẽ", "दराज़े": "darāze", "लड़कियो": "laṛkiyo", "आदमीयों": "ādmīyõ", "हिन्दुएँ": "hinduẽ",
  "हिन्दुओ": "hinduo", "मातायों": "mātāyõ", "चिड़ियें": "ciṛiyẽ", "चिड़ियो": "ciṛiyo", "कपड़ें": "kapṛẽ", "कपड़ाओं": "kapṛāõ",
  "दीवारी": "dīvārī", "दीवारा": "dīvārā", "पर्दें": "pardẽ", "पर्दी": "pardī", "कमरो": "kamro", "सफ़ेदों": "safedõ"
};
const later = {"बड़ों": "baṛõ", "पलंगों": "palangõ", "लोगों": "logõ", "लड़कों": "laṛkõ", "छात्राओं": "chātrāõ", "पिताओं": "pitāõ", "खिड़कियों": "khiṛkiyõ", "मुझे": "mujhe", "तुझसे": "tujhse"};

module.exports = {more, fake, later, few: ["pp:5"]};
