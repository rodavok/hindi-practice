"use strict";
// Unit 14: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit14.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const pp = (name, w, en, rule) => [w, `${w.replace(name + " ", "")} means “${en}”. ${rule}`];
const PASS = "The passive is the perfective participle + जाना.";
const LAG = "लगना “begin” takes the oblique infinitive.";
const LET = "देना “let” takes the oblique infinitive.";

const more = {
  "pv:0": [["जातीं", "जातीं is plural. मिठाई is singular: जाती."], ["जाएगी", "जाएगी is the future: “won't be made”. A general fact is जाती."], ["गई", "गई is past: “wasn't made”. A general fact is जाती."]],
  "pv:1": [["बोलती", `बोलती is the imperfective participle. ${PASS}`], ["बोलने", `बोलने is the oblique infinitive. ${PASS}`]],
  "pv:2": [["भेजीं", "Only the last word takes the plural nasal: भेजी गईं."], ["भेजती", `भेजती is the imperfective participle. ${PASS}`]],
  "pv:3": [["गया", "बनाया गया means “was built”. The sentence needs “will be built”, जाएगा."], ["जाता", "बनाया जाता needs an auxiliary and means “is built” regularly. The sentence needs जाएगा."], ["जाए", "बनाया जाए means “should be built”. The sentence needs “will be built”, जाएगा."]],
  "pv:5": [["This book will be written next year.", "लिखी गई थी is past: “was written”."], ["This book was read last year.", "लिखी means “written”. “Read” is पढ़ी."], ["This letter was written last year.", "किताब means “book”."]],
  "pv:6": [["बोलने जाना", "बोलने जाना means “to go to speak”. The passive is the perfective + जाना, बोला जाना."], ["बोलता जाना", "बोलता जाना means “to keep on speaking”. The passive is बोला जाना."], ["बुलाया जाना", "बुलाया जाना means “to be called”. “To be spoken” is बोला जाना."]],
  "pv:7": [["जाता", "ले जाता needs an auxiliary. The passive of ले जाना is ले जाया गया."], ["जा", "ले जा गया is not a form. The passive of ले जाना is ले जाया गया."], ["आया", "ले आया means “brought”. “Taken upstairs” is ले जाया गया."]],
  "pv:8": [["गईं", "गईं is feminine plural. It agrees with फल, which is masculine plural: गए."], ["जाते", "ख़रीदे जाते हैं means “are bought” regularly. “Has been bought” is ख़रीदे गए हैं."], ["जाएँ", "जाएँ is the subjunctive and does not go with हैं. The sentence needs गए."]],
  "pv:9": [["यहाँ बहुत चाय पी जाती थी ।", "जाती थी is past: “used to be drunk”."], ["लोग यहाँ बहुत चाय पी जाती है ।", "The doer is to be left out, and लोग does not fit with a passive verb."], ["यहाँ बहुत चाय पी गई है ।", "पी गई है means “has been drunk”. A general fact is पी जाती है."]],
  "pv:10": [["गया", "रखा गया था means “had been kept”. “Used to be kept” is रखा जाता था."], ["जा रहा", "रखा जा रहा था means “was being kept”. “Used to be kept” is रखा जाता था."], ["जाए", "जाए is the subjunctive and does not go with था. The sentence needs जाता."]],
  "pv:11": [["जाएँगी", "जाएँगी is the future: “Will the windows be opened?”. “Shall” is the subjunctive, जाएँ."], ["गईं", "खोली गईं means “were opened”. “Shall” is the subjunctive, जाएँ."], ["जातीं", "जातीं needs an auxiliary and means a habit. “Shall” is the subjunctive, जाएँ."]],

  "pk:0": [["गए", "गए is plural. With को on the subject, the verb is masculine singular: गया."], ["जाएगा", "जाएगा is the future: “will be opened”. “Were opened” is गया."]],
  "pk:1": [["जाएगा", "जाएगा is the future: “will be caught”. Here कल means “yesterday”: गया."], ["जाता", "पकड़ा जाता needs an auxiliary and means a habit. “Were caught” is गया."]],
  "pk:2": [["के लिए", "के लिए means “for”. The doer in a passive takes के द्वारा."], ["के साथ", "के साथ means “with”, in company. The doer in a passive takes के द्वारा."], ["का", "का means “of”. The doer in a passive takes के द्वारा."]],
  "pk:3": [["गया", "उठाया नहीं गया means “couldn't lift”, once in the past. “Can't” is जाता."], ["जाएगा", "जाएगा is the future: “won't be able to lift”. “Can't” is जाता."], ["जा", "जा is the stem. The sentence needs जाता."]],
  "pk:4": [["मैं", "मैं is direct. In a passive of inability the doer takes से, मुझसे."], ["उससे", "उससे means “by him” or “by her”. The sentence needs “I”: मुझसे."], ["हमसे", "हमसे means “by us”. The sentence needs “I”: मुझसे."]],
  "pk:5": [["The children couldn't speak.", "चुप रहना means “keep quiet”."], ["The children managed to keep quiet.", "नहीं makes it negative: “couldn't”."], ["We couldn't keep the children quiet.", "बच्चों से marks the children as the ones who couldn't."]],
  "pk:6": [["जा", "जा is the stem. In the passive the participle of जाना is जाया."], ["जाना", "जाना is the infinitive. In the passive the participle of जाना is जाया."], ["जाकर", "जाकर means “having gone”. In the passive the participle of जाना is जाया."]],
  "pk:8": [["चोर पकड़ा जाएगा ।", "जाएगा is the future: “will be caught”."], ["पुलिस को चोर पकड़ा गया ।", "The doer is to be left out, and पुलिस को does not mark a doer."], ["चोर को पकड़ा गए ।", "गए is plural. With को the verb is masculine singular: गया."]],
  "pk:9": [["The guests were seen in the garden.", "बिठाया means “seated”. “Seen” is देखा."], ["The guests were seated in the house.", "बग़ीचे means “garden”."], ["The guests seated us in the garden.", "This is passive: someone seated the guests."]],

  "tr:0": [["तोड़े", "तोड़े is plural. With ने the verb agrees with खिड़की, तोड़ी."], ["तोड़ेगा", "तोड़ेगा is the future, and it does not go with ने. The sentence needs तोड़ी."]],
  "tr:1": [["टूटा", "टूट गई uses the stem टूट. टूटा is a perfective participle."], ["टूटने", "टूटने is the oblique infinitive. टूट गई uses the stem टूट."]],
  "tr:2": [["बेचती", "बेचती needs someone who sells. The saris themselves are on sale: बिकती."], ["बिकतीं", "Only हैं takes the plural nasal: बिकती हैं."], ["बिकी", "बिकी हैं means “have been sold”. “Are sold” is बिकती हैं."]],
  "tr:3": [["बनवाना", "बनवाना means “to have something made” by someone else."], ["बेचना", "बेचना means “to sell”, and it pairs with बिकना."], ["धुलना", "धुलना means “to be washed”, and it pairs with धोना."]],
  "tr:4": [["धोते", "धोते needs someone who washes. The clothes themselves get washed: धुलते."], ["धुले", "धुले हैं means “have been washed”. A daily habit is धुलते हैं."], ["धुलतीं", "धुलतीं is feminine plural. कपड़े is masculine plural: धुलते."]],
  "tr:5": [["A new bridge is being broken in the town.", "बन रहा है means “is being built”."], ["A new road is being built in the town.", "पुल means “bridge”."], ["A new bridge will be built in the village.", "बन रहा है is happening now, and शहर means “town”."]],
  "tr:6": [["किया", "शुरू किया needs a doer with ने. The work itself began: शुरू हुआ."], ["होगा", "होगा is the future. Here कल means “yesterday”."], ["हो", "हो is the subjunctive. “Began” is हुआ."]],

  "bg:0": [["लगता", "लगता needs an auxiliary and means a habit. “Began” is लगा."], ["लगेगा", "लगेगा is the future: “will begin”."]],
  "bg:1": [["रोने", "रोने लगा means “began to cry”. The dog began to bark: भौंकने."], ["भौंका", `भौंका is the perfective. ${LAG}`], ["भौंको", `भौंको is a command. ${LAG}`]],
  "bg:2": [["लगा", "लगा is masculine singular. सब लड़कियाँ is feminine plural: लगीं."], ["लगेंगी", "लगेंगी is the future: “will begin”."], ["लगतीं", "लगतीं means a habit. “Began” is लगीं."]],
  "bg:3": [pp("राज", "राज से", "from Raj” or “with Raj", "लगना “begin” never takes ने, so राज stays direct."), pp("राज", "राज का", "Raj's", "लगना “begin” never takes ने, so राज stays direct."), pp("राज", "राज में", "in Raj", "लगना “begin” never takes ने, so राज stays direct.")],
  "bg:4": [["किए", "किए is plural. With the infinitive सीखना, शुरू किया is masculine singular."], ["करेगी", "करेगी is the future, and it does not go with ने. The sentence needs किया."], ["कीं", "कीं is feminine plural. The sentence needs किया."]],
  "bg:5": [["पढ़ें", "पढ़ें is the subjunctive. शुरू करना takes the direct infinitive: पढ़ना."], ["पढ़ो", "पढ़ो is a command. शुरू करना takes the direct infinitive: पढ़ना."], ["पढ़ा", "पढ़ा is the perfective. शुरू करना takes the direct infinitive: पढ़ना."]],
  "bg:6": [["खेलो", `खेलो is a command. ${LET}`], ["खेला", `खेला is the perfective. ${LET}`], ["खेलें", `खेलें is the subjunctive. ${LET}`]],
  "bg:7": [["दिया", "दिया is masculine singular. With ने the verb agrees with चिट्ठियाँ, दीं."], ["दें", "दें is the subjunctive. “Let” in the past is दीं."], ["देती", "देती is the imperfective participle. “Let” in the past is दीं."]],
  "bg:8": [["आओ", `आओ is a command. ${LET}`], ["आए", `आए is the subjunctive or the perfective. ${LET}`], ["बैठने", "बैठने दो means “let him sit”. The sentence needs “come in”, अंदर आने दो."]],
  "bg:9": [["जाओ", `जाओ is a command. ${LET}`], ["जाता", `जाता is the imperfective participle. ${LET}`], ["जाएँ", `जाएँ is the subjunctive. ${LET}`]],
  "bg:10": [["मेहमान खाना खाने लगेंगे ।", "लगेंगे is the future: “will begin”."], ["मेहमान खाना खाने लगीं ।", "लगीं is feminine. मेहमान here is masculine plural: लगे."], ["मेहमान खाना खाने दिए ।", "देना means “let”, not “begin”. “Began” is लगे."]],
  "bg:11": [["At night I began to feel cold.", "डर means “fear”. Cold is ठंड."], ["At night I was no longer afraid.", "लगने लगा means “began to”."], ["In the morning I began to feel afraid.", "रात को means “at night”."]],

  "rl:0": [["जितनी", "जितनी is feminine. खाना is masculine: जितना."], ["जो", "जो खाना means “the food which”, and its correlative is वह. With उतना the relative is जितना."], ["जैसा", "जैसा means “as, like”. With उतना the relative is जितना."]],
  "rl:1": [["वैसी", "वैसी means “of that kind”. The correlative of जितनी is उतनी."], ["उतने", "उतने is masculine. किताबें is feminine plural: उतनी."], ["वे", "वे would mean “those books”. The correlative of जितनी is उतनी."]],
  "rl:2": [["उतना", "उतना means “that much”. The correlative of जैसा is वैसा."], ["वह", "वह means “that”. The correlative of जैसा is वैसा."], ["वहाँ", "वहाँ means “there”. The correlative of जैसा is वैसा."]],
  "rl:3": [["जितनी", "जितनी means “as many” or “as much”. With वैसी the relative is जैसी."], ["कैसी", "कैसी asks “what kind?”. A relative clause needs जैसी."], ["वैसी", "वैसी is the correlative. The relative clause starts with जैसी."]],
  "rl:4": [["जब", "जब means “when”. With वहाँ the relative is जहाँ."], ["यहाँ", "यहाँ means “here”. A relative clause needs जहाँ."]],
  "rl:5": [["ही", "जहाँ ही is not used. “Wherever” is जहाँ भी."], ["तो", "तो does not follow जहाँ. “Wherever” is जहाँ भी."], ["कि", "कि means “that”. “Wherever” is जहाँ भी."]],
  "rl:6": [["उधर", "उधर is the correlative, already in the sentence. The relative is जिधर."], ["जब", "जब means “when”. With उधर the relative is जिधर."]],
  "rl:7": [["वहाँ बहुत अमीर लोग आते हैं जहाँ सीता काम नहीं करती है ।", "नहीं changes the meaning: “where Sita doesn't work”."], ["यहाँ बहुत अमीर लोग आते हैं जहाँ सीता काम करती है ।", "The correlative of जहाँ is वहाँ, not यहाँ."], ["वहाँ बहुत अमीर लोग आते थे जहाँ सीता काम करती है ।", "आते थे is past. The sentence is present: आते हैं."]],
  "rl:8": [["I earn more money than Raj does.", "उतना मैं नहीं कमाता means “I don't earn as much”."], ["Raj earns as much money as I do.", "नहीं makes it negative, and मैं is the one who earns less."], ["I don't spend as much money as Raj does.", "कमाता means “earns”."]],
  "rl:9": [["It will be just as I say.", "तुम कहोगे means “you say”."], ["It was just as you said.", "होगा is the future: “will be”."], ["It will never be as you say.", "There is no नहीं in the sentence."]],
  "rl:10": [["इस", "इस तरह से means “in this way”. The relative is जिस."], ["जो", "जो does not go before तरह. The relative is जिस तरह."], ["किसी", "किसी तरह से means “somehow”. The relative is जिस."]],
  "rl:11": [["को", "को does not go here. “Of the kind” is जिस तरह के."], ["पर", "पर means “on”. “Of the kind” is जिस तरह के."], ["में", "में means “in”. “Of the kind” is जिस तरह के."]],

  "mn:0": [["This film will be shown to children.", "नहीं makes it negative: “won't be shown”."], ["This film won't be shown to adults.", "बच्चों means “children”."], ["This film isn't shown to children.", "जाएगी is the future: “will be”."]],
  "mn:1": [["The children began to sing and the grown-ups began to talk.", "खेलने means “to play”."], ["The grown-ups began to play and the children began to talk.", "बच्चे began to play, and बड़े began to talk."], ["The children will begin to play and the grown-ups will begin to talk.", "लगे is past: “began”."]],
  "mn:2": [["Let me go!", "सोने means “to sleep”."], ["Let him sleep!", "मुझे means “me”."], ["Don't let me sleep!", "There is no मत in the sentence."]],
  "mn:3": [["More work got done in the whole week than today.", "It is the other way round: the week did not match today."], ["Not as much work got done in the whole month as today.", "हफ़्ते means “week”."], ["Not as much work got done yesterday as in the whole week.", "आज means “today”, and today did more."]],
  "mn:4": [["Where there used to be a hotel, there's now a big pond.", "It is the other way round: the pond came first."], ["Where there used to be a pond, there's now a big hospital.", "होटल is a hotel. A hospital is अस्पताल."], ["Where there is a pond, there will be a big hotel.", "था is past and है is present."]],
  "mn:5": [["Inferior goods were being bought in the shop.", "बेचा means “sold”."], ["Inferior goods are being sold in the shop.", "था is past: “were being sold”."], ["Inferior goods were being sold in the market.", "दुकान means “shop”."]],
  "mn:6": [["The poor fellow couldn't hear.", "बोला means “spoken”, so this is about speaking."], ["The poor fellow could speak.", "नहीं makes it negative: “couldn't”."], ["We couldn't speak to the poor fellow.", "उस बेचारे से marks the poor fellow as the one who couldn't."]],

  "us:0": [["the infinitive + जाना", "बोलना जाना is not a form. The passive is the perfective + जाना, बोला जाना."], ["the perfective participle + होना", "That makes tenses like बोला है. The passive uses जाना."], ["the conjunctive participle + जाना", "बोलकर जाना means “speak and go”. The passive is बोला जाना."]],
  "us:1": [["The doer, marked with ने", "A passive has no ने. The verb agrees with the subject, unless it takes को."], ["Always feminine, as in बोली गई", "It agrees with the subject: बोला गया, बोली गई."], ["The word before जाना", "The verb agrees with the subject, unless it takes को."]],
  "us:2": [["में", "में means “in”. The doer takes से or के द्वारा."], ["का", "का means “of”. The doer takes से or के द्वारा."], ["पर", "पर means “on”. The doer takes से or के द्वारा."]],
  "us:3": [["A past habit", "A past habit is the imperfective + था. A negative passive with से suggests inability."], ["Respect for the doer", "Respect has nothing to do with it. A negative passive with से suggests inability."], ["A command", "Commands have their own forms. A negative passive with से suggests inability."]],
  "us:4": [["the conjunctive participle, as in खाकर लगा", "लगना takes the oblique infinitive: खाने लगा."], ["the stem, as in खा लगा", "लगना takes the oblique infinitive: खाने लगा."], ["the direct infinitive, never ने", "लगना takes the oblique infinitive: खाने लगा."]],
  "us:5": [["the direct infinitive, with ने, खेलना दिया", "देना “let” takes the oblique infinitive: खेलने दिया."], ["the stem, as in खेल दिया", "खेल दिया is a compound verb, “played”. “Let play” is खेलने दिया."], ["the conjunctive participle, as in खेलकर दिया", "देना “let” takes the oblique infinitive: खेलने दिया."]],
  "us:6": [["जाया is the future of जाना", "The future is जाएगा. In the passive the participle of जाना is जाया."], ["जाया is feminine", "जाया is masculine, the form used in an impersonal passive. It is the passive participle of जाना."], ["Both are fine: कहाँ गया जाए ?", "In the passive the participle of जाना is जाया, never गया."]],
  "us:7": [["बिकती हैं is the passive of बेचना", "बिकना is its own intransitive verb. The passive of बेचना is बेची जाती हैं."], ["बेची जाती हैं is more casual than बिकती हैं", "The passive stresses the act of selling. बिकना means things being on sale."], ["बिकती हैं only means “are bought”", "बिकना means “to be sold, to be on sale”."]]
};

const fake = {};
const later = {"बैठने": "baiṭhne", "उससे": "usse", "खेलकर": "khelkar", "खेलें": "khelẽ", "खेलो": "khelo", "टूटने": "ṭūṭne", "तोड़े": "toṛe", "तोड़ेगा": "toṛegā", "देती": "detī", "धुलतीं": "dhultī̃", "धुले": "dhule", "पढ़ें": "paṛhẽ", "बिकतीं": "biktī̃", "बिकी": "bikī", "बेचती": "bectī", "बोलकर": "bolkar", "भेजती": "bhejtī", "भौंका": "bhaũkā", "भौंको": "bhaũko", "लगतीं": "lagtī̃", "लगेंगी": "lagẽgī", "लगेंगे": "lagẽge"};

module.exports = {more, fake, later, few: []};
