"use strict";
// Unit 15: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit15.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const KEEP = "“Keep on” is the imperfective participle + रहना.";
const HAB = "The habitual is the perfective participle in -ा + करना.";
const SE = (verb) => `${verb} takes से.`;

const more = {
  "kp:0": [["रही", "रही is feminine singular. बच्चे is masculine plural: रहे."], ["रहते", "खेलते रहते means a habit. “Went on playing” is खेलते रहे."], ["रहेंगे", "रहेंगे is the future: “will go on playing”."]],
  "kp:1": [["रहीं", "रहीं is plural. The speaker is one woman: रही."], ["रहूँगी", "रहूँगी is the future: “I will keep on phoning”."], ["रहती", "करती रहती means a habit. “Kept on phoning” is करती रही."]],
  "kp:2": [["रोई", `रोई is the perfective. ${KEEP}`], ["रोते", "रोते is masculine plural. Sita is one woman: रोती."], ["रोकर", `रोकर means “having cried”. ${KEEP}`]],
  "kp:3": [["चलो", `चलो is a command. ${KEEP}`], ["चला", `चला is the perfective. ${KEEP}`], ["चलकर", `चलकर means “having walked”. ${KEEP}`]],
  "kp:4": [["जाता", "बढ़ता जाता needs an auxiliary and means a habit. “Went on rising” is बढ़ता गया."], ["जाएगा", "जाएगा is the future: “will go on rising”."], ["गईं", "गईं is feminine plural. पानी is masculine singular: गया."]],
  "kp:5": [["He spoke and went on working.", "चुप रहा means “kept quiet”."], ["He said nothing and went on sleeping.", "काम करता रहा means “went on working”."], ["He says nothing and goes on working.", "रहा is past: “went on”."]],
  "kp:6": [["रहा", "रहा is masculine singular. लड़कियाँ is feminine plural: रहीं."], ["रहतीं", "रहतीं means a habit. “Went on chatting” is करती रहीं."], ["रहेंगी", "रहेंगी is the future: “will go on chatting”."]],
  "kp:7": [["रहता", "करता रहता needs an auxiliary and means a habit. “Went on shopping” is करता रहा."], ["रहेगा", "रहेगा is the future: “will go on shopping”."], ["रहीं", "रहीं is feminine plural. वह here is a man: रहा."]],
  "kp:8": [["लिख चुकना", "लिख चुकना means “to have already written”."], ["लिख सकना", "लिख सकना means “to be able to write”."], ["लिखने देना", "लिखने देना means “to let write”."]],
  "kp:9": [["गईं", "गईं is feminine plural. हम here is masculine plural: गए."], ["जाएँगे", "जाएँगे is the future: “will go on moving”."], ["जा", "जा is the stem. “Went on moving” is बढ़ते गए."]],

  "hb:0": [["सुन", `सुन is the stem. ${HAB}`], ["सुनने", `सुनने is the oblique infinitive. ${HAB}`]],
  "hb:1": [["करे", `करे is the subjunctive. ${HAB}`], ["किए", "किए is plural. In the habitual the participle is always masculine singular: किया."], ["करना", `करना is the infinitive. ${HAB}`]],
  "hb:2": [["जाने", `जाने is the oblique infinitive. In the habitual, जाना gives जाया.`], ["जा", "जा is the stem. In the habitual, जाना gives जाया."], ["जाऊँ", "जाऊँ is the subjunctive. In the habitual, जाना gives जाया."]],
  "hb:3": [["हुए", "हुए is plural. In the habitual the participle is always masculine singular: हुआ."], ["हो", `हो is the subjunctive. ${HAB}`], ["होने", `होने is the oblique infinitive. ${HAB}`]],
  "hb:4": [["पढ़ो", `पढ़ो is a command, and करो already is one. ${HAB}`], ["पढ़ने", `पढ़ने is the oblique infinitive. ${HAB}`]],
  "hb:5": [["करेगी", "करेगी is the future, and it does not go with है. The sentence needs करती."], ["करो", "करो is a command. The sentence needs करती."], ["करतीं", "Only हैं takes the plural nasal, and बहिन is singular: करती है."]],
  "hb:6": [["राज हर साल दिल्ली आया करती है ।", "करती is feminine. Raj is a man: करता."], ["राज हर साल दिल्ली आया करता था ।", "आया करता था means “used to come”. The original is present."], ["राज हर साल दिल्ली आया करेगा ।", "आया करेगा means “will keep coming”. The original is present."]],
  "hb:7": [["He's always coming early.", "देर से means “late”."], ["He used to come late.", "करता है is present: “is always coming”."], ["He's never late.", "हमेशा देर से means “always late”."]],
  "hb:8": [["करूँ", "करूँ is the subjunctive: “should I keep coming?”. The sentence needs the future, करूँगी."], ["करती", "करती needs an auxiliary and means a present habit. The sentence needs the future, करूँगी."], ["करेंगी", "करेंगी goes with हम, आप, ये and वे. मैं takes करूँगी."]],
  "hb:9": [["मैं यहाँ काम किया करती थी ।", "करती is feminine. The speaker is a man."], ["मैं यहाँ काम करता हूँ ।", "करता हूँ is present: “I work here”."], ["मैं यहाँ काम कर चुका था ।", "कर चुका था means “had already worked”."]],
  "hb:10": [["करेंगे", "करेंगे is the future, and it does not go with थे. The sentence needs करते."], ["किए", "किए is a perfective. The habitual takes करना as an imperfective here: करते थे."], ["करें", "करें is the subjunctive, and it does not go with थे. The sentence needs करते."]],

  "se:0": [["ख़ुशी", "ख़ुशी से means “happily”. “With difficulty” is मुश्किल से."], ["ज़ोर", "ज़ोर से means “loudly” or “hard”. “With difficulty” is मुश्किल से."], ["ध्यान", "ध्यान से means “carefully”. “With difficulty” is मुश्किल से."]],
  "se:1": [["ज़ोर", "ज़ोर से means “loudly” or “hard”. “Easily” is आसानी से."], ["ख़ुशी", "ख़ुशी से means “happily”. “Easily” is आसानी से."], ["ध्यान", "ध्यान से means “carefully”. “Easily” is आसानी से."]],
  "se:2": [m("में", "in", SE("शादी करना")), m("पर", "on", SE("शादी करना")), m("के लिए", "for", SE("शादी करना"))],
  "se:3": [m("के लिए", "for", SE("डरना")), m("पर", "on", SE("डरना")), m("तक", "until", SE("डरना"))],
  "se:4": [["हम", "हम is direct. नाराज़ takes से, हमसे."], ["मुझसे", "मुझसे means “with me”. The sentence needs “with us”, हमसे."], ["उनसे", "उनसे means “with them”. The sentence needs “with us”, हमसे."]],
  "se:5": [m("का", "of", SE("इनकार करना")), m("पर", "on", SE("इनकार करना")), m("के लिए", "for", SE("इनकार करना"))],
  "se:6": [["I've been ill for two days.", "हफ़्ते means “weeks”."], ["He's been ill for two weeks.", "मैं means “I”."], ["I've been well for two weeks.", "बीमार means “ill”."]],
  "se:7": [["He asked me your address.", "मेरा means “my”."], ["He asked my brother my address.", "मुझसे means “me”."], ["He will ask me my address.", "पूछा is past: “asked”."]],
  "se:8": [m("का", "of", SE("नफ़रत करना")), m("में", "in", SE("नफ़रत करना")), m("के लिए", "for", SE("नफ़रत करना"))],
  "se:9": [["ज़ोर", "ज़ोर से means “loudly”. “Happily” is ख़ुशी से."], ["आसानी", "आसानी से means “easily”. “Happily” is ख़ुशी से."], ["ध्यान", "ध्यान से means “carefully”. “Happily” is ख़ुशी से."]],
  "se:10": [["ख़ास", "ख़ास रूप से means “especially”. “Personally” is व्यक्तिगत रूप से."], ["आम", "आम रूप से means “generally”. “Personally” is व्यक्तिगत रूप से."], ["पूरे", "पूरे रूप से means “completely”. “Personally” is व्यक्तिगत रूप से."]],
  "se:11": [["The child is crying with fear.", "भूख means “hunger”. Fear is डर."], ["The child is laughing with hunger.", "रो रहा है means “is crying”."], ["The child was crying with hunger.", "रो रहा है is present: “is crying”."]],

  "js:0": [not("जैसों", "जैसा agrees like an adjective: जैसे before लड़के."), ["वैसे", "वैसे is the correlative, “of that kind”. “Like Raj” is राज जैसे."], ["ऐसे", "ऐसे means “such”. “Like Raj” is राज जैसे."]],
  "js:1": [["मुझ", "मुझ जैसी means “like me”. The sentence needs “like her”, उस जैसी."], ["इस", "इस जैसी means “like this one”. The sentence needs “like her”, उस जैसी."]],
  "js:2": [["वैसा", "वैसा is the correlative, “of that kind”. “Like you” is तुम्हारे जैसा."], ["ऐसा", "ऐसा means “such”. “Like you” is तुम्हारे जैसा."], ["जितना", "जितना means “as much as”. “Like you” is तुम्हारे जैसा."]],
  "js:3": [["वैसे", "वैसे is the correlative. “As though” is जैसे."], ["जब", "जब means “when”. “As though” is जैसे."], ["जैसी", "जैसी is feminine, an adjective. “As though” is जैसे."]],
  "js:4": [["बड़ा-सा", "बड़ा-सा means “biggish” or “fairly big”. The sentence needs “little”, छोटा-सा."], ["पुराना-सा", "पुराना-सा means “oldish”. The sentence needs “little”, छोटा-सा."]],
  "js:5": [["बड़े-से", "बड़े-से means “biggish”. The sentence needs “tiny”, छोटे-से."], ["नए-से", "नए-से means “newish”. The sentence needs “tiny”, छोटे-से."], not("छोटों-से", "an adjective never takes -ों: छोटे-से.")],
  "js:6": [["जैसा", "जैसा is masculine. आवाज़ is feminine."], ["की", "बच्चे की है means “is the child's”. “Like a child's” is बच्चे की-सी."], ["से", "से alone means “from” or “than”. “Like a child's” is बच्चे की-सी."]],
  "js:7": [["The two brothers look different.", "एक-से means “alike”."], ["The two sisters look alike.", "भाई means “brothers”."], ["The two brothers looked alike.", "दिखते हैं is present: “look”."]],
  "js:8": [["कोई-सी साड़ी पहन ली ।", "पहन ली is past: “put on”. The sentence needs a command: पहन लो."], ["हर साड़ी पहन लो ।", "हर means “every”. “Any” is कोई-सी."], ["कोई-सी साड़ी मत पहनो ।", "मत makes it negative: “Don't put on any sari”."]],
  "js:9": [["Sita was looking a bit ill today.", "थकी means “tired”."], ["Sita is looking a bit tired now.", "लग रही थी is past: “was looking”."], ["Sita wasn't tired at all today.", "कुछ थकी-सी means “a bit tired”."]],

  "rf:0": [["आपस", "आपस में means “among themselves”. “Herself” is ख़ुद."], ["भी", "भी means “too”: “Mother made it too”. “Herself” is ख़ुद."], ["साथ", "साथ means “with”. “Herself” is ख़ुद."]],
  "rf:1": [["अपना", "अपना means “his own” and needs a noun after it. “Himself” is स्वयं."], ["अपने को", "अपने को means “himself” as an object. Here “himself” stresses the doer: स्वयं."], ["साथ", "साथ means “with”. “Himself” is स्वयं."]],
  "rf:2": [["आपस", "आपस में means “among themselves”. “Herself” as an object is अपने को."], ["अपने आप", "अपने आप means “of its own accord”. “Herself” as an object is अपने को."], ["उसे", "उसे means “her”, someone else. “Herself” is अपने को."]],
  "rf:3": [["अपने को", "अपने को is “itself” as an object. “Of its own accord” is अपने आप."], ["अपनी", "अपनी means “its own” and needs a noun after it. “Of its own accord” is अपने आप."], ["साथ", "साथ means “with”. “Of its own accord” is अपने आप."]],
  "rf:4": [["ख़ुद", "ख़ुद means “oneself”. “Among themselves” is आपस में."], ["अपने को", "अपने को means “oneself” as an object, and में cannot follow it. “Among themselves” is आपस में."]],
  "rf:5": [["की", "बिना takes के, बिना चश्मे के."], ["को", "को does not go with बिना. “Without” is बिना … के."], ["में", "में means “in”. “Without” is बिना … के."]],
  "rf:6": [["सिवा", "के सिवा means “except”. “For joy” is ख़ुशी के मारे."], ["बाद", "के बाद means “after”. “For joy” is ख़ुशी के मारे."], ["बारे में", "के बारे में means “about”. “For joy” is ख़ुशी के मारे."]],
  "rf:7": [["बिना", "बिना means “without”. “Instead of” is के बजाय."], ["साथ", "के साथ means “with”. “Instead of” is के बजाय."]],
  "rf:8": [["Apart from you, everyone here knows Hindi.", "कोई … नहीं means “nobody”."], ["Apart from me, nobody here knows Hindi.", "आपके means “you”."], ["Apart from you, nobody here knows English.", "हिन्दी is Hindi."]],

  "mn:0": [["He stopped talking and we stopped listening.", "बोलता गया means “went on talking”, and सुनते रहे “kept listening”."], ["We went on talking and he kept listening.", "वह went on talking, and हम kept listening."], ["He went on talking and we kept laughing.", "सुनते means “listening”."]],
  "mn:1": [["There used to be a single school in our village.", "नहीं makes it negative: “not a single school”."], ["There didn't use to be a single hospital in our village.", "स्कूल is a school. A hospital is अस्पताल."], ["There used to be many schools in our village.", "एक भी … नहीं means “not a single one”."]],
  "mn:2": [["Suddenly the lights went out and it became very cold all around.", "अँधेरा means “darkness”."], ["Slowly the lights went out and it became pitch dark all around.", "अचानक means “suddenly”."], ["Suddenly the lights went out and it was a little dark all around.", "घना means “dense”: “pitch dark”."]],
  "mn:3": [["I've often come across men as hardworking as him.", "नहीं मिला means “haven't come across”."], ["I've never come across a man as lazy as him.", "मेहनती means “hardworking”."], ["I've never come across a woman as hardworking as him.", "आदमी means “man”."]],
  "mn:4": [["Sita fights with her sister a lot.", "भाई means “brother”."], ["Sita plays with her brother a lot.", "लड़ती means “fights”."], ["Sita fought with her brother a lot.", "लड़ती है is present: “fights”."]],
  "mn:5": [["The whole town can be seen from the river.", "पहाड़ means “hill”."], ["Half the town can be seen from the hill.", "पूरा means “whole”."], ["The whole town could be seen from the hill.", "दिखाई देता है is present: “can be seen”."]],
  "mn:6": [["He keeps asking me for food.", "पैसे means “money”."], ["I keep asking him for money.", "वह is the one who asks, and मुझसे means “me”."], ["He asks me for money only once.", "माँगता रहता है means “keeps asking”."]],

  "us:0": [["the conjunctive participle", "That would be करके. करता is the imperfective participle, agreeing with the subject."], ["the infinitive, which never changes", "करता is the imperfective participle, and it agrees with the subject."], ["the subjunctive", "That would be करे. करता is the imperfective participle."]],
  "us:1": [["करता जाना and करता रहना mean exactly the same", "करता जाना suggests a progressive build-up. करता रहना is steady continuation."], ["करता रहना suggests a build-up, करता जाना a steady state", "It is the other way round."], ["करता जाना means going somewhere while working", "जाना here adds a build-up, not movement."]],
  "us:2": [["is the imperfective participle in -ता", "The habitual uses the perfective participle in -ा: आया करता है."], ["agrees with both the doer and the object", "It never changes: always masculine singular in -ा."], ["is the oblique infinitive", "The habitual uses the perfective participle in -ा: आया करता है."]],
  "us:3": [["जाते", "जाते is the imperfective participle. In the habitual, जाना gives जाया."], ["जाना", "जाना is the infinitive. In the habitual, जाना gives जाया."], ["जाने", "जाने is the oblique infinitive. In the habitual, जाना gives जाया."]],
  "us:4": [["a command", "A situation that still goes on takes a present-tense verb: दो हफ़्ते से बीमार हूँ."], ["no verb at all", "It needs a present-tense verb: दो हफ़्ते से बीमार हूँ."], ["the subjunctive", "A situation that still goes on takes a present-tense verb."]],
  "us:5": [["into the को form (मुझे जैसा, उसे जैसा)", "जैसा takes the oblique without को, मुझ जैसा, उस जैसा."], ["after ने (मैंने जैसा)", "ने has nothing to do with it. जैसा takes the oblique: मुझ जैसा."], ["into the direct plural (मैं जैसे, वे जैसा)", "जैसा takes the oblique: मुझ जैसा, उन जैसा."]],
  "us:6": [["It makes it negative", "-सा moderates the adjective, “-ish”, or stresses it, “tiny”."], ["It makes it feminine", "The adjective and -सा agree together: छोटी-सी. -सा itself means “-ish”."], ["It turns it into a noun", "छोटा-सा is still an adjective. -सा means “-ish” or stresses it."]]
};

const fake = {"जैसों": "jaisõ", "छोटों-से": "choṭõ-se"};
const later = {"अपनों": "apnõ", "उनसे": "unse", "करूँ": "karū̃", "थकी": "thakī", "नए-से": "nae-se", "पहनो": "pahno", "पुराना-सा": "purānā-sā", "बड़ा-सा": "baṛā-sā", "बड़े-से": "baṛe-se", "रहतीं": "rahtī̃", "रहूँगी": "rahū̃gī", "रहेगा": "rahegā", "रहेंगी": "rahẽgī", "रोकर": "rokar"};

module.exports = {more, fake, later, few: []};
