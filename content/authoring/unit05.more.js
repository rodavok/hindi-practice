"use strict";
// Unit 5: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit05.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const POST = {"को": "को", "से": "से", "का": "का", "पर": "पर", "में": "में", "तक": "तक"};
const EN = {"को": "to", "से": "from” or “with", "का": "of", "पर": "on” or “at", "में": "in", "तक": "up to” or “until"};
const pp = (w, rule) => [w, `${POST[w]} means “${EN[w]}”. ${rule}`];
const OWN = "Possession is shown with का, के or की.";
const ASK = "पूछना takes से for the person asked.";
const SAY = "कहना takes से for the person spoken to.";
const TELL = "बताना takes को for the person told.";
const GIVE = "The person who receives takes को.";
const OBJ = "A specific object, especially a person, takes को.";

const more = {
  "inf:0": [["लिखिए", "लिखिए is the आप command. The stem is the infinitive without -ना: लिख."], ["लिखा", "लिखा is another form of the verb. The stem is the infinitive without -ना: लिख."], not("लि", "only -ना comes off. The stem is लिख.")],
  "inf:1": [["सुनना", "सुनना is the infinitive itself. The stem drops -ना: सुन."], ["सुनिए", "सुनिए is the आप command. The stem is सुन."], not("सुनन", "only -ना comes off. The stem is सुन.")],
  "inf:2": [["बैठो", "बैठो is the तुम command of बैठना, not an infinitive. Infinitives end in -ना."], ["बैठिएगा", "बैठिएगा is the extra-polite command of बैठना, not an infinitive."], m("बोलना", "to speak", "बैठिए comes from बैठना, “to sit”.")],
  "inf:3": [m("देना", "to give"), m("बुलाना", "to call” or “to invite"), m("ढूँढ़ना", "to look for")],
  "inf:4": [m("पूछना", "to ask"), m("कहना", "to say"), m("लाना", "to bring")],
  "inf:5": [["As a nasal sign on the stem", "-ना is written in full, as in सुनना."], ["Joined to the stem with a hyphen", "There is no hyphen: लिखना is one word."], ["As -ना only after a vowel", "It is -ना after any stem: खाना, लिखना."]],

  "cd:0": [["पढ़िएगा", "पढ़िएगा is the extra-polite command, for आप. This is said to तुम."], m("लिखो", "write", "The sentence needs “read”, पढ़ो."), ["पढ़ा", "पढ़ा is not a command. The तुम command adds -ो to the stem: पढ़ो."]],
  "cd:1": [m("जाइए", "please go", "The sentence needs “come”, आइए."), m("बैठिए", "please sit", "The sentence needs “come”, आइए."), m("लाइए", "please bring", "The sentence needs “come”, आइए.")],
  "cd:2": [m("आ", "come", "The sentence needs “go”, जा."), ["जाइएगा", "जाइएगा is the extra-polite command, for आप. This is said to तू."], m("बैठ", "sit", "The sentence needs “go”, जा.")],
  "cd:3": [m("खिलाइए", "please feed” or “please serve", "The sentence asks the listener to eat: खाइए."), m("लाइए", "please bring", "The sentence needs “have, eat”, खाइए."), m("रखिए", "please put", "The sentence needs “have, eat”, खाइए.")],
  "cd:4": [m("रखो", "put", "बंद करो means “close”."), ["कीजिएगा", "कीजिएगा is the extra-polite command, for आप. This is said to तुम."], m("देखो", "look", "बंद करो means “close”.")],
  "cd:5": [m("जाओ", "go", "The sentence needs “come”, आओ."), m("बैठो", "sit", "The sentence needs “come”, आओ."), ["आइएगा", "आइएगा is the extra-polite command, for आप. Children are told आओ."]],
  "cd:6": [["पढ़ो", "पढ़ो is the plain तुम command, less polite than पढ़िए."], ["पढ़", "पढ़ is the bare stem, the तू command, the least polite."], ["लिखिएगा", "लिखिएगा is the extra-polite form of लिखिए, “write”."]],
  "cd:7": [["आप वह किताब लीजिए ।", "लीजिए means “take”. “Bring” is लाइए."], ["आप वह किताब रखिए ।", "रखिए means “put”. “Bring” is लाइए."], ["आप वह किताब दीजिए ।", "दीजिए means “give”. “Bring” is लाइए."]],
  "cd:8": [["The ordinary तुम command", "That would be पढ़ो. पढ़ना, the infinitive, is a command for later."], ["The polite आप command", "That would be पढ़िए. पढ़ना, the infinitive, is a command for later."], ["A negative command", "There is no मत or न. पढ़ना, the infinitive, is a command for later."]],
  "cd:9": [["सुनना", "सुनना is the infinitive, a command for later. To catch someone's attention politely, say सुनिए."], m("बैठिए", "please sit"), m("आइए", "please come", "It welcomes someone in.")],

  "ir:0": [m("दीजिए", "please give", "The sentence needs “take”, लीजिए."), ["ले", "ले is the bare stem, the तू command. आप takes लीजिए."], m("लाइए", "please bring", "The sentence needs “take”, लीजिए.")],
  "ir:1": [m("लो", "take", "The sentence needs “give”, दो."), ["दे", "दे is the bare stem, the तू command. तुम takes दो."], m("लाओ", "bring", "The sentence needs “give”, दो.")],
  "ir:2": [m("लीजिए", "please take", "The sentence needs “give”, दीजिए."), ["दे", "दे is the bare stem, the तू command. आप takes दीजिए."], not("दिजिए", "दीजिए keeps the long vowel of the irregular command: दीजिए.")],
  "ir:3": [not("करइए", "करना is irregular, and its आप command is कीजिए."), m("दीजिए", "please give", "आराम कीजिए means “please rest”."), m("बैठिए", "please sit", "आराम कीजिए means “please rest”.")],
  "ir:4": [["पी", "पी is the bare stem, the तू command. आप takes पीजिए."], not("पिजिए", "पीना keeps its long vowel: पीजिए."), m("रखिए", "please put", "“Smoke” is सिग्रेट पीजिए.")],
  "ir:5": [["करना, लेना, देना, होना", "होना is not one of them. पीना is the fourth: पीजिए."], ["लेना, देना, पीना, लाना", "लाना is regular: लाइए. करना is the fourth: कीजिए."], ["करना, देना, पीना, बोलना", "बोलना is regular. लेना is the fourth: लीजिए."]],
  "ir:6": [["लीजिए, दीजिए", "These are the आप commands. तुम takes लो and दो."], ["लेना, देना", "These are the infinitives. तुम takes लो and दो."], ["लो, दे", "दे is the bare stem, the तू command. तुम takes दो."]],
  "ir:7": [["तुम ठंडा कॉफ़ी पियो ।", "ठंडा is masculine. कॉफ़ी is feminine, so ठंडी."], ["तुम ठंडी कॉफ़ी दो ।", "दो means “give”. “Have, drink” is पियो."], ["तुम ठंडी कॉफ़ी पीजिएगा ।", "पीजिएगा is the extra-polite command, for आप. तुम takes पियो."]],

  "ng:0": [m("भी", "too", "“Don't” in a तुम command is मत."), ["तो", "तो after पलंग पर would mean “at least”. “Don't” is मत."], ["पर", "पर means “on”, and the sentence already has it after पलंग. “Don't” is मत."]],
  "ng:1": [["ज़रा", "ज़रा softens a command: “just”, “a moment”. It is not negative."], ["क्या", "क्या asks a question. It is not negative."], m("जल्दी", "quickly", "It is not negative.")],
  "ng:2": [pp("का", ASK), pp("में", ASK), pp("तक", ASK)],
  "ng:3": [pp("पर", SAY), pp("में", SAY), pp("तक", SAY)],
  "ng:4": [pp("का", TELL), pp("पर", TELL), pp("तक", TELL)],
  "ng:5": [["तुम यह खाना मत खा ।", "खा is the तू command. With तुम it stays खाओ."], ["मत तुम यह खाना खाओ ।", "मत goes just before the verb."], ["तुम यह खाना मत खिलाओ ।", "खिलाओ means “feed” or “serve”. The verb stays खाओ."]],
  "ng:6": [["भी", "भी means “too”: “Please go there too”. It is not negative."], ["ज़रा", "ज़रा softens it: “Please just go there”. It is not negative."], ["तो", "तो does not make a command negative. “Don't” here is न."]],

  "ka:0": [pp("को", OWN), pp("से", OWN), pp("में", OWN)],
  "ka:1": [pp("को", OWN), pp("से", OWN), pp("में", OWN)],
  "ka:2": [pp("को", OWN), pp("से", OWN), pp("में", OWN)],
  "ka:3": [m("लड़की", "girl", "The sentence needs “boy”, लड़के."), ["लड़को", "लड़को is the form for calling out to boys. Before का, one boy is लड़के."], not("लड़कें", "-ें is a feminine plural ending. Before का, लड़का becomes लड़के.")],
  "ka:4": [["बच्चा", "बच्चा is the plain singular. Before के, the plural is बच्चों."], m("लड़कियों", "girls", "The sentence needs “children”, बच्चों."), not("बच्चें", "-ें is a feminine plural ending. Before के, the plural of बच्चा is बच्चों.")],
  "ka:5": [pp("को", OWN), pp("से", OWN), pp("में", OWN)],
  "ka:6": [m("उसके", "his” or “her", "The sentence needs “my”, मेरे."), m("तुम्हारे", "your", "The sentence needs “my”, मेरे."), ["मुझे", "मुझे means “to me”. “My” is मेरा, मेरे, मेरी."]],
  "ka:7": [["उसके", "उसके goes with a masculine plural or oblique noun. कुत्ता is direct singular, so उसका."], m("मेरा", "my", "The sentence needs “his”, उसका."), ["उसे", "उसे means “to him” or “him”. “His” is उसका."]],
  "ka:8": [["किसके", "किसके goes with a masculine plural or oblique noun. किताब is feminine, so किसकी."], ["उसकी", "उसकी means “his” or “her”: “Is this his book?”."], ["कौनसी", "कौनसी means “which”: “Which book is this?”."]],
  "ka:9": [["उनकी", "उनकी is feminine. बच्चे is masculine plural, so उनके."], m("मेरे", "my", "The sentence needs “their”, उनके."), ["उन्हें", "उन्हें means “to them” or “them”. “Their” is उनका, उनके, उनकी."]],
  "ka:10": [pp("को", OWN), pp("से", OWN), pp("में", OWN)],
  "ka:11": [["नौकरो", "नौकरो is the form for calling out to servants. Before का, the plural is नौकरों."], not("नौकरे", "a masculine noun ending in a consonant does not take -े. Before का, the plural is नौकरों."), m("बच्चों", "children", "The sentence needs “servants”, नौकरों.")],

  "ko:0": [pp("पर", GIVE), pp("में", GIVE), pp("तक", GIVE)],
  "ko:1": [["उसे", "उसे means “to him” or “to her”. The sentence needs “me”, मुझे."], ["हमें", "हमें means “to us”. The sentence needs “me”, मुझे."], ["तुम्हें", "तुम्हें means “to you”. The sentence needs “me”, मुझे."]],
  "ko:2": [pp("का", GIVE), pp("पर", GIVE), pp("में", GIVE)],
  "ko:3": [["मुझे", "मुझे पसंद नहीं means “I don't like”."], ["हमें", "हमें पसंद नहीं means “we don't like”."], ["तुम्हें", "तुम्हें पसंद नहीं means “you don't like”."]],
  "ko:4": [["उसे", "उसे is the short form of उस को."], ["तुम्हें", "तुम्हें is the short form of तुम को."], ["उनका", "उनका means “their”. It is not a form of उन को."]],
  "ko:5": [["मैं", "मैं has one: मुझ को becomes मुझे."], ["वह", "वह has one: उस को becomes उसे."], ["कौन", "कौन has one: किस को becomes किसे."]],
  "ko:6": [pp("पर", OBJ), pp("में", OBJ), pp("तक", OBJ)],
  "ko:7": [["को shows that the dog is the subject", "The subject is तुम, left unsaid. को marks a specific object."], ["को makes the command polite", "Politeness comes from the verb form. को marks a specific object."], ["Because कुत्ता is masculine", "Gender has nothing to do with it. को marks a specific object."]],
  "ko:8": [["मुझे", "मुझे means “me”: “Don't bring me here”."], ["हमें", "हमें means “us”: “Don't bring us here”."], ["उसके", "उसके means “his” and needs a noun after it. “Him” is उसे."]],
  "ko:9": [["उन्हें", "उन्हें means “them” for people farther away. “These people” is इन्हें."], ["इसे", "इसे is singular, “this one”. “These people” is इन्हें."], ["हमें", "हमें means “us”. “These people” is इन्हें."]],

  "mn:0": [["They really like tea.", "कॉफ़ी is coffee. Tea is चाय."], ["They really liked coffee.", "है is present: “like”, not “liked”."], ["Do they really like coffee?", "There is no क्या, and the sentence ends in a full stop."]],
  "mn:1": [["Raj, come here quickly.", "ज़रा means “a moment” or “just”. “Quickly” is जल्दी."], ["Raj, sit here a moment.", "आओ means “come”. “Sit” is बैठो."], ["Raj, bring it here a moment.", "आओ means “come”. “Bring” is लाओ."]],
  "mn:2": [["Please tell me that the servant is ill.", "उसे means “him” or “her”, not “me”."], ["Please tell him that the servant was ill.", "है is present: “is ill”."], ["Please tell him that the washerman is ill.", "नौकर means “servant”. A washerman is धोबी."]],
  "mn:3": [["Brother, give the dog some water.", "खिलाओ means “give something to eat”. Water is पानी."], ["Brother, wake the dog.", "खिलाओ means “feed”. “Wake” is जगाओ."], ["Brother, look at the dog.", "खिलाओ means “feed”. “Look” is देखो."]],
  "mn:4": [["Please wash these fruits in the kitchen.", "रखिए means “put”. “Wash” is धोइए."], ["Please put this fruit in the kitchen.", "ये means “these”."], ["Please put these fruits in the cupboard.", "रसोईघर means “kitchen”. A cupboard is अलमारी."]],
  "mn:5": [["Whose dogs are outside?", "कुत्ता and है are singular: one dog."], ["Whose horse is outside?", "कुत्ता means “dog”. A horse is घोड़ा."], ["Whose dog is inside?", "बाहर means “outside”."]],
  "mn:6": [["Which kurta is mine?", "आपका means “yours”."], ["Which kurtas are yours?", "कौनसा and है are singular: one kurta."], ["Which bag is yours?", "कुरता means “kurta”. A bag is थैला."]],
  "mn:7": [["Come early tomorrow night.", "सुबह means “morning”."], ["Go early tomorrow morning.", "आना means “come”."], ["Come late tomorrow morning.", "जल्दी means “early”."]],

  "us:0": [["बैठ", "बैठ is the bare stem, the तू command, the least polite."], ["बैठना", "बैठना is the infinitive, a command for later. It is not the most polite."], ["बैठा", "बैठा is not a command form."]],
  "us:1": [pp("पर", "कहना and पूछना take से for the person addressed."), pp("में", "कहना and पूछना take से for the person addressed."), pp("तक", "कहना and पूछना take से for the person addressed.")],
  "us:2": [["Extra politeness", "Extra politeness is the -इएगा form, as in बैठिएगा. The bare stem is intimate or blunt."], ["A command to several people", "Several people get the तुम command. The bare stem is intimate or blunt."], ["A negative command", "Negative commands add मत or न. The bare stem is intimate or blunt."]],
  "us:3": [["Only when it is plural", "Number does not matter. A specific object, and nearly always a person, takes को."], ["Only when it is a thing, never a person", "It is the other way round: a person nearly always takes को."], ["Only in negative commands", "को marks a specific object in any sentence."]],
  "us:4": [not("कों", "का never takes -ों. Before an oblique masculine noun it becomes के."), ["को", "को is a separate postposition. का becomes के."], ["कि", "कि means “that” and joins a clause. का becomes के."]],
  "us:5": [["कितना", "कितना agrees like an -ा adjective too, but it means “how much”."], ["कैसा", "कैसा agrees like an -ा adjective too, but it means “what kind of”."], ["क्या", "क्या means “what” and does not change."]]
};

const fake = {"लि": "li", "सुनन": "sunan", "करइए": "karie", "पिजिए": "pijie", "दिजिए": "dijie", "लड़कें": "laṛkẽ", "बच्चें": "baccẽ", "नौकरे": "naukre", "कों": "kõ"};
const later = {"किसके": "kiske", "लिखा": "likhā", "पढ़ा": "paṛhā", "बैठा": "baiṭhā", "लिखिए": "likhie", "लिखिएगा": "likhiegā", "जाइएगा": "jāiegā", "कीजिएगा": "kījiegā",
  "आइएगा": "āiegā", "पीजिएगा": "pījiegā", "देखो": "dekho", "रखो": "rakho", "नौकरो": "naukro", "धोइए": "dhoie"};

module.exports = {more, fake, later, few: []};
