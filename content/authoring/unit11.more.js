"use strict";
// Unit 11: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit11.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const part = (w, need) => [w, `${w} is the imperfective participle, for habits, and it needs an auxiliary. The sentence needs the perfective, ${need}.`];
const fut = (w, need) => [w, `${w} is the future. The sentence needs the perfective, ${need}.`];
const NE = "With ने, the verb agrees with the object.";

const more = {
  "in:0": [["पहुँचे", "पहुँचे is masculine plural. Sita is one woman: पहुँची."], part("पहुँचती", "पहुँची"), fut("पहुँचेगी", "पहुँची")],
  "in:1": [["लौटी", "लौटी is feminine. मेरे दोस्त is masculine plural: लौटे."], fut("लौटेंगे", "लौटे"), part("लौटते", "लौटे")],
  "in:2": [["गए", "गए is masculine plural. Pinki is one girl: गई."], fut("जाएगी", "गई"), m("आई", "came", "The sentence needs “went”, गई.")],
  "in:3": [["हुईं", "हुईं is plural. एक दुर्घटना is singular: हुई."], ["हुए", "हुए is masculine plural. दुर्घटना is feminine singular: हुई."], part("होती", "हुई")],
  "in:4": [["आई", "आई is feminine. Father is a man, and takes the plural of respect: आए."], fut("आएँगे", "आए"), m("गए", "went", "The sentence needs “came”, आए.")],
  "in:5": [["गईं", "गईं is feminine plural. This is asked of a man."], ["जाते", "जाते हो means “Do you go?”, a habit. “Have you been?” is गए हो."], not("गएँ", "the masculine plural has no nasal: गए.")],
  "in:6": [["गया", "गया is masculine singular. माँ और दादी are feminine plural."], ["जाती", "जाती हैं means “go”, as a habit. “Have gone” is गई हैं."], m("आई", "come", "The sentence needs “gone”, गई.")],
  "in:7": [["रोए", "रोए is plural. The child is one boy: रोया."], part("रोता", "रोया"), m("हँसा", "laughed", "The sentence needs “cried”, रोया.")],
  "in:8": [["मिले", "मिले is masculine plural. The speaker is a woman: मिली."], fut("मिलूँगी", "मिली"), part("मिलती", "मिली")],
  "in:9": [["आईं", "आईं is feminine plural. मज़ा is masculine singular: आया."], part("आता", "आया"), ["हुआ", "मज़ा goes with आना, मज़ा आया."]],
  "in:10": [["आए", "आए is masculine plural. नींद is feminine singular: आई."], part("आती", "आई"), ["हुई", "नींद goes with आना, नींद आई."]],
  "in:11": [part("लाता", "लाया"), fut("लाएगा", "लाया"), ["लिया", "लिया is from लेना, “took”. “Brought” is लाया."]],

  "ne:0": [["बेचा", `बेचा is masculine singular. ${NE} साड़ियाँ is feminine plural: बेचीं.`], part("बेचती", "बेचीं"), m("ख़रीदीं", "bought", "The sentence needs “sold”, बेचीं.")],
  "ne:1": [part("गाती", "गाया"), ["गाईं", `गाईं is feminine plural. ${NE} गीत is masculine singular: गाया.`], m("सुना", "heard", "The sentence needs “sang”, गाया.")],
  "ne:2": [["भेजे", `भेजे is masculine plural. ${NE} साड़ी is feminine singular: भेजी.`], part("भेजता", "भेजी"), m("दी", "gave", "The sentence needs “sent”, भेजी.")],
  "ne:3": [["देखा", `देखा is masculine singular. ${NE} फ़िल्में is feminine plural: देखीं.`], part("देखतीं", "देखीं"), m("बनाईं", "made", "The sentence needs “saw”, देखीं.")],
  "ne:4": [["थे", "बेचे थे means “had sold”. “Has sold” is बेचे हैं."], ["हूँ", "हूँ goes with मैं. With ने the auxiliary agrees with कैमरे, हैं."], ["होंगे", "बेचे होंगे means “must have sold”. “Has sold” is बेचे हैं."]],
  "ne:5": [["बनाए", `बनाए is masculine plural. ${NE} चाय is feminine singular: बनाई.`], part("बनाती", "बनाई"), m("पी", "drank", "The sentence needs “made”, बनाई.")],
  "ne:6": [["है", "उठाया है means “has picked up”. “Had picked up” is उठाया था."], ["हो", "उठाया हो means “may have picked up”."], ["होगा", "उठाया होगा means “must have picked up”."]],
  "ne:7": [m("सुना", "heard", "“Sang to” someone is सुनाया."), part("सुनाती", "सुनाया"), ["सुनाईं", `सुनाईं is feminine plural. ${NE} गीत is masculine singular: सुनाया.`]],
  "ne:8": [m("पूछा", "asked", "The sentence needs “said”, कहा."), part("कहती", "कहा"), fut("कहेगी", "कहा")],
  "ne:9": [["पहने", `पहने is masculine plural. ${NE} साड़ी is feminine singular: पहनी.`], ["पहनती", "पहनती है means “wears”, as a habit. “Has put on” is पहनी है."], m("ख़रीदी", "bought", "The sentence needs “put on”, पहनी.")],

  "ir:0": [part("करता", "किया"), ["हुआ", "ख़त्म हुआ means the work finished by itself. With ने, Mohan finished it: ख़त्म किया."], ["कीं", `कीं is feminine plural. ${NE} काम is masculine singular: किया.`]],
  "ir:1": [["दिए", `दिए is plural. ${NE} तोहफ़ा is singular: दिया.`], m("लिया", "took", "The sentence needs “gave”, दिया."), part("देता", "दिया")],
  "ir:2": [["लीं", `लीं is plural. ${NE} किताब is singular: ली.`], ["दी", "उधार दी means “lent”. “Borrowed” is उधार ली."], part("लेती", "ली")],
  "ir:3": [part("पीते", "पिया"), m("खाया", "ate", "The sentence needs “drank”, पिया."), ["पीं", `पीं is feminine plural. ${NE} दूध is masculine singular: पिया.`]],
  "ir:4": [["किए", `किए is masculine plural. ${NE} शिकायत is feminine singular: की.`], part("करते", "की"), ["हुई", "शिकायत हुई means “a complaint was made”, with no one doing it. With ने, शिकायत की."]],
  "ir:5": [["लड़कियों ने ठंडी पानी पी ।", "पानी is masculine. With ने the verb agrees with पानी, ठंडा पानी पिया."], ["लड़कियाँ ने ठंडा पानी पिया ।", "A noun before ने is oblique: लड़कियों ने."], ["लड़कियों ने ठंडा पानी पिए ।", "पिए is plural. पानी is singular: पिया."]],
  "ir:6": [["लेया, लेए, लेई, लेईं", "लेना is irregular: लिया, लिए, ली, लीं."], ["दिया, दिए, दी, दीं", "These are from देना, “to give”."], ["लूँ, ले, लें, लो", "These are subjunctive forms of लेना."]],

  "pr:0": [["आपने", "आपने is for आप. This is said to तुम."], ["मैंने", "मैंने means “I” before ने, “Where did I buy this book?”."], m("तुम्हारे", "your", "Before ने, तुम stays तुम, तुमने.")],
  "pr:1": [["मैंने", "मैंने means “I”: “I heard a good song”."], m("उसका", "his” or “her", "Before ने, वह becomes उस, उसने."), ["हमने", "हमने means “we”: “We heard a good song”."]],
  "pr:2": [["उन्हें", "उन्हें means “to them” or “them”. Before ने, वे becomes उन्होंने."], m("उनका", "their", "Before ने, वे becomes उन्होंने."), ["तुमने", "तुमने means “you”. The sentence needs “they”, उन्होंने."]],
  "pr:3": [["किसे", "किसे means “to whom” or “whom”. Before ने, कौन becomes किसने."], m("किसका", "whose", "Before ने, कौन becomes किसने."), ["किसीने", "किसीने means “someone”: “Did someone open this door?”."]],
  "pr:4": [["आपको", "आपको means “to you”. Before ने, आपने."], m("आपका", "your", "Before ने, आप stays आप, आपने."), ["उन्होंने", "उन्होंने means “they”, or “he” with respect. The question is to you: आपने."]],
  "pr:5": [["मैं", "मैं is direct. Before ने it is मैंने."], m("मेरा", "my", "Before ने, मैं becomes मैंने."), ["हमने", "हमने means “we”: “We did a lot of work”."]],
  "pr:6": [m("इसका", "his” or “its", "Before ने, यह becomes इसने."), ["उसने", "उसने is “that person”. The sentence needs “this person”, इसने."], ["यह", "यह is direct. Before ने it becomes इसने."]],

  "ko:0": [part("बुलाती", "बुलाया"), ["बुलाईं", "बुलाईं is feminine plural. When the object has को, the verb is masculine singular: बुलाया."], m("बताया", "told", "The sentence needs “called”, बुलाया.")],
  "ko:1": [["देखी", "देखी is feminine. When the object has को, the verb is masculine singular: देखा."], part("देखते", "देखा"), m("सुना", "heard", "The sentence needs “saw”, देखा.")],
  "ko:2": [["राज ने दोनों गाड़ियों को चलाए ।", "चलाए is plural. When the object has को, the verb is masculine singular: चलाया."], ["राज दोनों गाड़ियों को चलाया ।", "चलाना takes ने in the perfective: राज ने."], ["राज ने दोनों गाड़ियों को चलाई ।", "चलाई is feminine. When the object has को, the verb is masculine singular: चलाया."]],
  "ko:3": [["लिखीं", "लिखीं is feminine plural. With no object, the verb is masculine singular: लिखा."], part("लिखती", "लिखा"), m("पढ़ा", "read", "The sentence needs “wrote”, लिखा.")],
  "ko:4": [["मोहन मेरे लिए एक तोहफ़ा लाता ।", "लाता is the imperfective participle and needs an auxiliary. “Brought” is लाया."], ["मोहन मेरा एक तोहफ़ा लाया ।", "मेरा एक तोहफ़ा means “a present of mine”. “For me” is मेरे लिए."], ["मोहन मेरे लिए एक तोहफ़ा दिया ।", "दिया means “gave”, and देना takes ने. “Brought” is लाया."]],
  "ko:5": [["हैं", "लाए हैं means “have brought”. “Had brought” is लाए थे."], ["हों", "लाए हों means “may have brought”."], ["थीं", "थीं is feminine plural. लाना takes no ने, so the verb agrees with राज और प्रताप, थे."]],
  "ko:6": [["समझीं", `समझीं is feminine plural. ${NE} सवाल is masculine singular: समझा.`], part("समझती", "समझा"), m("पूछा", "asked", "The sentence needs “understood”, समझा.")],
  "ko:7": [["औरतें कल शाम को लौटी ।", "लौटी is singular. औरतें is plural: लौटीं."], ["औरतें कल शाम को लौटेंगी ।", "लौटेंगी is the future: “will return”."], ["औरतें कल शाम को लौटती थीं ।", "लौटती थीं means “used to return”."]],

  "te:0": [["उषा बनारस गई होगी ।", "गई होगी means “must have gone”. “Had gone” is गई थी."], ["उषा बनारस गया था ।", "गया is masculine. Usha is a woman."], ["उषा बनारस जा रही थी ।", "जा रही थी means “was going”."]],
  "te:1": [["हैं", "हैं is plural. Mohan is one man, and “may have” is पहुँचा हो."], ["था", "पहुँचा था means “had reached”."], ["होगी", "होगी is feminine. Mohan is a man."]],
  "te:2": [["थीं", "थीं is plural and past. रेलगाड़ी is singular, and “will have” is पहुँची होगी."], ["थी", "पहुँची थी means “had reached”."], ["हो", "पहुँची हो means “may have reached”. “Will have” is होगी."]],
  "te:3": [["They had come.", "That would be आए थे. आए होंगे means “must have come”."], ["They have come.", "That would be आए हैं. आए होंगे means “must have come”."], ["They were coming.", "That would be आ रहे थे. आए होंगे means “must have come”."]],
  "te:4": [["हैं", "गए हैं means “have gone”. “Had gone” is गए थे."], ["हों", "गए हों means “may have gone”."], ["थीं", "थीं is feminine plural. हम here takes the masculine plural: थे."]],
  "te:5": [["मेरी बहिनें स्कूल से लौटी थीं ।", "लौटी थीं means “had returned”. “Have returned” is लौटी हैं."], ["मेरी बहिनें स्कूल से लौटा है ।", "लौटा है is masculine singular. बहिनें is feminine plural."], ["मेरी बहिनें स्कूल से लौटी होंगी ।", "लौटी होंगी means “must have returned”."]],
  "te:6": [["है", "है is present: “The weather is very good”."], ["होगा", "होगा means “will be”. Here कल means “yesterday”."], ["थे", "थे is plural. मौसम is singular: था."]],
  "te:7": [["दादा जी ने अख़बार पढ़ा था ।", "पढ़ा था means “had read”. “May have” is पढ़ा हो."], ["दादा जी ने अख़बार पढ़ा होगा ।", "This is the sentence unchanged: “must have read”."], ["दादा जी ने अख़बार पढ़ी हो ।", "पढ़ी is feminine. With ने the verb agrees with अख़बार, which is masculine."]],

  "mn:0": [["Raj may have gone there.", "“May have” would be गया हो. गया होगा means “must have gone”."], ["Raj has gone there.", "“Has gone” would be गया है. गया होगा means “must have gone”."], ["Raj must have come here.", "गया means “gone”, and वहाँ means “there”."]],
  "mn:1": [["Someone has put fruit on the table.", "रखे थे means “had put”."], ["Someone had put fruit under the table.", "पर means “on”. Under is के नीचे."], ["Someone had eaten the fruit on the table.", "रखे means “put”. “Eaten” is खाए."]],
  "mn:2": [["Mohan gave his daughter some money.", "बेटे means “son”. A daughter is बेटी."], ["Mohan gave my son some money.", "अपने means “his own”."], ["Mohan gave his son a lot of money.", "कुछ means “some”."]],
  "mn:3": [["He didn't see you.", "मुझे means “me”, not “you”."], ["They didn't hear me.", "देखा means “saw”. “Heard” is सुना."], ["They saw me.", "नहीं makes it negative: “didn't see”."]],
  "mn:4": [["Sita had seen this film.", "देखी हो means “may have seen”."], ["Sita may have seen that film.", "यह means “this”."], ["Sita may not have seen this film.", "There is no न in the sentence."]],
  "mn:5": [["Grandma felt sleepy during the film.", "दादा जी means “Grandpa”."], ["Grandpa enjoyed the film.", "नींद means “sleep”. Enjoyment is मज़ा."], ["Grandpa fell asleep at home.", "फ़िल्म में means “during the film”."]],
  "mn:6": [["The gardener asked me for money.", "माफ़ी means “forgiveness”. Money is पैसे."], ["The gardener apologized to my brother.", "मुझसे means “to me” here."], ["The gardener will apologize to me.", "माँगी is past: “apologized”."]],

  "us:0": [["Only verbs whose object is feminine", "The object's gender decides the verb's ending, not whether ने is used. Most transitive verbs take ने."], ["Only verbs whose object takes को", "Most transitive verbs take ने, with को on the object or without it."], ["Verbs of motion such as जाना", "जाना is intransitive: वह गया, with no ने."]],
  "us:1": [["The word with को", "When the object has को, the verb does not agree with it. It is masculine singular."], ["Always the feminine (देखी, की)", "The verb agrees with the object, masculine or feminine."], ["The subject, as in वह गया", "That is how verbs without ने agree. With ने, the verb agrees with the object."]],
  "us:2": [["Yes, but only in the plural: उन्होंने किताबें लाईं", "लाना never takes ने, वे किताबें लाए."], ["Only with को, उसने किताब को लाया", "लाना never takes ने, वह किताब लाया."], ["Yes: उसने किताब लाया", "लाना never takes ने, वह किताब लाया."]],
  "us:3": [["आना", "आना is intransitive. It never takes ने."], ["जाना", "जाना is intransitive. It never takes ने."], ["देना", "देना is transitive and always takes ने in the perfective."]],
  "us:4": [["खाए", "खाए is masculine plural."], ["खाई", "खाई is feminine singular."], ["खाना", "खाना is the infinitive."]],
  "us:5": [["हुआ and था mean the same", "हुआ means “happened”, an event. था means “was”, a state."], ["हुआ is polite, था casual", "Politeness has nothing to do with it. हुआ is an event, था a state."], ["हुआ is plural, था singular", "Both are masculine singular. हुआ is an event, था a state."]],
  "us:6": [["“has …”", "That is the perfective + है. With होगा it means “will have” or “must have”."], ["“used to …”", "That is the imperfective + था."], ["“was …ing”", "That is the continuous + था."]],
  "us:7": [["Neither: उठी है, उठी थी", "The plural auxiliary keeps its nasal: हैं, थीं."], ["Only in questions: उठीं हैं ?", "Questions change nothing. Only the auxiliary has the nasal."], ["The subject only: लड़कियाँ उठी है", "The plural auxiliary needs its nasal: लड़कियाँ उठी हैं."]]
};

const fake = {"गएँ": "gaẽ", "लेए": "lee", "लेई": "leī", "लेईं": "leī̃"};
const later = {"पहुँचती": "pahũctī", "पहुँचेगी": "pahũcegī", "लौटते": "lauṭte", "रोए": "roe", "हँसा": "hãsā", "मिलूँगी": "milū̃gī", "लाएगा": "lāegā", "बेचती": "bectī", "गाईं": "gāī̃", "भेजता": "bhejtā", "देखतीं": "dekhtī̃", "सुनाती": "sunātī", "कहेगी": "kahegī", "पहने": "pahne", "बुलाती": "bulātī", "बुलाईं": "bulāī̃", "चलाए": "calāe", "चलाई": "calāī", "लिखीं": "likhī̃", "लिखती": "likhtī", "समझीं": "samjhī̃", "लौटेंगी": "lauṭẽgī", "लाईं": "lāī̃", "खाई": "khāī"};

module.exports = {more, fake, later, few: []};
