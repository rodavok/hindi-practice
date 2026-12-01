"use strict";
// Unit 4: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit04.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const PAST = {
  "था": "था is masculine singular.",
  "थी": "थी is feminine singular.",
  "थे": "थे is masculine plural, for हम, आप, ये, वे and respected people.",
  "थीं": "थीं is feminine plural."
};
const past = w => [w, PAST[w]];
const now = (w, en) => [w, `${w} is present: “${en}”. The sentence is about the past.`];
const than = (w, en) => [w, `${w} means “${en}”. In a comparison, “than” is से.`];

const more = {
  "pa:0": [past("थे"), now("हूँ", "I am in the market"), ["है", "है is present, and it goes with यह, वह and singular nouns, not मैं."]],
  "pa:1": [past("थीं"), now("है", "Pinki is ill"), ["हैं", "हैं is present and plural."]],
  "pa:2": [past("था"), now("हैं", "Both shops are closed"), ["है", "है is present and singular."]],
  "pa:3": [past("थी"), now("हैं", "The samosas are very hot"), ["है", "है is present and singular."]],
  "pa:4": [past("थी"), now("हैं", "Mr Sharma is in Varanasi"), ["है", "है is present and singular, and शर्मा जी takes the plural of respect."]],
  "pa:5": [past("था"), now("हैं", "Where are you?"), ["हो", "हो goes with तुम, and it is present."]],
  "pa:6": [past("थी"), now("हैं", "We are out"), ["हूँ", "हूँ goes with मैं, and it is present."]],
  "pa:7": [past("थीं"), now("है", "The room is very dirty"), ["हैं", "हैं is present and plural."]],
  "pa:8": [past("थी"), now("हैं", "These mountains are very high"), ["है", "है is present and singular."]],
  "pa:9": [past("था"), now("हैं", "Where are the books?"), ["है", "है is present and singular."]],
  "pa:10": [now("है", "Prakash is abroad"), ["हो", "हो goes with तुम, and it is present."], ["हूँ", "हूँ goes with मैं, and it is present."]],
  "pa:11": [past("थीं"), now("है", "Mohan isn't at the shop"), ["हो", "हो goes with तुम, and it is present."]],
  "pa:12": [["लड़कियाँ बाहर था ।", "था is masculine singular. लड़कियाँ is feminine plural."], ["लड़कियाँ बाहर हैं ।", "This is the sentence unchanged, in the present."], ["लड़कियाँ बाहर होंगी ।", "होंगी means “will be”. The past is थीं."]],

  "to:0": [["It means “too”, like भी", "“Too” is भी. तो at the start of a sentence means “so” or “then”."], ["It makes the sentence negative, like नहीं", "A negative uses नहीं. तो at the start means “so” or “then”."], ["It means “that”, like कि", "“That” joining a clause is कि. तो at the start means “so” or “then”."]],
  "to:1": [["It means “too”: “I was at college too”", "“Too” would be भी. तो after a word contrasts it with someone else."], ["It means “that”, like कि", "“That” joining a clause is कि. तो after a word contrasts it with someone else."], ["It makes the sentence a question", "Questions use क्या or a question word. तो after a word contrasts it with someone else."]],
  "to:2": [["कि", "कि means “that” and starts a clause. The contrast with पर needs तो."], ["और", "और बड़ा means “bigger”. The sentence says the room was big, with तो for contrast."], ["बहुत", "बहुत बड़ा means “very big”. The sentence says only “big”, with तो for contrast."]],
  "to:3": [["Yes, but the word before it stays direct", "तो is not a postposition at all. That is why the word before it stays direct."], ["Only after a pronoun", "तो is never a postposition, whatever comes before it."], ["Only in the past tense", "तो is never a postposition, in any tense."]],
  "to:4": [["Today the weather is bad (on other days it isn't).", "अच्छा means “good”."], ["The weather was good today.", "है is present: “is”, not “was”."], ["Is the weather good today?", "There is no क्या, and the sentence ends in a full stop. तो after आज contrasts today with other days."]],
  "to:5": [["पर", "पर at the start means “but”. “So” is तो."], ["और", "और at the start means “and”. “So” is तो."], ["क्या", "The sentence already asks with कहाँ, so it needs no क्या. “So” is तो."]],
  "to:6": [["में — in the market, rather than near it", "तो follows the word it contrasts, and here that word is मोहन."], ["None: तो here means “so”", "तो means “so” only at the start of a sentence. After a word it contrasts that word."], ["All three: मोहन, बाज़ार and था", "तो contrasts only the word just before it, मोहन."]],

  "cm:0": [than("पर", "on” or “at"), than("को", "to"), than("का", "of")],
  "cm:1": [not("कमरें", "-ें is a feminine plural ending. Before से, कमरा becomes कमरे."), m("घर", "house", "The sentence needs “room”, कमरे."), m("बग़ीचे", "garden", "The sentence needs “room”, कमरे.")],
  "cm:2": [m("बड़ी", "bigger” or “older", "The sentence needs “younger”, छोटी."), m("लंबी", "taller", "The sentence needs “younger”, छोटी."), m("होशियार", "cleverer", "The sentence needs “younger”, छोटी.")],
  "cm:3": [["बहुत", "बहुत गरम means “very hot”. “Less hot” is कम गरम."], ["सब", "सब से गरम means “the hottest”. “Less hot” is कम गरम."], m("एकदम", "completely", "“Less hot” is कम गरम.")],
  "cm:4": [than("पर", "on” or “at"), than("का", "of")],
  "cm:5": [["तुझ", "तुझ से means “than you”, from तू."], ["उस", "उस से means “than him” or “than her”."], ["हम", "हम से means “than us”."]],
  "cm:6": [["गाड़ियो", "गाड़ियो is the form for calling out. Before से, the plural is गाड़ियों."], m("दुकानों", "shops", "The sentence needs “cars”, गाड़ियों."), m("साइकिलों", "bicycles", "The sentence needs “cars”, गाड़ियों.")],
  "cm:7": [["लंबी", "लंबी is feminine. लड़कों is masculine."], m("छोटे", "short", "The sentence needs “tall”, लंबे."), m("मोटे", "fat", "The sentence needs “tall”, लंबे.")],
  "cm:8": [m("गरम", "hot", "The sentence needs “cold”, ठंडे."), m("अच्छे", "good", "The sentence needs “cold”, ठंडे."), m("सस्ते", "cheap", "The sentence needs “cold”, ठंडे.")],
  "cm:9": [["आपकी", "आपकी is “your” for आप. This is said to तुम."], ["उस", "उस किताब means “that book”. The sentence needs “your”, तुम्हारी."], m("मेरी", "my", "The sentence needs “your”, तुम्हारी.")],
  "cm:10": [m("बड़ा", "big", "सब से बड़ा is “the biggest”. The sentence needs “dearest”, प्यारा."), m("ख़ूबसूरत", "beautiful", "The sentence needs “dearest”, प्यारा."), m("पुराना", "old", "The sentence needs “dearest”, प्यारा.")],

  "ko:0": [past("थीं"), now("है", "Uncle has a fever"), ["हैं", "हैं is present and plural. The verb agrees with बुख़ार."]],
  "ko:1": [["थी", "थी is past: “Mother hoped”."], ["हो", "हो goes with तुम. The verb agrees with आशा."], ["था", "था is masculine and past. आशा is feminine."]],
  "ko:2": [["थी", "थी is past: “Pinki liked tea”."], ["हूँ", "हूँ goes with मैं. The verb agrees with चाय."], ["था", "था is past and masculine. The verb agrees with चाय, which is feminine."]],
  "ko:3": [["थीं", "थीं is past: “Sita liked these old cars”."], ["थी", "थी is past and singular. The verb agrees with गाड़ियाँ, which is plural."], ["हूँ", "हूँ goes with मैं. The verb agrees with गाड़ियाँ."]],
  "ko:4": [["तुझ", "तुझ को means “you” in the को construction, from तू."], ["उस", "उस को means “him” or “her”: “He likes this city”."], ["हम", "हम को means “we”: “We like this city”."]],
  "ko:5": [m("मालूम", "known", "The sentence needs “sorry”, अफ़सोस."), m("पसंद", "liked", "The sentence needs “sorry”, अफ़सोस."), m("बुख़ार", "fever", "The sentence needs “sorry”, अफ़सोस.")],
  "ko:6": [m("आशा", "hope", "The sentence needs “glad”, ख़ुशी."), m("मालूम", "known", "The sentence needs “glad”, ख़ुशी."), m("पसंद", "liked", "The sentence needs “glad”, ख़ुशी.")],
  "ko:7": [m("अफ़सोस", "sorrow” or “regret", "The sentence needs “known”, मालूम."), m("आशा", "hope", "The sentence needs “known”, मालूम."), m("बुख़ार", "fever", "The sentence needs “known”, मालूम.")],
  "ko:8": [m("तुम्हारे", "your", "The sentence needs “my”, मेरे."), m("आपके", "your", "The sentence needs “my”, मेरे."), ["मुझ", "मुझ is the form of मैं before a postposition. “My” is मेरा, मेरे, मेरी."]],
  "ko:9": [["लड़कियो", "लड़कियो is the form for calling out. Before को, the plural is लड़कियों."], m("लड़कों", "boys", "The sentence needs “girls”, लड़कियों."), m("बच्चों", "children", "The sentence needs “girls”, लड़कियों.")],
  "ko:10": [["हैं", "हैं is the verb. It agrees with the subject, समोसे."], ["को", "को is a postposition. It makes मोहन oblique, and an oblique word is never the subject."], ["मोहन को", "को makes मोहन oblique, and an oblique phrase is never the subject. The verb हैं agrees with समोसे."]],
  "ko:12": [["बच्चों को बुख़ार थीं ।", "थीं is feminine plural. The verb agrees with बुख़ार, which is masculine singular."], ["बच्चे को बुख़ार था ।", "बच्चे को is singular: “The child had a fever”."], ["बच्चों को बुख़ार है ।", "This is the sentence unchanged, in the present."]],
  "ko:11": [["माँ को चाँदी पसंद थी ।", "थी is past: “Mother liked silver”."], ["माँ को सोना पसंद है ।", "सोना means “gold”. Silver is चाँदी."], ["माँ को चाँदी पसंद नहीं है ।", "नहीं makes it negative: “Mother doesn't like silver”."]],

  "ki:0": [["क्या आप को मालूम है कि मेरा चश्मा कहाँ था ?", "था is past: “where my glasses were”."], ["क्या आप को मालूम है कि मेरा चश्मा यहाँ है ?", "यहाँ means “here”, not “where”."], ["क्या आप को पसंद है कि मेरा चश्मा कहाँ है ?", "पसंद means “liked”. “Know” is मालूम."]],
  "ki:1": [["को", "को is a postposition. The words after मालूम है are joined with कि, “that”."], ["से", "से is a postposition. The words after मालूम है are joined with कि, “that”."], ["भी", "भी means “too”. The words after मालूम है are joined with कि, “that”."]],
  "ki:2": [["move the verb to the front", "Hindi keeps the order of a plain question after कि, as in पिंकी कल कहाँ थी."], ["change their verb to the present", "The verb keeps its tense: थी stays थी."], ["put the question word last", "The question word stays where it is in a plain question: पिंकी कल कहाँ थी."]],
  "ki:3": [["We know that Uncle was in Varanasi before.", "कल means “yesterday” here. “Before” is पहले."], ["We don't know whether Uncle was in Varanasi yesterday.", "There is no नहीं in the sentence."], ["We know that Uncle was in Delhi yesterday.", "वाराणसी is Varanasi, not Delhi."]],

  "vo:0": [["बच्चा", "बच्चा is the plain singular. Calling out to children uses बच्चो."], not("बच्चें", "-ें is a feminine plural ending. बच्चा is masculine."), ["लड़को", "लड़को calls out to boys. The sentence calls out to children."]],
  "vo:1": [["बेटों", "बेटों is the plural before a postposition. Calling out to one son uses बेटे."], m("बेटी", "daughter", "The sentence calls out to a son."), m("भाई", "brother", "The sentence calls out to a son.")],
  "vo:2": [["लड़कियो", "लड़कियो calls out to girls. The sentence calls out to boys."], ["लड़का", "लड़का is the plain singular. Calling out to boys uses लड़को."], ["बच्चो", "बच्चो calls out to children. The sentence calls out to boys."]],
  "vo:3": [["लड़को", "लड़को calls out to boys. The sentence calls out to girls."], ["लड़की", "लड़की is the plain singular. Calling out to girls uses लड़कियो."], ["बच्चो", "बच्चो calls out to children. The sentence calls out to girls."]],
  "vo:4": [["भाइयो", "भाइयो calls out to brothers. The sentence calls out to friends."], not("दोस्ते", "a masculine noun ending in a consonant does not take -े. Calling out to friends uses दोस्तो."), ["बच्चो", "बच्चो calls out to children. The sentence calls out to friends."]],
  "vo:5": [["दोस्तो", "दोस्तो calls out to friends. The sentence calls out to brothers."], not("भाईओ", "the -ई shortens before the ending: भाइयो."), ["लड़को", "लड़को calls out to boys. The sentence calls out to brothers."]],
  "vo:6": [["Like the direct case, but with a nasal in the plural", "The plural vocative has no nasal: लड़को, दोस्तो."], ["By putting ओ before the noun", "ओ is a separate call, “oh”, as in ओ दोस्तो. The noun itself changes like the oblique."], ["Like the oblique, but the singular ends in -ो", "Only the plural ends in -ो. The singular is like the oblique: लड़के."]],

  "mn:0": [["My friend is cleverer than you.", "मुझ से means “than me”."], ["My friend is less clever than me.", "ज़्यादा means “more”. “Less” is कम."], ["My friend is the cleverest of all.", "“Of all” would be सब से. मुझ से means “than me”."]],
  "mn:1": [["It was very cold inside.", "बाहर means “outside”."], ["It was a little cold outside.", "बहुत means “very”."], ["It will be very cold outside.", "था is past: “was”."]],
  "mn:2": [["I used to have one relative in Varanasi.", "कई means “several”."], ["I used to have several relatives in Delhi.", "वाराणसी is Varanasi, not Delhi."], ["All my relatives used to be in Varanasi.", "कई means “several”, not “all”."]],
  "mn:3": [["Sita had a fever yesterday, and she still has one today.", "पर आज वह ठीक है says she is fine today."], ["Sita was angry yesterday, but today she is fine.", "बुख़ार means “fever”. Angry is नाराज़."], ["Sita had a fever yesterday, but today she is at college.", "ठीक means “fine”, not “at college”."]],
  "mn:4": [["Oh friends, this market is the most expensive!", "सस्ता means “cheap”."], ["Oh friends, this shop is the cheapest!", "बाज़ार means “market”. A shop is दुकान."], ["Oh friends, that market is the cheapest!", "यह means “this”. “That” is वह."]],
  "mn:5": [["Didn't you like this food?", "है is present: “don't you like”."], ["Don't you like that food?", "यह means “this”. “That” is वह."], ["Don't you like this tea?", "खाना means “food”. Tea is चाय."]],
  "mn:6": [["That palace is a hundred years old.", "यह means “this”. “That” is वह."], ["This palace is a thousand years old.", "सौ means “a hundred”."], ["This market is a hundred years old.", "महल means “palace”. A market is बाज़ार."]],
  "mn:7": [["Do you know that the shop was open yesterday?", "बंद means “closed”."], ["Do you know that the market was closed yesterday?", "दुकान means “shop”. A market is बाज़ार."], ["I know that the shop was closed yesterday.", "क्या तुम को मालूम है asks “do you know”."]],

  "us:0": [["since", "से can mean “since” with a time, as in सुबह से. Between two things compared, it means “than”."], ["until", "“Until” is तक. In a comparison से means “than”."], ["in", "“In” is में. In a comparison से means “than”."]],
  "us:1": [["only और", "ज़्यादा works too."], ["only कम", "कम means “less”, not “more”."], ["only सब से", "सब से makes a superlative: “most”, “of all”."]],
  "us:2": [["It shows respect", "Both tenses show respect in the same way, with the plural."], ["It changes the word order", "The order stays the same: subject first, verb last."], ["It has a different form for each person", "The past has only four forms, था, थे, थी, थीं, chosen by gender and number."]],
  "us:3": [["सब पर", "पर means “on”. “Of all” in a superlative is सब से."], ["सब का", "सब का means “everyone's”. “Of all” in a superlative is सब से."], ["सब भी", "सब भी means “all too”. “Of all” in a superlative is सब से."]],
  "us:4": [["before", "“Before” is पहले. With थी, कल means “yesterday”."], ["now", "“Now” is अभी. With थी, कल means “yesterday”."], ["at night", "“At night” is रात को. With थी, कल means “yesterday”."]],
  "us:5": [["Twice: क्या वह घर पर है क्या ?", "One क्या is enough: at the start, or casually at the end."], ["Between घर and पर, as in वह घर क्या पर है ?", "Nothing comes between a noun and its postposition."], ["Between नहीं and the verb: वह घर पर नहीं क्या है ?", "Nothing comes between नहीं and the verb. In casual speech क्या can go at the very end."]]
};

const fake = {"कमरें": "kamrẽ", "बच्चें": "baccẽ", "दोस्ते": "doste", "भाईओ": "bhāīo"};
const later = {"बेटों": "beṭõ", "गाड़ियो": "gāṛiyo", "दुकानों": "dukānõ", "साइकिलों": "sāikilõ"};

module.exports = {more, fake, later, few: ["cm:4"]};
