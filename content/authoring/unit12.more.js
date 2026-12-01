"use strict";
// Unit 12: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit12.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const CP = "“Having …, after …ing” is the stem + कर, the conjunctive participle.";
const subj = (name, w, en, rule) => [w, `${w.replace(name + " ", "")} means “${en}”. ${rule}`];
const NONE = (verb, name) => `${verb}, so ${name} stays direct, with no postposition.`;

const more = {
  "cp:0": [["नहाना", `नहाना is the infinitive. ${CP}`], ["नहाएगा", `नहाएगा is the future, and two finite verbs can't stand side by side. ${CP}`]],
  "cp:1": [["पहुँचते", `पहुँचते is the imperfective participle. ${CP}`], ["पहुँचेंगे", `पहुँचेंगे is the future, and two finite verbs can't stand side by side. ${CP}`], not("पहुँचनाकर", "कर follows the stem, not the infinitive: पहुँचकर.")],
  "cp:2": [["करता", "करता is the imperfective participle. करना is irregular here: करके."], ["करना", "करना is the infinitive. करना is irregular here: करके."]],
  "cp:3": [["जाती", `जाती is the imperfective participle. ${CP}`], ["आकर", "आकर means “having come”. The sentence needs “having gone”, जाकर."]],
  "cp:4": [subj("पिंकी", "पिंकी से", "from Pinki” or “with Pinki", NONE("The main verb सो गई takes no ने", "पिंकी")), subj("पिंकी", "पिंकी का", "Pinki's", NONE("The main verb सो गई takes no ने", "पिंकी")), subj("पिंकी", "पिंकी में", "in Pinki", NONE("The main verb सो गई takes no ने", "पिंकी"))],
  "cp:5": [["चलकर", "चलकर means “walking”. The sentence needs “running”, दौड़कर."], ["दौड़ेंगे", `दौड़ेंगे is the future, and two finite verbs can't stand side by side. ${CP}`]],
  "cp:6": [["भूलकर", "भूलकर means “forgetting” or “by mistake”. “Deliberately” is जान-बूझकर."], ["दौड़कर", "दौड़कर means “running”. “Deliberately” is जान-बूझकर."], ["नहाकर", "नहाकर means “after bathing”. “Deliberately” is जान-बूझकर."]],
  "cp:7": [["लेकर", "राज को लेकर means “bringing Raj along”. “Except” is छोड़कर."], ["देखकर", "राज को देखकर means “on seeing Raj”. “Except” is छोड़कर."], ["मिलकर", "मिलकर means “together” or “having met”. “Except” is छोड़कर."]],
  "cp:8": [["जाकर", "जाकर means “having gone”. “Via” is होकर."], ["आकर", "लखनऊ से आकर means “having come from Lucknow”. “Via” is होकर."], ["लौटकर", "लौटकर means “having returned”. “Via” is होकर."]],
  "cp:9": [["मोहन ने घर लौटकर अख़बार पढ़ी ।", "पढ़ी is feminine. With ने the verb agrees with अख़बार, which is masculine: पढ़ा."], ["मोहन ने घर लौटकर अख़बार पढ़ता ।", "पढ़ता is the imperfective participle and needs an auxiliary. The main verb is पढ़ा."], ["मोहन को घर लौटकर अख़बार पढ़ा ।", "पढ़ना takes ने in the perfective, not को, मोहन ने."]],
  "cp:10": [["खाना खाकर हम बाज़ार जाकर ।", "The sentence has no main verb. जाकर must become गए."], ["खाना खाने हम बाज़ार गए ।", "खाना खाने गए means “went to eat”, for purpose. “After eating” is खाकर."]],
  "cp:11": [["किया", "किया is the perfective. “Please” is कृपा करके."], ["करना", "करना is the infinitive. “Please” is कृपा करके."], ["करता", "करता is the imperfective participle. “Please” is कृपा करके."]],

  "tm:0": [["बजकर", "बजकर is used with minutes past the hour: एक बजकर दस मिनट. “One o'clock” is एक बजा."], ["बजेगा", "बजेगा is the future: “Will it strike one?”."], ["बजी", "बजी is feminine. The time agrees with the masculine: एक बजा."]],
  "tm:1": [["बजने", "बजने में is used for minutes to the hour. “Half past four” is साढ़े चार बजे."], ["बजी", "बजी is feminine. Above one, the time is masculine plural: बजे."], ["बजेंगे", "बजेंगे is the future: “It will be half past four”."]],
  "tm:2": [["फ़िल्म ढाई बजे शुरू होगी ।", "ढाई means “two and a half”: half past two."], ["फ़िल्म पौने दो बजे शुरू होगी ।", "पौने दो means “a quarter to two”."], ["फ़िल्म एक बजे शुरू होगी ।", "एक बजे means “at one o'clock”."]],
  "tm:3": [["साढ़े दो", "साढ़े is not used with one and two. Half past two is ढाई."], ["पौने दो", "पौने दो means “a quarter to two”."], ["दो", "दो बजे means “at two o'clock”."]],
  "tm:4": [["साढ़े", "साढ़े सात means “half past seven”."], ["आधा", "आधा means “half”, and it is not used for clock time."], ["डेढ़", "डेढ़ means “one and a half”, half past one, and it is not used before a number."]],
  "tm:5": [["बजना", "बजना is the infinitive. Before में it becomes बजने."], ["बजा", "बजा is used for one o'clock. Minutes to the hour need बजने में."], ["बजते", "बजते is the imperfective participle. Minutes to the hour need बजने में."]],
  "tm:6": [["बजा", "बजा is used for one o'clock. Minutes past the hour need बजकर."], ["बजने", "बजने में is used for minutes to the hour. “Past” is बजकर."]],
  "tm:7": [["बजने", "बजने में is used for minutes to the hour. “At one” is एक बजे."], ["बजेगा", "बजेगा is the future: “it will strike one”. “At one” is एक बजे."], ["बजता", "बजता is the imperfective participle. “At one” is एक बजे."]],
  "tm:8": [["चुके", "बज चुके हैं means “it has already struck five”. “Is striking” is बज रहे हैं."], ["सकते", "बज सकते हैं means “it can strike”. “Is striking” is बज रहे हैं."], ["रहीं", "रहीं is feminine plural. Time is masculine: बज रहे हैं."]],
  "tm:9": [["It's twelve o'clock.", "बजनेवाले हैं means “is about to strike”."], ["It's a quarter to twelve.", "That would be पौने बारह बजे हैं."], ["It struck twelve a moment ago.", "बजनेवाले हैं looks ahead: “is about to strike”."]],
  "tm:10": [["in the early morning", "That is the first watch, पहले पहर. तीसरे पहर is the afternoon."], ["at night", "तीसरे पहर is the third watch of the day, the afternoon."], ["on the third day", "That would be तीसरे दिन. पहर is a watch of the day."]],
  "tm:11": [["डेढ़", "डेढ़ means “one and a half”, and it is not used before another number."], ["ढाई", "ढाई means “two and a half”, and it is not used before another number."], ["ठीक", "ठीक नौ बजे means “at exactly nine”."]],

  "md:0": [["सकते", "सकते is plural. मैं is singular: सकता."], ["चुका", "नहीं आ चुका means “haven't already come”. “Can't” is नहीं आ सकता."], ["सकतीं", "सकतीं is feminine plural. The speaker is one man: सकता."]],
  "md:1": [subj("सीता", "सीता से", "from Sita” or “with Sita", NONE("सकना never takes ने", "सीता")), subj("सीता", "सीता का", "Sita's", NONE("सकना never takes ने", "सीता")), subj("सीता", "सीता में", "in Sita", NONE("सकना never takes ने", "सीता"))],
  "md:2": [["सकता", "सकता is masculine singular. तुम takes the plural, and this is asked of a woman: सकती."], ["चुकी", "चल चुकी हो means “have already come”. “Can” is चल सकती हो."], ["सकी", "सकी is past. With हो, the present needs सकती."]],
  "md:3": [["सका", "सका is past: “couldn't get”. Here कल means “tomorrow”."], ["सकता", "सकता needs an auxiliary, and here कल means “tomorrow”: सकेगा."], ["सकूँगा", "सकूँगा goes with मैं. राज takes सकेगा."]],
  "md:4": [["पाते", "पाते is the imperfective: “don't manage”, as a habit. “Didn't manage” is पाए."], ["पाएँगे", "पाएँगे is the future: “won't manage”."], ["चुके", "नहीं सुन चुके means “haven't already heard”. “Didn't manage” is नहीं सुन पाए."]],
  "md:5": [["मैं तुम्हारी आवाज़ नहीं सुन पा रही हूँ ।", "रही is feminine. The speaker is a man."], ["मैं तुम्हारी आवाज़ नहीं सुन चुका हूँ ।", "सुन चुका means “have already heard”. “Manage” is पाना."], ["मैं तुम्हारी आवाज़ नहीं सुन रहा हूँ ।", "This says only “I'm not hearing it”. “Manage to” needs पा, सुन पा रहा हूँ."]],
  "md:6": [["सकता", "देख सकता हूँ means “I can see”. “Have already seen” is देख चुका हूँ."], ["रहा", "देख रहा हूँ means “I am watching”. “Have already seen” is देख चुका हूँ."]],
  "md:7": [subj("पिंकी", "पिंकी से", "from Pinki” or “with Pinki", NONE("चुकना never takes ने", "पिंकी")), subj("पिंकी", "पिंकी का", "Pinki's", NONE("चुकना never takes ने", "पिंकी")), subj("पिंकी", "पिंकी में", "in Pinki", NONE("चुकना never takes ने", "पिंकी"))],
  "md:8": [["नहीं, वह अभी पत्र नहीं पढ़ सकता है ।", "पढ़ सकता means “can read”. “Hasn't read yet” is नहीं पढ़ा है."], ["नहीं, उसने अभी पत्र पढ़ा है ।", "This says he has read it. The answer needs नहीं before the verb."], ["नहीं, उसने अभी पत्र नहीं पढ़ी है ।", "पढ़ी is feminine. With ने the verb agrees with पत्र, which is masculine."]],
  "md:9": [["मैं हिन्दी बोलकर सकता हूँ ।", "सकना follows the bare stem: बोल सकता."], ["मैं हिन्दी बोल सकता ।", "A positive sentence keeps its auxiliary: बोल सकता हूँ."], ["मैं हिन्दी बोल चुका हूँ ।", "बोल चुका means “have already spoken”. “Can speak” is बोल सकता."]],
  "md:10": [["रहा", "आ रहा होगा means “must be coming”. “Will have already come” is आ चुका होगा."], ["सकता", "सकता does not fit with होगा here. “Will have already come” is आ चुका होगा."], ["पाया", "आ पाया होगा means “must have managed to come”. “Already” is चुका."]],

  "cv:0": [["दिया", "सोना does not take देना as a second verb. “Fell asleep” is सो गया."], ["लिया", "सोना does not take लेना as a second verb. “Fell asleep” is सो गया."], ["सकता", "सो सकता means “can sleep”. “Fell asleep” is सो गया."]],
  "cv:1": [subj("मोहन", "मोहन से", "from Mohan” or “with Mohan", NONE("जाना, the second verb, takes no ने", "मोहन")), subj("मोहन", "मोहन का", "Mohan's", NONE("जाना, the second verb, takes no ने", "मोहन")), subj("मोहन", "मोहन में", "in Mohan", NONE("जाना, the second verb, takes no ने", "मोहन"))],
  "cv:2": [["गए", "ने cannot go with जाना as the second verb. Washing for oneself is धो लिए."], ["लीं", "लीं is feminine plural. With ने the verb agrees with कपड़े, masculine plural: लिए."], ["लेगी", "लेगी is the future, and it does not go with ने. The sentence needs लिए."]],
  "cv:3": [subj("राज", "राज से", "from Raj” or “with Raj", "तोड़ देना takes ने in the perfective: राज ने."), subj("राज", "राज का", "Raj's", "तोड़ देना takes ने in the perfective: राज ने."), subj("राज", "राज में", "in Raj", "तोड़ देना takes ने in the perfective: राज ने.")],
  "cv:4": [["ली", "बना ली means “made for herself”. Tea made for me is बना दी."], ["गई", "ने cannot go with जाना as the second verb. Made for me is बना दी."], ["दे", "दे is the stem. With ने the verb is perfective: बना दी."]],
  "cv:5": [["राज, दादी का पत्र सुन लो ।", "सुन लो means “listen to”. Reading it out to her is पढ़कर सुना दो."], ["राज, दादी का पत्र लिख दो ।", "लिख दो means “write it for her”. Reading it out to her is पढ़कर सुना दो."], ["राज, दादी का पत्र पढ़ गया ।", "This is a statement in the past, not a request."]],
  "cv:6": [["गईं", "गईं is plural. चाबी is singular: खो गई."], ["ली", "खोना with लेना is not used. “Got lost” is खो गई."], ["रही", "खो रही needs an auxiliary and means “is getting lost”. “Got lost” is खो गई."]],
  "cv:7": [["लिया", "बदल लिया needs someone who changed something for himself. The town itself changed: बदल गया."], ["गए", "गए is plural. शहर is singular: बदल गया."], ["सका", "बदल सका means “managed to change”. The town has changed: बदल गया."]],
  "cv:8": [["दिया", "हो दिया is not used. “Turned cold” is हो गया."], ["लिया", "हो लिया is not used here. “Turned cold” is हो गया."], ["सका", "हो सका means “managed to be”. “Turned cold” is हो गया."]],
  "cv:9": [["गए", "गए is masculine plural. बस is feminine singular: आ गई."], ["रही", "आ रही है means “is coming”. “Has arrived” is आ गई है."], ["सकती", "आ सकती है means “can come”. “Has arrived” is आ गई है."]],
  "cv:10": [["आज राज ने अख़बार नहीं पढ़ गया ।", "ने does not go with जाना as the second verb, and negatives rarely use compounds."], ["आज राज अख़बार नहीं पढ़ा ।", "पढ़ना takes ने in the perfective: राज ने."], ["आज राज ने अख़बार नहीं पढ़ी ।", "पढ़ी is feminine. With ने the verb agrees with अख़बार, which is masculine."]],

  "cb:0": [["आई", "आई is feminine. पिता जी is masculine plural: आए."], ["आएँगे", "आएँगे is the future: “will come back”."], ["दिए", "लौटना does not take देना. “Came back” is लौट आए."]],
  "cb:1": [["लीजिए", "ले लीजिए means “take for yourself”. “Take them to school” is ले जाइए."], ["दीजिए", "ले दीजिए is not used here. “Take them to school” is ले जाइए."], ["जाता", "ले जाता needs an auxiliary and means a habit. The request is ले जाइए."]],
  "cb:2": [subj("सीता", "सीता से", "from Sita” or “with Sita", NONE("ले आना takes no ने", "सीता")), subj("सीता", "सीता का", "Sita's", NONE("ले आना takes no ने", "सीता")), subj("सीता", "सीता में", "in Sita", NONE("ले आना takes no ने", "सीता"))],
  "cb:3": [["चलीं", "चलीं is plural. Sangeeta is one woman: चली गई."], ["चलती", "चला जाना uses the perfective participle, not the imperfective: चली गई."], ["आ", "आ गई means “came”. “Went away” is चली गई."]],
  "cb:4": [["दिया", "निकलना does not take देना. “Came out” is निकल आया."], ["लिया", "निकलना does not take लेना. “Came out” is निकल आया."], ["आएगा", "आएगा is the future. “Came out” is निकल आया."]],
  "cb:5": [["ले आना and ले जाना mean the same", "ले आना means “bring” and ले जाना means “take away”."], ["ले आना is for people, ले जाना for things", "Both work for people and things. ले आना means “bring” and ले जाना “take away”."], ["ले जाना takes ने, ले आना does not", "Neither takes ने. ले आना means “bring” and ले जाना “take away”."]],
  "cb:6": [["Usha forgot her books.", "ले गई means “took away”."], ["Usha took my books away.", "अपनी means “her own”."], ["Usha took her book away.", "किताबें is plural: “books”."]],

  "mn:0": [["Raj came early on purpose.", "देर से means “late”."], ["Raj will come late on purpose.", "आया is past: “came”."], ["Raj came late with his friend.", "जान-बूझकर means “on purpose”."]],
  "mn:1": [["All the children except Pinki went out.", "सो गए means “went to sleep”."], ["All the children including Pinki went to sleep.", "छोड़कर here means “except”."], ["All the children except Pinki are sleeping.", "सो गए is past: “went to sleep”."]],
  "mn:2": [["Will you come today or not?", "कल means “tomorrow” here."], ["Will you go today or tomorrow?", "आओगे means “will come”."], ["You will come today, not tomorrow.", "This is a question, and कि here means “or”."]],
  "mn:3": [["My little brother goes to sleep at night.", "तीसरे पहर means “in the afternoon”."], ["My little brother went to sleep in the afternoon.", "सो जाता है is a habit: “goes to sleep”."], ["My big brother goes to sleep in the afternoon.", "छोटा means “little” or “younger”."]],
  "mn:4": [["You realized what he meant.", "वह means “he”, and तुम्हारी means “your”."], ["He will understand what you mean.", "समझ गया is past: “understood”."], ["He told you what he meant.", "समझ गया means “understood”."]],
  "mn:5": [["Sita reached home at twenty past ten.", "निकली means “left”."], ["Sita left home at ten past ten.", "बीस मिनट means “twenty minutes”."], ["Sita left home at twenty past nine.", "दस means “ten”."]],
  "mn:6": [["You must go home now.", "सकते हैं means “can”."], ["You can come home now.", "जा means “go”."], ["You could go home then.", "अब means “now”, and सकते हैं is present."]],

  "us:0": [["Only when the participle is करके", "करके is no different. Only the main verb decides about ने."], ["Yes, if the participle comes first, as in खाकर", "Word order makes no difference. Only the main verb decides about ने."], ["Only in the future, as in जाएगा", "ने is used only in the perfective, and only the main verb decides it."]],
  "us:1": [["Only सकना", "सकना never takes ने, and nor do पाना and चुकना."], ["Only पाना", "पाना never takes ने after a stem, and nor do सकना and चुकना."], ["Only when the object is feminine", "The object makes no difference. None of them takes ने."]],
  "us:2": [m("जाना", "to go", "It is used in the continuous: जा रहा है."), m("लेना", "to take", "It is used in the continuous: ले रहा है."), m("सोना", "to sleep", "It is used in the continuous: सो रहा है.")],
  "us:3": [["Never: वह बेच दिया", "When both verbs are ने verbs, the compound takes ने, उसने बेच दिया."], ["Always: उसने सो दिया", "सोना is not a ने verb, and सो दिया is not used. Both verbs must be ने verbs."], ["Only when the object has को, उसने गिलास को तोड़ दिया", "को on the object makes no difference. Both verbs must be ने verbs."]],
  "us:4": [["The action is done carelessly", "लेना suggests the benefit flows towards the doer."], ["The action is done for someone else", "That is देना. लेना suggests the benefit flows towards the doer."], ["The action is repeated", "लेना suggests the benefit flows towards the doer."]],
  "us:5": [["Politeness", "जाना adds completeness or a change of state."], ["Repetition", "जाना adds completeness or a change of state."], ["The future", "जाना adds completeness or a change of state, in any tense."]],
  "us:6": [["They sound rude", "They express manner, and an action that didn't happen has no manner."], ["They are only used in commands", "They are used in every tense. They express manner, which a negative lacks."], ["नहीं cannot go with them", "It can, but rarely does: an action that didn't happen has no manner."]],
  "us:7": [["लौट agrees (लौटी आई) and चला does not", "It is the other way round: लौट is a bare stem, and चला agrees, as in चली गई."], ["Both are infinitives: लौटना, चलना", "Neither is an infinitive. लौट is a bare stem, and चला a participle that agrees."], ["चला is a command, like चलो", "चला is a participle that agrees: चली गई."]]
};

const fake = {"पहुँचनाकर": "pahũcnākar"};
const later = {"आकर": "ākar", "चलीं": "calī̃", "दौड़ेंगे": "dauṛẽge", "नहाएगा": "nahāegā", "पाएँगे": "pāẽge", "पाते": "pāte", "बजते": "bajte", "बजेगा": "bajegā", "बजेंगे": "bajẽge", "बोलकर": "bolkar", "लेकर": "lekar", "सकूँगा": "sakū̃gā"};

module.exports = {more, fake, later, few: []};
