"use strict";
// Unit 8: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit08.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const CONT = "The continuous is the stem + रहा, रही or रहे + the auxiliary.";
const habit = w => [w, `${w} is the imperfective of रहना, for habits. ${CONT}`];
const REL = "Relatives, houses and parts of the body take का, के or की.";

const more = {
  "cn:0": [habit("रहती"), ["रहना", `रहना is the infinitive. ${CONT}`], ["रहीं", "The nasal goes on the auxiliary, not on रही, रही हैं."]],
  "cn:1": [["थे", "थे is past: “were playing”."], ["हूँ", "हूँ goes with मैं. बच्चे takes हैं."], ["थीं", "थीं is feminine plural and past."]],
  "cn:2": [["रही", "रही is feminine. This is asked of a man."], ["रहो", `रहो is a command, “stay”. ${CONT}`], ["रहना", `रहना is the infinitive. ${CONT}`]],
  "cn:3": [["राज अपनी साइकिल धो रही है ।", "रही is feminine. Raj is a man."], ["राज अपनी साइकिल धोता रहा है ।", "The continuous uses the stem: धो रहा है."], ["राज अपनी साइकिल धो रहा था ।", "था is past: “was washing”."]],
  "cn:4": [["कहानियों", "कहानियों is the oblique plural, used before a postposition. Here it is the direct object: कहानियाँ."], m("चिट्ठियाँ", "letters", "The sentence needs “stories”, कहानियाँ."), m("किताबें", "books", "The sentence needs “stories”, कहानियाँ.")],
  "cn:5": [habit("रहती"), ["रहीं", "The nasal goes on the auxiliary, and है is singular: रही है."], ["रहना", `रहना is the infinitive. ${CONT}`]],
  "cn:6": [["रहते", `रहते is the imperfective of रहना. ${CONT}`], ["रहो", `रहो is a command, “stay”. ${CONT}`], ["रहना", `रहना is the infinitive. ${CONT}`]],
  "cn:7": [m("आ", "come", "The sentence needs “go”, जा."), ["जाते", "जाते is the imperfective participle. The continuous uses the stem: जा रहे हैं."], ["जाइए", "जाइए is a command. The continuous uses the stem: जा रहे हैं."]],
  "cn:8": [["थे", "थे is past: “was reading”."], ["हो", "हो goes with तुम. पिता जी takes हैं."], ["थी", "थी is feminine and past."]],
  "cn:9": [["राज आज काम नहीं कर रहा था ।", "था is past: “wasn't working”."], ["राज आज काम कर रहा है ।", "There is no नहीं, “Raj is working today”."], ["नहीं राज आज काम कर रहा है ।", "नहीं goes just before the verb."]],

  "pc:0": [habit("रहता"), ["रहना", `रहना is the infinitive. ${CONT}`], ["रहो", `रहो is a command, “stay”. ${CONT}`]],
  "pc:1": [["था", "था is masculine singular. लड़कियाँ is feminine plural."], ["हैं", "हैं is present: “are playing”."], ["है", "है is present and singular."]],
  "pc:2": [["औरतें हँस रहे थे ।", "रहे थे is masculine. औरतें is feminine plural."], ["औरतें हँस रही हैं ।", "हैं is present: “are laughing”."], ["औरतें हँसती थीं ।", "हँसती थीं means “used to laugh”. “Were laughing” is the continuous."]],
  "pc:3": [["थी", "थी is feminine singular. भाई here is masculine plural."], ["हैं", "हैं is present: “are working”."], ["हो", "हो goes with तुम."]],
  "pc:4": [["सीता अपनी सहेली के साथ गपशप कर रही है ।", "This is the sentence unchanged, in the present."], ["सीता अपनी सहेली के साथ गपशप कर रही थीं ।", "थीं is plural. Sita, spoken of plainly, is singular."], ["सीता अपनी सहेली के साथ गपशप कर रहे थे ।", "रहे थे is masculine plural. Sita is a woman."]],
  "pc:5": [["हो", "हो is present: “Where are you going?”."], ["था", "था is masculine singular. This is asked of a woman, with तुम."], ["हैं", "हैं goes with आप, and it is present."]],

  "hv:0": [["में", `में means “in”. ${REL}`], ["के पास", `के पास is for things one has with one. ${REL}`], ["से", `से means “from”. ${REL}`]],
  "hv:1": [["के", "के would go with गाँव, giving “in my uncle's village there is a big house”. The house is the uncle's, so का."], ["से", `से means “from”. ${REL}`], ["में", `में means “in”. ${REL}`]],
  "hv:2": [["आपकी", "आपकी is feminine. पास takes के, आपके पास."], ["मेरे", "मेरे पास means “I have”. The question asks about “you”."], ["उसके", "उसके पास means “he has” or “she has”. The question asks about “you”."]],
  "hv:3": [["के पास", "के पास is for things one has with one. Illnesses take को."], ["से", "से means “from” or “since”. Illnesses take को."], ["में", "में means “in”. Illnesses take को."]],
  "hv:4": [["का", "का is masculine singular. बेटे is plural, so के."], ["के पास", `के पास is for things one has with one. ${REL}`], ["से", `से means “from”. ${REL}`]],
  "hv:5": [["मुझे", "मुझे is used for illnesses and feelings, not relatives. A sister takes मेरी."], ["मेरे", "मेरे is plural or oblique. बहिन is feminine singular, so मेरी."], m("तुम्हारी", "your", "The sentence needs “my”, मेरी.")],
  "hv:6": [["घंटों", "घंटों is the oblique plural, used before a postposition. Here the plural is direct: घंटे."], m("दिन", "days", "The sentence needs “hours”, घंटे."), m("पल", "moments", "The sentence needs “hours”, घंटे.")],
  "hv:7": [not("हाथे", "a masculine noun ending in a consonant does not change in the plural: हाथ."), m("आँखें", "eyes", "The sentence needs “hands”, हाथ."), m("सिर", "heads", "The sentence needs “hands”, हाथ.")],
  "hv:8": [["मेरे पास एक पुरानी गाड़ी थीं ।", "थीं is plural. एक गाड़ी is singular, so थी."], ["मेरे पास एक पुरानी गाड़ी है ।", "This is the sentence unchanged, in the present."], ["मेरे पास एक पुराना गाड़ी थी ।", "पुराना is masculine. गाड़ी is feminine, so पुरानी."]],
  "hv:9": [["क्या आपके पास क़लम है ?", "आपके is for आप. This is said to तुम."], ["क्या तुम्हारे पास क़लम थी ?", "थी is past: “Did you have a pen?”."], ["क्या तुम्हारा क़लम है ?", "This asks “Is it your pen?”, not whether you have one."]],

  "ad:0": [["अगला", "अगला means “next”, and a phrase of time is oblique: अगले साल."], ["इस", "इस साल means “this year”. The sentence needs “last year”, पिछले साल."]],
  "ad:1": [["महीनों", "महीनों is plural, “months”. The sentence needs “next month”, अगले महीने."], m("साल", "year", "The sentence needs “month”, महीने."), m("दिन", "day", "The sentence needs “month”, महीने.")],
  "ad:2": [["शाम को", "शाम को means “in the evening”."], ["रात को", "रात को means “at night”."], ["देर से", "देर से means “late”."]],
  "ad:3": [m("महीनों", "months", "The sentence needs “days”, दिनों."), not("दिनो", "the oblique plural ends in -ों, with the nasal sign: दिनों."), m("रातों", "nights", "The sentence needs “days”, दिनों.")],
  "ad:4": [["किसी", "किसी समय means “at some time”. The question needs “what”, किस."], ["उस", "उस समय means “at that time”. The question needs “what”, किस."], ["इस", "इस समय means “at this time”. The question needs “what”, किस."]],
  "ad:5": [m("कुछ", "some", "The sentence needs “the whole”, सारे."), ["उस", "उस दिन means “that day”. The sentence needs “the whole day”, सारे दिन."], ["अगले", "अगले दिन means “the next day”. The sentence needs “the whole day”, सारे दिन."]],
  "ad:6": [["दूसरे", "दूसरे पहर is the second watch of the day, late morning."], ["पहले", "पहले पहर is the first watch of the day, early morning."], ["चौथे", "चौथे पहर is the fourth watch of the day, late afternoon and evening."]],
  "ad:7": [["कल", "कल शाम means “yesterday evening” or “tomorrow evening”."], ["उस", "उस शाम means “that evening”."], ["हर", "हर शाम means “every evening”."]],
  "ad:8": [["Because कलकत्ता is feminine", "कलकत्ता is masculine, and gender is not the reason. A destination after a verb of motion is oblique."], ["Because place names always end in -े", "They do not: दिल्ली, लंदन. A destination after a verb of motion is oblique."], ["Because जा is a command", "जा रहे हैं is the continuous, not a command. A destination after a verb of motion is oblique."]],
  "ad:9": [m("दिन", "day", "The sentence needs “direction”, तरफ़."), m("पहर", "watch of the day", "The sentence needs “direction”, तरफ़."), m("गली", "street", "The sentence needs “direction”, तरफ़.")],

  "mr:0": [["सावधानी", "सावधानी से means “carefully”."], ["जल्दी", "जल्दी से means “quickly”."], ["आराम", "आराम से means “at ease” or “gently”."]],
  "mr:1": [["को", "को is not used for means of travel. “By bus” is बस से."], ["तक", "बस तक means “as far as the bus”. “By bus” is बस से."], ["के", "के needs another word after it. “By bus” is बस से."]],
  "mr:2": [["उस", "उस समय पर means “at that time”."], ["हर", "हर समय means “all the time”."], ["किसी", "किसी समय means “at some time”."]],
  "mr:3": [["बात", "अच्छी बात means “a good thing”. “Well” is अच्छी तरह."], m("पल", "moment", "“Well” is अच्छी तरह."), m("तारीख़", "date", "“Well” is अच्छी तरह.")],
  "mr:4": [["पूरे", "पूरे तौर पर means “completely”."], ["अच्छे", "अच्छे तौर पर means “properly”. “Usually” is आम तौर पर."], ["ग़ल्त", "ग़ल्त means “wrong”. “Usually” is आम तौर पर."]],
  "mr:5": [m("सामने", "opposite” or “in front", "The sentence needs “upstairs”, ऊपर."), m("पीछे", "behind", "The sentence needs “upstairs”, ऊपर."), m("अंदर", "inside", "The sentence needs “upstairs”, ऊपर.")],
  "mr:6": [m("जल्दी", "quickly", "The sentence needs “straight”, सीधे."), m("बाहर", "outside", "The sentence needs “straight”, सीधे."), m("ऊपर", "upstairs", "The sentence needs “straight”, सीधे.")],
  "mr:7": [m("क्यों", "why", "The question needs “how”, कैसे."), m("कहाँ", "where", "The question needs “how”, कैसे."), ["किस", "किस means “which” and needs a noun after it. The question needs “how”, कैसे."]],
  "mr:8": [["जल्दी", "जल्दी से means “quickly”. “Carefully” is सावधानी से."], ["प्यार", "प्यार से means “lovingly”. “Carefully” is सावधानी से."], ["तकलीफ़", "तकलीफ़ से means “with difficulty”. “Carefully” is सावधानी से."]],

  "dt:0": [m("दूसरी", "second", "The sentence needs “first”, पहली."), ["पहले", "पहले is masculine. A date agrees with तारीख़, which is feminine: पहली."], not("पहलीं", "the feminine singular has no nasal: पहली.")],
  "dt:1": [m("पाँचों", "all five", "Dates after the first use the plain number: पाँच."), m("छह", "six", "The sentence needs “five”, पाँच."), ["पंचम", "पंचम is a formal word for “fifth”. Dates after the first use the plain number: पाँच."]],
  "dt:2": [m("तीसरी", "third", "The sentence needs “second”, दूसरी."), ["दूसरे", "दूसरे is masculine. A date agrees with तारीख़, which is feminine: दूसरी."], m("पहली", "first", "The sentence needs “second”, दूसरी.")],
  "dt:3": [["सन् उन्नीस सोलह", "सौ is needed: उन्नीस सौ सोलह, “nineteen hundred and sixteen”."], ["सन् नौ सौ सोलह", "नौ सौ सोलह is 916."], ["सन् उन्नीस सौ सोलहवाँ", "Years use plain numbers, not ordinals."]],
  "dt:4": [["लाख", "दो लाख नौ is 200,009."], ["करोड़", "दो करोड़ नौ is 20,000,009."], ["हज़ार और", "Numbers have no और between their parts: दो हज़ार नौ."]],
  "dt:5": [["The understood word दिन “day”", "दिन is masculine, so it would give पहला. The understood noun is तारीख़."], ["The understood word महीना “month”", "महीना is masculine, so it would give पहला. The understood noun is तारीख़."], ["The understood word छुट्टी “holiday”", "A date need not be a holiday. The understood noun is तारीख़."]],

  "mn:0": [["My sister is coming to India next year.", "महीने means “month”. A year is साल."], ["My sister is going to India next month.", "आ means “come”. “Go” is जा."], ["My brother is coming to India next month.", "बहिन means “sister”."]],
  "mn:1": [["I had a little time.", "है is present: “have”."], ["I have a little money.", "समय means “time”. Money is पैसा."], ["He has a little time.", "मेरे पास means “I have”."]],
  "mn:2": [["At this time Father was reading the newspaper.", "उस means “that”."], ["At that time Father was reading a story.", "अख़बार means “newspaper”. A story is कहानी."], ["At that time Mother was reading the newspaper.", "पिता जी means “Father”."]],
  "mn:3": [["Mr Sharma has three daughters.", "दो means “two”."], ["Mr Sharma had two daughters.", "हैं is present: “has”."], ["Mr Sharma has two sisters.", "बेटियाँ means “daughters”. Sisters are बहिनें."]],
  "mn:4": [["My little brother never pesters me.", "हमेशा means “always”."], ["My big brother always pesters me.", "छोटा means “little” or “younger”."], ["My little brother sometimes pesters me.", "हमेशा means “always”, not “sometimes”."]],
  "mn:5": [["Mother looks happy today.", "बीमार means “ill”."], ["Mother looked ill yesterday.", "आज means “today”, and दिख रही हैं is present."], ["Mother looks ill every day.", "आज means “today”."]],
  "mn:6": [["My husband drives carelessly.", "सावधानी से means “carefully”."], ["My brother drives carefully.", "पति means “husband”."], ["My husband walks carefully.", "गाड़ी चलाते means “drive”."]],
  "mn:7": [["The next day we are in Kathmandu.", "थे is past: “were”."], ["The next day we were in Nepal.", "काठमांडु is Kathmandu. Nepal is नेपाल."], ["The next day they were in Kathmandu.", "हम means “we”."]],

  "ru:0": [["Verb stem + रहता + the auxiliary", "रहता is the imperfective of रहना. The continuous uses रहा, रही or रहे."], ["Verb stem + the auxiliary, with no रहा", "The continuous needs रहा, रही or रहे between the stem and the auxiliary."], ["Command form + रहा + the auxiliary", "The continuous uses the stem, not a command: पढ़ रहा है."]],
  "ru:1": [["X से …", "से means “from”. Relatives, houses and parts of the body take का, के or की."], ["X में …", "में means “in”. Relatives, houses and parts of the body take का, के or की."], ["X के लिए …", "के लिए means “for”. Relatives, houses and parts of the body take का, के or की."]],
  "ru:2": [["Verb, subject, object", "Hindi puts the verb last."], ["Subject, direct object, indirect object, verb", "The indirect object comes before the direct object."], ["Subject, verb, adverb, object", "Hindi puts the verb last."]],
  "ru:3": [["भेज रहा है, the verb", "The verb is always last. The word just before it, अपनी बहिन को, is emphasised."], ["को, the postposition", "A postposition is not emphasised on its own. अपनी बहिन को is, just before the verb."], ["Nothing: मोहन किताबें … is the neutral order", "The neutral order puts the indirect object before the direct object, so this order emphasises अपनी बहिन को."]],
  "ru:4": [["It means “below”", "“Below” is नीचे."], ["It is a command", "ऊपर is not a verb. With no noun and no के it is an adverb, “up, upstairs”."], ["It always needs से after it", "ऊपर needs nothing after it. On its own it means “up, upstairs”."]],
  "ru:5": [["बैठो is the तू command", "The तू command is बैठ. बैठो is the तुम command, used here with आप."], ["आप needs को before it", "आप is the subject and needs nothing. The odd thing is the तुम command बैठो."], ["Only बैठिएगा is right with आप", "बैठिए is the normal आप command. बैठिएगा is more polite still."]],
  "ru:6": [["peacock", "That is मोर."], ["street", "That is गली."], ["hand", "That is हाथ."]],
  "ru:7": [["branch (of a tree)", "That is डाल."], ["morning", "That is सवेरा."], ["hand", "That is हाथ."]]
};

const fake = {"हाथे": "hāthe", "दिनो": "dino", "पहलीं": "pahlī̃"};
const later = {"पाँचों": "pā̃cõ", "रहती": "rahtī", "रहना": "rahnā", "रहो": "raho", "रहीं": "rahī̃", "रहता": "rahtā", "कहानियों": "kahāniyõ", "घंटों": "ghaṇṭõ",
  "महीनों": "mahīnõ", "रातों": "rātõ", "करोड़": "karoṛ", "सोलहवाँ": "solahvā̃", "हँसती": "hãstī", "पैसा": "paisā"};

module.exports = {more, fake, later, few: []};
