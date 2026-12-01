"use strict";
// Unit 6: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit06.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const PART = {"ा": "masculine singular", "े": "masculine plural", "ी": "feminine", "ीं": "feminine plural"};
const part = (w, need) => { const k = Object.keys(PART).sort((a, b) => b.length - a.length).find(e => w.endsWith(e)); return [w, `${w} is ${PART[k]}. The sentence needs ${need}.`]; };
const inf = (w, need) => [w, `${w} is the infinitive. The present needs the participle, ${need}.`];
const cmd = (w, need) => [w, `${w} is a command. The present needs the participle, ${need}.`];
const pp = (w, en, rule) => [w, `${w} means “${en}”. ${rule}`];

const more = {
  "pr:0": [part("करते", "करती"), inf("करना", "करती"), cmd("करो", "करती")],
  "pr:1": [part("पीतीं", "पीता"), inf("पीना", "पीता"), cmd("पियो", "पीता")],
  "pr:2": [["हूँ", "हूँ goes with मैं. तुम takes हो."], ["थे", "थे is past: पढ़ते थे means “used to read”."], ["था", "था is past and singular. तुम takes हो."]],
  "pr:3": [cmd("बोलो", "बोलते"), m("सीखते", "learn", "The sentence needs “speak”, बोलते."), m("समझते", "understand", "The sentence needs “speak”, बोलते.")],
  "pr:4": [part("उठता", "उठती"), inf("उठना", "उठती"), m("सोती", "sleeps", "The sentence needs “gets up”, उठती.")],
  "pr:5": [m("सीखते", "learns", "The sentence needs “knows”, जानते."), m("बोलते", "speaks", "The sentence needs “knows”, जानते."), part("जानतीं", "जानते")],
  "pr:6": [m("हँसाती", "make others laugh", "The sentence needs “laugh”, हँसती."), m("बोलती", "talk", "The sentence needs “laugh”, हँसती."), part("हँसता", "हँसती")],
  "pr:7": [["मेरी बहिनें संस्कृत सीखती है ।", "है is singular. बहिनें is plural, so हैं."], ["मेरी बहिनें संस्कृत सीखता है ।", "The verb is unchanged. It must agree with बहिनें, which is feminine plural."], ["मेरा बहिनें संस्कृत सीखती हैं ।", "मेरा is masculine singular. बहिनें is feminine plural, so मेरी."]],
  "pr:8": [["खेलती", "खेलती is feminine. बच्चे is masculine plural, so खेलते."], m("हँसते", "laugh", "The sentence needs “play”, खेलते."), cmd("खेलो", "खेलते")],
  "pr:9": [["करती", "करती is feminine. This is asked of a man."], cmd("कीजिए", "करते"), inf("करना", "करते")],
  "pr:10": [part("सोते", "सोती"), m("सोचती", "think", "The sentence needs “sleep”, सोती."), ["सोतीं", "सोतीं is feminine plural. मैं is singular, and हूँ stays."]],

  "ng:0": [["जाती", "जाती is feminine. मोहन is a man."], m("आता", "comes", "The sentence needs “goes”, जाता."), ["जाना", "जाना is the infinitive. The negative keeps the participle, जाता."]],
  "ng:1": [part("जाता", "जातीं"), not("जातें", "the masculine plural participle has no nasal: जाते. Here the subject is feminine plural, so जातीं."), m("आतीं", "come", "The sentence needs “go”, जातीं.")],
  "ng:2": [["सीता शुक्रवार को बाज़ार नहीं जाता ।", "जाता is masculine. Sita is a woman."], ["नहीं सीता शुक्रवार को बाज़ार जाती ।", "नहीं goes just before the verb."], ["सीता शुक्रवार को बाज़ार कभी नहीं जाती ।", "कभी नहीं means “never”. The sentence only says she doesn't go on Fridays."]],
  "ng:3": [["The nasal makes the verb negative, like नहीं", "नहीं makes it negative. The nasal belongs to हैं, which has been dropped."], ["It shows respect for the girls, like जी", "Respect is not the reason. The nasal belongs to हैं, which has been dropped."], ["It marks a question, like क्या", "This is a statement. The nasal belongs to हैं, which has been dropped."]],
  "ng:4": [m("हँसाते", "make others laugh", "The sentence needs “laugh”, हँसते."), ["हँसती", "हँसती is feminine. लड़के is masculine."], ["हँसतीं", "हँसतीं is feminine plural. लड़के is masculine plural, so हँसते."]],
  "ng:5": [m("अक्सर", "often", "The sentence needs “sometimes”, कभी कभी."), m("फिर", "again", "The sentence needs “sometimes”, कभी कभी."), m("ख़ूब", "a lot", "The sentence needs “sometimes”, कभी कभी.")],
  "ng:6": [["मेरी सहेलियाँ उर्दू नहीं समझते ।", "समझते is masculine. सहेलियाँ is feminine plural, so समझतीं."], ["नहीं मेरी सहेलियाँ उर्दू समझतीं ।", "नहीं goes just before the verb."], ["मेरी सहेलियाँ उर्दू नहीं सीखतीं ।", "सीखतीं means “learn”. “Understand” is समझतीं."]],

  "uz:0": [["पसंद", "पसंद है means “likes”. Knowing a language is आना, गुजराती आती है."], ["आते", "आते is masculine plural. The verb agrees with गुजराती, which is feminine singular."], ["बोलती", "बोलती needs the speaker as subject: मेरी पत्नी गुजराती बोलती है. With को, a language is known with आना."]],
  "uz:1": [["मुझे", "मुझे means “to me”: “I don't know Hindi at all”."], ["हमें", "हमें means “to us”: “We don't know Hindi at all”."], ["उसकी", "उसकी means “his” or “her”. With आना the knower takes को, उसे."]],
  "uz:2": [["कहती", "कहती is feminine. लोग is masculine plural, so कहते."], m("जानते", "know", "The sentence needs “call”, कहते."), cmd("कहो", "कहते")],
  "uz:3": [["होतीं", "होतीं is feminine plural. हवा is singular."], ["थी", "थी is past: “the air was cold”. A general truth uses होती है."], inf("होना", "होती")],
  "uz:4": [["मुझे मालूम था कि आज दुकान बंद है ।", "था is past: “I knew”."], ["मुझे पसंद है कि आज दुकान बंद है ।", "पसंद means “liked”. “Know” is मालूम."], ["उसे मालूम है कि आज दुकान बंद है ।", "उसे means “to him” or “to her”: “He knows …”."]],
  "uz:5": [["सीखतीं", "सीखतीं is feminine plural. With a man and a woman together, the verb is masculine plural: सीखते."], m("बोलते", "speak", "The sentence needs “learn”, सीखते."), m("समझते", "understand", "The sentence needs “learn”, सीखते.")],
  "uz:6": [m("नए", "new", "The sentence needs “old”, पुराने."), m("सस्ते", "cheap", "The sentence needs “old”, पुराने."), not("पुरानीं", "an adjective never takes a nasal. With mixed nouns it agrees with the nearest, पलंग, पुराने.")],
  "uz:7": [["समय", "कितने समय asks “how much time”. Clock time is told with बजे, कितने बजे."], ["बजा", "बजा is a different form. Clock time is told with बजे, कितने बजे."], not("बजें", "clock time is told with बजे.")],
  "uz:8": [["Good, I'm coming.", "चलता हूँ here means “I'm leaving”, not “I'm coming”."], ["I'm fine, thanks.", "अच्छा here means “well” or “OK”, and चलता हूँ means “I'm leaving”."], ["Well, I walked.", "हूँ is present. चलता हूँ here means “I'm leaving”."]],
  "uz:9": [["से", "से means “from” or “since”. Age is told with का, दस साल का."], ["को", "को is not used for age. Age is told with का, दस साल का."], ["में", "में means “in”. Age is told with का, दस साल का."]],
  "uz:10": [["Because a number comes before it", "Numbers do not stop a noun becoming oblique, as in दस घरों में."], ["Because साल is feminine", "साल is masculine, and gender is not the reason."], ["Because the word after it is not a postposition", "का is a postposition. The ten years are one block of time."]],

  "po:0": [["आपकी", "आपकी is “your” for आप. This is said to तू."], m("मेरी", "my", "The sentence needs “your”, तेरी."), ["तेरे", "तेरे goes with a masculine plural or oblique noun. किताब is feminine, so तेरी."]],
  "po:1": [m("मेरे", "my", "The sentence needs “her”, इसके."), m("हमारे", "our", "The sentence needs “her”, इसके."), m("तेरे", "your", "The sentence needs “her”, इसके.")],
  "po:2": [m("उनका", "their", "It does not ask a question."), m("कौन", "who"), ["किन्हें", "किन्हें means “to whom”, about several people."]],
  "po:3": [m("मेरे", "my", "The sentence needs “our”, हमारे."), m("तुम्हारे", "your", "The sentence needs “our”, हमारे."), ["हमें", "हमें means “to us”. “Our” is हमारा, हमारे, हमारी."]],
  "po:4": [["यह साइकिल मुझे है ।", "मुझे means “to me”. “Mine” is मेरी."], ["यह साइकिल तेरी है ।", "तेरी means “yours”."], ["यह साइकिल मेरे है ।", "मेरे is masculine plural or oblique. साइकिल is feminine, so मेरी."]],
  "po:5": [m("मेरी", "my", "The sentence needs “our”, हमारी."), m("तुम्हारी", "your", "The sentence needs “our”, हमारी."), ["हमें", "हमें means “to us”. “Our” is हमारा, हमारे, हमारी."]],
  "po:6": [["इनकी", "इनकी is feminine. बेटा is masculine, so इनका."], ["इन्हें", "इन्हें means “to him” or “him”. “His” is इनका."], ["उसका", "उसका is neither respectful nor for someone nearby. Prakash ji is here and respected: इनका."]],

  "ap:0": [["अपना", "अपना is direct. के साथ makes भाई oblique, so अपने."], m("मेरे", "my", "Sita's own brother is अपने भाई."), ["उसकी", "उसकी is feminine, and it would mean someone else's. Sita's own brother is अपने भाई."]],
  "ap:1": [["अपनी", "अपनी is feminine. कपड़े is masculine plural, so अपने."], m("तुम्हारे", "your", "The sentence needs “my own”, अपने."), m("उसके", "his” or “her", "The sentence needs “my own”, अपने.")],
  "ap:2": [["अपना", "अपना is singular. जूते is plural, so अपने."], m("मेरे", "my", "The sentence needs “your own”, अपने."), m("उसके", "his” or “her", "The sentence needs “your own”, अपने.")],
  "ap:3": [["मेरे", "मेरे is masculine plural or oblique. बहिन is feminine, so मेरी."], m("तुम्हारी", "your", "The sentence needs “my”, मेरी."), m("उसकी", "his” or “her", "The sentence needs “my”, मेरी.")],
  "ap:4": [["मेरे", "मेरे is plural or oblique. भाई here is direct singular, so मेरा."], m("तुम्हारा", "your", "The sentence needs “my”, मेरा."), m("हमारा", "our", "The sentence needs “my”, मेरा.")],
  "ap:5": [["मोहन मेरा अख़बार पढ़ता है ।", "मेरा means “my”: “Mohan reads my newspaper”."], ["मोहन अपना अख़बार पढ़ती है ।", "पढ़ती is feminine. Mohan is a man."], ["अपना मोहन अख़बार पढ़ता है ।", "अपना goes just before the thing owned, अख़बार."]],
  "ap:6": [["अपनों", "An adjective never takes -ों. Before कपड़े, अपना becomes अपने."], not("अपनें", "the masculine plural has no nasal: अपने."), ["हमारे", "हमारे means “our”, and मेरे already says whose. अपने adds “very own”."]],
  "ap:7": [["अपना", "अपना is masculine. दादी is feminine, so अपनी."], m("उसकी", "his” or “her", "The sentence needs “their own”, अपनी."), m("हमारी", "our", "The sentence needs “their own”, अपनी.")],
  "ap:8": [["Only when the owner is plural", "Number does not matter. अपना is used when the owner is the subject of the same clause."], ["Whenever the owner is the listener", "The listener's things are तुम्हारा or आपका unless the listener is the subject."], ["Only in commands", "अपना works in any sentence where the owner is the subject."]],

  "cp:0": [pp("को", "to", "नीचे takes के, के नीचे, “under”."), pp("से", "from", "नीचे takes के, के नीचे, “under”."), pp("में", "in", "नीचे takes के, के नीचे, “under”.")],
  "cp:1": [not("दरवाज़ें", "-ें is a feminine plural ending. Before के, दरवाज़ा becomes दरवाज़े."), m("खिड़की", "window", "The sentence needs “door”, दरवाज़े."), m("पेड़", "tree", "The sentence needs “door”, दरवाज़े.")],
  "cp:2": [pp("को", "to", "तरफ़ is feminine, so it takes की, की तरफ़."), pp("में", "in", "तरफ़ is feminine, so it takes की, की तरफ़."), pp("से", "from", "तरफ़ is feminine, so it takes की, की तरफ़.")],
  "cp:3": [m("मेरे", "my", "मेरे लिए is “for me”. The sentence needs “for you”, तुम्हारे लिए."), ["आपके", "आपके is “your” for आप. This is said to तुम."], ["तुम्हारा", "तुम्हारा is direct. Before लिए the possessive takes -े: तुम्हारे."]],
  "cp:4": [["मेरा", "मेरा is direct. Before साथ the possessive takes -े: मेरे."], m("तुम्हारे", "your", "The sentence needs “with me”, मेरे साथ."), m("उसके", "his” or “her", "The sentence needs “with me”, मेरे साथ.")],
  "cp:5": [pp("को", "to", "तरह is feminine, so it takes की, की तरह."), pp("से", "from", "तरह is feminine, so it takes की, की तरह."), pp("में", "in", "तरह is feminine, so it takes की, की तरह.")],
  "cp:6": [["का", "का is direct. यहाँ “place” takes के, के यहाँ."], pp("को", "to", "“At someone's place” is के यहाँ."), pp("से", "from", "“At someone's place” is के यहाँ.")],
  "cp:7": [pp("को", "to", "“Before” a time is से पहले."), pp("में", "in", "“Before” a time is से पहले."), pp("तक", "until", "“Before” a time is से पहले.")],
  "cp:8": [m("के पीछे", "behind", "“About” is के बारे में."), m("के सामने", "opposite” or “in front of", "“About” is के बारे में."), m("की तरफ़", "towards", "“About” is के बारे में.")],
  "cp:9": [m("पास", "near", "The sentence needs “opposite”, सामने."), m("नीचे", "under", "The sentence needs “opposite”, सामने."), m("अंदर", "inside", "The sentence needs “opposite”, सामने.")],

  "mn:0": [["My uncle never makes us laugh.", "हँसते means “laugh”. Making others laugh is हँसाना."], ["My uncle never laughed.", "हँसते, with हैं dropped, is present."], ["My aunt never laughs.", "चाचा means “uncle”."]],
  "mn:1": [["My wife doesn't know Sanskrit.", "पति means “husband”. A wife is पत्नी."], ["My husband knows Sanskrit.", "नहीं makes it negative: “doesn't know”."], ["My husband doesn't know Hindi.", "संस्कृत is Sanskrit, not Hindi."]],
  "mn:2": [["Sita goes to school with my friend.", "अपनी means “her own”, the subject's."], ["Sita goes to school with her sister.", "सहेली means a girl's friend. A sister is बहिन."], ["Sita went to school with her friend.", "जाती है is present: “goes”."]],
  "mn:3": [["Mohan goes to the office in my car.", "उसकी means “his” or “her”, not “my”."], ["Mohan goes to the station in his (someone else's) car.", "दफ़्तर means “office”. A station is स्टेशन."], ["Someone else drives Mohan's car to the office.", "मोहन is the subject, the one who goes. उसकी गाड़ी is someone else's car."]],
  "mn:4": [["In villages people get up late.", "जल्दी means “early”."], ["In cities people get up early.", "गाँवों means “villages”. Cities are शहरों."], ["In villages children get up early.", "लोग means “people”. Children are बच्चे."]],
  "mn:5": [["It seems the boss was ill today.", "हैं is present: “is”."], ["It seems the servant is ill today.", "मालिक means “boss” or “owner”. A servant is नौकर."], ["It seems the boss is angry today.", "बीमार means “ill”. Angry is नाराज़."]],
  "mn:6": [["There is a big tree behind their office.", "हमारे means “our”."], ["There is a small tree behind our office.", "बड़ा means “big”."], ["There is a big tree above our office.", "पीछे means “behind”. Above is ऊपर."]],
  "mn:7": [["Pinki sometimes makes everyone laugh.", "हमेशा means “always”."], ["Everyone always makes Pinki laugh.", "पिंकी is the subject: she makes everyone laugh."], ["Pinki always laughs.", "हँसाती means “makes laugh”. “Laughs” is हँसती."]],

  "ru:0": [["Whenever the subject is feminine", "Gender does not matter. The auxiliary can be dropped in negative sentences."], ["In commands", "Commands have no auxiliary at all. It is dropped in negative sentences."], ["When a word for “sometimes” comes first", "That does not drop it. Negative sentences do."]],
  "ru:1": [["Only plans for the future", "It describes habits, regular events and ongoing states of mind."], ["A command", "Commands have their own forms, such as पढ़ो and पढ़िए."], ["Something that might happen", "It describes what usually happens: habits, regular events and states of mind."]],
  "ru:2": [["With the को form: मुझे के लिए", "मुझे already contains को. Compound postpositions take the possessive: मेरे लिए."], ["With the possessive in -ा: मेरा लिए", "The possessive takes -े before a compound postposition: मेरे लिए."], ["Only with अपना, अपने लिए", "अपने लिए is used when the owner is the subject. मेरे लिए, उसके साथ are the general pattern."]],
  "ru:3": [["उसे ज़ुकाम", "उसे is the को form of वह, and an oblique word is never part of the subject. The subject is ज़ुकाम."], ["वह", "वह is not in the sentence. Its को form उसे is oblique, so it cannot be the subject."], ["को", "को is a postposition, hidden inside उसे. The subject is ज़ुकाम."]],
  "ru:4": [["Because the subject is feminine", "The subject makes no difference. तरफ़ and तरह are feminine nouns."], ["Because they come after a pronoun", "They take की after any word. तरफ़ and तरह are feminine nouns."], ["Because it shows respect", "की here is just the feminine of का, matching तरफ़ and तरह."]]
};

const fake = {"जातें": "jātẽ", "पुरानीं": "purānī̃", "बजें": "bajẽ", "दरवाज़ें": "darvāzẽ", "अपनें": "apnẽ"};
const later = {"पीतीं": "pītī̃", "समझते": "samajhte", "जानतीं": "jāntī̃", "खेलो": "khelo", "सोचती": "soctī", "सोतीं": "sotī̃", "हँसाते": "hãsāte", "इनकी": "inkī", "बजा": "bajā", "अपनों": "apnõ", "आते": "āte", "आतीं": "ātī̃", "शहरों": "śahrõ", "पढ़ो": "paṛho"};

module.exports = {more, fake, later, few: []};
