"use strict";
// Unit 16: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit16.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const BASE = n => `The postposition agrees with the base noun ${n}.`;

const more = {
  "cj:0": [["मेरे", "मेरे is masculine plural or oblique. मदद is feminine: मेरी मदद."], m("उसकी", "his” or “her", "The sentence needs “my”, मेरी.")],
  "cj:1": [["के", `के is plural or oblique. ${BASE("इंतज़ार, masculine singular: का")}`], m("से", "from", "“Wait for” is का इंतज़ार."), m("में", "in", "“Wait for” is का इंतज़ार.")],
  "cj:2": [["के", `के is plural or oblique. ${BASE("देखभाल, feminine: की")}`], m("से", "from", "“Look after” is की देखभाल.")],
  "cj:3": [["किए", "किए is masculine plural. With ने the verb agrees with तारीफ़, feminine singular: की."], ["करता", "करता is the imperfective participle and needs an auxiliary. “Praised” is की."]],
  "cj:4": [["किए", "किए is plural. With ने the verb agrees with इस्तेमाल, masculine singular: किया."], ["करती", "करती is the imperfective participle and needs an auxiliary. “Used” is किया."]],
  "cj:5": [["खाकर", "खाकर means “having eaten”. Before की the infinitive is oblique: खाने."], ["खाया", "खाया is the perfective. Before की the infinitive is oblique: खाने."]],
  "cj:6": [["कीं", "कीं is plural. The passive agrees with तलाश, feminine singular: की."], ["करती", "The passive uses the perfective participle: की जा रही है."], ["करनी", "करनी is the infinitive. The passive uses the perfective participle: की."]],
  "cj:7": [["चोर ने सीता का पीछा किया ।", "This turns it round: “The thief followed Sita”."], ["सीता ने चोर की तलाश की ।", "तलाश करना means “search for”. “Follow” is पीछा करना."], ["सीता ने चोर का पीछा की ।", "की is feminine. With ने the verb agrees with पीछा, masculine: किया."]],
  "cj:8": [["किए", "किए is plural. With ने the verb agrees with किराया, masculine singular: किया."], ["करती", "करती is the imperfective participle. “Has reduced” is किया है."], ["करे", "करे is the subjunctive, and it does not go with है. The sentence needs किया."]],
  "cj:9": [["We needed your help.", "है is present: “need”."], ["We need their help.", "आपकी means “your”."], ["We don't need your help.", "There is no नहीं in the sentence."]],
  "cj:10": [["इस्तेमाल", "इस्तेमाल किया means “used”. “Waited” is इंतज़ार किया."], ["पीछा", "पीछा किया means “followed”. “Waited” is इंतज़ार किया."]],
  "cj:11": [["तलाश", "तलाश करना means “to search for”. “Arrange” is इंतज़ाम करना."], ["देखभाल", "देखभाल करना means “to look after”. “Arrange” is इंतज़ाम करना."]],

  "ev:0": [["के", "के is plural or oblique. शादी is feminine singular: की."], ["को", "को does not go here. “My brother's wedding” is मेरे भाई की शादी."], m("से", "from” or “with", "“My brother's wedding” is मेरे भाई की शादी.")],
  "ev:1": [["हुए", "हुए is plural. जन्म is masculine singular: हुआ."], ["होगा", "होगा is the future: “will be born”."], ["गया", "गया means “went”. “Was born” is जन्म हुआ."]],
  "ev:2": [["जाएगा", "जाएगा is the future. Here the event is past: हो गया."], ["जाता", "हो जाता needs an auxiliary and means a habit. “Passed away” is हो गया."], ["दिया", "होना does not take देना. “Passed away” is देहान्त हो गया."]],
  "ev:3": [["के", "के is plural or oblique. उद्घाटन is masculine singular: का."], m("से", "from", "“The hospital's opening” is अस्पताल का उद्घाटन."), m("में", "in", "“The hospital's opening” is अस्पताल का उद्घाटन.")],

  "yd:0": [["था", "था is past: “Did you remember?”. अब भी means “still”, now."], ["थी", "थी is past and feminine. गाना is masculine, and अब भी means now."], ["हूँ", "हूँ goes with मैं. The verb agrees with गाना, है."]],
  "yd:1": [["आई", "आई is past: “I missed my village”, once. A present feeling is आती है."], ["आतीं", "Only हैं takes the plural nasal, and याद is singular: आती है."], ["आएगी", "आएगी is the future, and it does not go with है."]],
  "yd:2": [["करना", "याद करना means “to remember” or “to miss”. “Remind” is याद दिलाना."], ["दिलाया", "दिलाया is the perfective. The command for later is the infinitive: दिलाना."], ["दिलाता", "दिलाता is the imperfective participle. The command for later is the infinitive: दिलाना."]],
  "yd:3": [["करना", "याद करना means “to remember” or “to learn by heart”. “Keep in mind” is याद रखना."], ["रखा", "रखा is the perfective. The command is the infinitive: याद रखना."], ["रखता", "रखता is the imperfective participle. The command is the infinitive: याद रखना."]],
  "yd:4": [["हमारा", "हमारा means “our”. With दिखाई देना the one who sees takes को, हमें."], ["हमसे", "हमसे means “from us”. With दिखाई देना the one who sees takes को, हमें."]],
  "yd:5": [["सुन", "सुन is the stem. “Hear” here is सुनाई देना."], ["सुनना", "सुनना is the infinitive. “Can't hear” is सुनाई नहीं देता."], ["याद", "याद देना is not used. “Hear” is सुनाई देना."]],
  "yd:6": [["Mother missed you a lot.", "करती हैं is present: “misses”."], ["Father misses you a lot.", "माँ means “Mother”."], ["Mother doesn't miss you at all.", "There is no नहीं in the sentence."]],

  "kh:0": [m("कोई", "someone", "“Anywhere” is कहीं."), m("यहाँ", "here", "“Anywhere” is कहीं.")],
  "kh:1": [["कुछ", "कुछ और means “something else”. “Somewhere else” is कहीं और."], ["कभी", "कभी और means “some other time”. “Somewhere else” is कहीं और."], ["वहीं", "वहीं means “right there”. “Somewhere else” is कहीं और."]],
  "kh:2": [["कुछ", "कुछ न कुछ means “something or other”. “Somewhere or other” is कहीं न कहीं."], ["कहाँ", "कहाँ asks “where?”. “Somewhere or other” is कहीं न कहीं."], ["यहीं", "यहीं means “right here”. “Somewhere or other” is कहीं न कहीं."]],
  "kh:3": [["कोई", "कोई before a number means “about”. “Much” before ज़्यादा is कहीं."], ["कुछ", "कुछ ज़्यादा means “a bit more”. “Much” is कहीं ज़्यादा."], ["यहाँ", "यहाँ means “here”. “Much” is कहीं ज़्यादा."]],
  "kh:4": [["तो", "तो does not fit here. “In case” is कहीं … न."], ["ही", "ही means “only”. “In case” is कहीं … न."], ["कि", "कि means “that”. “In case” is कहीं … न."]],
  "kh:5": [["You've definitely forgotten me.", "कहीं … तो नहीं asks hopefully: “You haven't …, have you?”."], ["Have I forgotten you?", "तुम means “you”: you are the one who might have forgotten."], ["When did you forget me?", "कहीं here does not ask “when”. It asks hopefully: “You haven't …, have you?”."]],
  "kh:6": [["कभी", "कभी means “ever”. “Utter fool” is मूर्ख कहीं का."], ["कुछ", "कुछ means “something”. “Utter fool” is मूर्ख कहीं का."], ["सब", "सब means “all”. “Utter fool” is मूर्ख कहीं का."]],
  "kh:7": [["कभी नहीं", "कभी नहीं means “never”."], ["कोई नहीं", "कोई नहीं means “nobody”."], ["कुछ नहीं", "कुछ नहीं means “nothing”."]],

  "rp:0": [["हम सबने दो दो रुपये दिए ।", "दो means “two”."], ["हम सबने दस दस रुपये लिए ।", "लिए means “took”."], ["हम सबने सौ सौ रुपये दिए ।", "सौ means “a hundred”."]],
  "rp:1": [["इस", "इस तरह के means “of this kind”. “All kinds” is तरह तरह के."], ["किसी", "किसी तरह के means “of some kind”. “All kinds” is तरह तरह के."], ["जिस", "जिस तरह के means “of the kind that”. “All kinds” is तरह तरह के."]],
  "rp:2": [["I told him all sorts of stories.", "उसने means “he”, and मुझे means “me”."], ["He told me all sorts of lies.", "कहानियाँ means “stories”."], ["He will tell me all sorts of stories.", "सुनाईं is past: “told”."]],
  "rp:3": [m("बड़े", "big", "“Lots of little” is छोटे छोटे."), not("छोटों", "an adjective never takes -ों: छोटे छोटे."), ["सब", "सब बच्चे means “all the children”. “Lots of little” is छोटे छोटे."]],
  "rp:4": [["Make some tea or something for the guests.", "नाश्ता means “snack” or “breakfast”. Tea is चाय."], ["Make some snacks or something for the children.", "मेहमानों means “guests”."], ["Buy some snacks or something for the guests.", "बनाओ means “make”."]],
  "rp:5": [["चाय-वाय", "चाय-वाय means “tea or something”. “Fine” is ठीक-ठाक."], ["नाश्ता-वाश्ता", "नाश्ता-वाश्ता means “snacks or something”. “Fine” is ठीक-ठाक."], ["नौकर-चाकर", "नौकर-चाकर means “servants”. “Fine” is ठीक-ठाक."]],
  "rp:6": [["Far from the hustle and bustle of the village there's a little town.", "शहर means “town” and गाँव means “village”."], ["In the middle of the hustle and bustle of the town there's a little village.", "दूर means “far”."], ["Far from the hustle and bustle of the town there's a big village.", "छोटा-सा means “little”."]],
  "rp:8": [["तीन", "दो तीन means “two or three”. “Two each” is दो दो."], not("दोओं", "“Both” is दोनों, and “two each” is दो दो."), ["चार", "दो चार means “a few”. “Two each” is दो दो."]],

  "ch:0": [["चाहे", "चाहे means “whether”, and it pairs with चाहे or या. “Either … or” is या तो … या."], ["जब", "जब means “when”. “Either … or” is या तो … या."], ["अगर", "अगर means “if”. “Either … or” is या तो … या."]],
  "ch:1": [["पर", "न बड़ा है पर साफ़ means “not big but clean”. “Neither … nor” is न … न."], ["तो", "तो does not fit here. “Neither … nor” is न … न."], ["नहीं", "नहीं does not pair with न. “Neither … nor” is न … न."]],
  "ch:2": [["या", "या pairs with या. With चाहे the sentence needs चाहे … चाहे."], ["अगर", "अगर means “if”. “Whether … or” is चाहे … चाहे."], ["जब", "जब means “when”. “Whether … or” is चाहे … चाहे."]],
  "ch:3": [["ही", "ही means “only”. “No matter what” is क्यों न."], ["कि", "कि means “that”. “No matter what” is क्यों न."], ["मत", "मत goes with commands. “No matter what” is क्यों न."]],
  "ch:4": [["Either keep quiet or come into the room.", "बाहर जाओ means “go out”."], ["Both keep quiet and leave the room.", "या तो … या means “either … or”."], ["Either keep quiet or leave the house.", "कमरे means “room”."]],
  "ch:5": [["चाहे तुम आओ या न आओ, मैं नहीं जाऊँगा ।", "नहीं makes it “I won't go”."], ["चाहे तुम आओ या न आओ, मैं जाऊँगी ।", "जाऊँगी is feminine. The speaker is a man."], ["अगर तुम आओ या न आओ, मैं जाऊँगा ।", "अगर means “if”. “Whether … or not” is चाहे … या न."]],
  "ch:6": [["He both came and phoned.", "न … न means “neither … nor”."], ["He didn't come, but he phoned.", "न उसका फ़ोन आया means he didn't phone either."], ["He neither came nor wrote.", "फ़ोन means “phone”."]],

  "mn:0": [["The police were searching for the thief.", "पीछा करना means “to chase”. Searching is तलाश."], ["The police are chasing the thief.", "थी is past: “were chasing”."], ["The police caught the thief.", "पीछा कर रही थी means “were chasing”."]],
  "mn:1": [["We are waiting for you.", "थे is past: “were waiting”."], ["We were waiting for them.", "आपका means “your”."], ["We were making arrangements for you.", "इंतज़ार means “waiting”. Arrangements are इंतज़ाम."]],
  "mn:2": [["Grandma remembers a few things from her childhood.", "बहुत सारी means “lots of”."], ["Grandpa remembers lots of things from his childhood.", "दादी means “Grandma”."], ["Grandma remembered lots of things from her childhood.", "हैं is present: “remembers”."]],
  "mn:3": [["My grandmother died before I was born.", "दादा जी means “grandfather”."], ["My grandfather died after I was born.", "पहले means “before”."], ["My grandfather was ill before I was born.", "देहान्त means “death”."]],
  "mn:4": [["This building used to be used as a school.", "अब means “now”, and किया जाता है is present."], ["This building is now used as a hospital.", "स्कूल is a school."], ["This building will be used as a school.", "किया जाता है is present: “is used”."]],
  "mn:5": [["From far away came the sound of someone crying.", "गाने means “singing”."], ["From nearby came the sound of someone singing.", "दूर means “far”."], ["From far away comes the sound of someone singing.", "दी is past: “came”."]],
  "mn:6": [["He has no experience of this work.", "There is no नहीं in the sentence."], ["He has a lot of experience of that work.", "इस means “this”."], ["I have a lot of experience of this work.", "उसे means “to him”: he has it."]],

  "us:0": [["ने, the marker of the doer", "Nothing agrees with ने. With ने the verb agrees with the base noun, इस्तेमाल."], ["nothing: किया never changes", "It would change with a feminine base noun, as in तारीफ़ की."], ["का, the postposition before it", "का itself agrees with इस्तेमाल. So does किया."]],
  "us:1": [["का shows respect, like जी", "Respect has nothing to do with it. का agrees with इंतज़ार, which is masculine."], ["बस का means the bus is the one waiting", "बस का इंतज़ार means “waiting for the bus”. का agrees with इंतज़ार."], ["इंतज़ार is feminine, but का is used before vehicles", "इंतज़ार is masculine, and that is why का is used."]],
  "us:2": [["हुआ itself", "हुआ is the verb. Its subject is the event, जन्म."], ["मेरी, the possessive", "मेरी goes with बेटी. The subject is the event, जन्म."], ["में, the postposition", "A postposition is never the subject. The subject is जन्म."]],
  "us:3": [["देखभाल करना", "देखभाल करना takes ने in the perfective. दिखाई देना and सुनाई देना do not."], ["इंतज़ार करना", "इंतज़ार करना takes ने in the perfective. दिखाई देना and सुनाई देना do not."], ["इस्तेमाल करना", "इस्तेमाल करना takes ने in the perfective. दिखाई देना and सुनाई देना do not."]],
  "us:4": [["“please”", "The echo word adds “or something like that”."], ["“not”", "The echo word adds “or something like that”."], ["“only”", "The echo word adds “or something like that”."]],
  "us:5": [["नाश्ता-वाश्ता", "वाश्ता is an echo of नाश्ता, with no meaning of its own."], ["ठीक-ठाक", "ठाक is an echo of ठीक, with no meaning of its own."], ["गप-शप", "शप is an echo of गप, with no meaning of its own."]],
  "us:6": [["a command", "Repetition can show distribution: “each”, “separately”."], ["politeness", "Repetition can show distribution: “each”, “separately”."], ["the plural only", "It shows more than plural: “each”, “separately”."]]
};

const fake = {"छोटों": "choṭõ", "दोओं": "doõ"};
const later = {"करनी": "karnī", "ठाक": "ṭhāk", "दिलाता": "dilātā", "दिलाया": "dilāyā", "वाश्ता": "vāśtā", "शप": "śap"};

module.exports = {more, fake, later, few: []};
