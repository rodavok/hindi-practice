"use strict";
// Unit 9: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit09.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const goes = (w, who) => [w, `${w} goes with ${who}.`];
const INF = "Before a postposition, or for purpose, the infinitive takes -े: the oblique infinitive.";

const more = {
  "fu:0": [goes("जाएँगे", "हम, आप, ये and वे. मैं takes जाऊँगा"), goes("जाओगे", "तुम. मैं takes जाऊँगा")],
  "fu:1": [goes("लिखूँगी", "मैं. Sita takes लिखेगी"), goes("लिखोगी", "तुम. Sita takes लिखेगी"), ["लिखती", "लिखती is the imperfective participle and needs an auxiliary. “Will write” is लिखेगी."]],
  "fu:2": [goes("आऊँगा", "मैं. तुम takes आओगे"), goes("आएगा", "तू, यह and वह. तुम takes आओगे"), m("जाओगे", "you will go", "The sentence needs “come”, आओगे.")],
  "fu:4": [goes("आऊँगा", "मैं. आप takes आएँगे"), m("जाएँगे", "will go", "The sentence needs “come”, आएँगे."), ["आइए", "आइए is a command, “please come”. The question needs the future, आएँगे."]],
  "fu:5": [["पिंकी तबला सीखेंगी ।", "सीखेंगी is plural. Pinki is one girl, so सीखेगी."], ["पिंकी तबला सीखती थी ।", "सीखती थी is past: “used to learn”."], ["पिंकी तबला सीखेगी है ।", "The future is one word with no auxiliary: सीखेगी."]],
  "fu:7": [goes("ख़रीदेंगी", "हम, आप, ये and वे. मैं takes ख़रीदूँगी"), goes("ख़रीदोगी", "तुम. मैं takes ख़रीदूँगी"), ["ख़रीदती", "ख़रीदती is the imperfective participle and needs an auxiliary. “Will buy” is ख़रीदूँगी."]],
  "fu:8": [["मोहन आज आएगा ।", "There is no नहीं, “Mohan will come today”."], ["मोहन आज नहीं जाएगा ।", "जाएगा means “will go”. “Come” is आएगा."], ["नहीं मोहन आज आएगा ।", "नहीं goes just before the verb."]],
  "fu:9": [["खाएगी", "खाएगी is feminine. This is said to a boy."], goes("खाएँगे", "हम, आप, ये and वे. तू takes खाएगा"), ["खाता", "खाता is the imperfective participle and needs an auxiliary. “Will eat” is खाएगा."]],
  "fu:10": [goes("लौटूँगा", "मैं. वे लोग takes लौटेंगे"), ["लौटेंगी", "लौटेंगी is feminine. लोग is masculine."], ["लौटते", "लौटते is the imperfective participle and needs an auxiliary. “Will return” is लौटेंगे."]],

  "ir:0": [goes("देगा", "तू, यह and वह. मैं takes दूँगा"), goes("देंगे", "हम, आप, ये and वे. मैं takes दूँगा"), m("लूँगा", "I will take", "The sentence needs “give”, दूँगा.")],
  "ir:1": [["लेगी", "लेगी is singular. आप always takes the plural: लेंगी."], m("देंगी", "will give", "The sentence needs “take”, लेंगी."), goes("लोगी", "तुम. आप takes लेंगी")],
  "ir:2": [["थी", "थी is past: “it was very hot”. Here कल means “tomorrow”."], ["होंगे", "होंगे is masculine plural. गर्मी is feminine singular."], ["है", "है is present: “it is very hot”."]],
  "ir:3": [["होगी", "होगी is feminine. This is asked of a man."], ["हो", "हो is present: “Are you at home?”."], goes("हूँगा", "मैं. तुम takes होगे")],
  "ir:4": [m("दूँगी", "I will give", "The sentence needs “take”, लूँगी."), goes("लेंगी", "हम, आप, ये and वे. मैं takes लूँगी"), goes("लोगी", "तुम. मैं takes लूँगी")],
  "ir:5": [goes("पिएँगे", "हम, आप, ये and वे. बच्चा takes पिएगा"), goes("पिऊँगा", "मैं. बच्चा takes पिएगा"), ["पियो", "पियो is a command. “Won't drink” is नहीं पिएगा."]],
  "ir:6": [["छुएगी", "छुएगी is feminine. वह here is a man."], goes("छुएँगे", "हम, आप, ये and वे"), goes("छुओगे", "तुम")],
  "ir:8": [["हूँ", "हूँ is present: “I am in the office”."], goes("होंगे", "हम, आप, ये and वे. मैं takes हूँगा"), ["था", "था is past: “I was in the office”."]],

  "pr:0": [["था", "था is past: “I was going”."], ["हूँगी", "हूँगी is feminine. The speaker is a man."], goes("होंगे", "हम, आप, ये and वे. मैं takes हूँगा")],
  "pr:1": [["होंगी", "होंगी is plural. बेटी is singular."], ["है", "है is present: “is studying”."], goes("हूँगी", "मैं. बेटी takes होगी")],
  "pr:2": [["होगी", "होगी is feminine. Raj is a man."], ["था", "था is past: “Raj was in the office”."], goes("हूँगा", "मैं. Raj takes होगा")],
  "pr:3": [["है", "है is present and states a fact: “Mother is working”. “Must be” is होंगी."], ["थीं", "थीं is past: “was working”."], ["होगा", "होगा is masculine singular. Mother takes the feminine plural of respect, होंगी."]],
  "pr:4": [["होंगी", "होंगी is plural. लड़की is singular."], ["थी", "पढ़ती थी is past: “used to study”."], goes("हूँगी", "मैं. लड़की takes होगी")],
  "pr:6": [["सीता चिट्ठी लिख रही थी ।", "थी is past: “Sita was writing a letter”."], ["सीता चिट्ठी लिख रही है ।", "This is the sentence unchanged, a fact, not an assumption."], ["सीता चिट्ठी लिखती होगी ।", "लिखती होगी is about a habit: “Sita presumably writes letters”. “Must be writing” keeps रही."]],
  "pr:7": [["A command", "Commands have their own forms. होगा here makes an assumption about the present."], ["Respect for the person", "Respect would make it plural, होंगे. होगा here makes an assumption about the present."], ["A wish", "होगा here makes an assumption about the present: “he must be”."]],
  "pr:8": [["होगी", "होगी is feminine. Pratap is a man."], ["है", "है is present: “Pratap is on the plane”."], goes("हूँगा", "मैं. Pratap takes होगा")],

  "hi:0": [["नहीं", "नहीं before यह would deny the work, and it belongs before the verb. “Only I” is मैं ही."], ["सिर्फ़", "सिर्फ़ before यह limits the work: “I will do only this work”. “Only I” is मैं ही."], ["अभी", "अभी means “right now”. “Only I” is मैं ही."]],
  "hi:1": [["वही", "वही means “that very one”, not a place. “Right here” is यहीं."], ["इसी", "इसी is the oblique of यही, used before a postposition. “Right here” is यहीं."], m("वहाँ", "there", "The sentence needs “right here”, यहीं.")],
  "hi:2": [["इसी", "इसी is the oblique of यही. साड़ी here is direct, so यही."], ["उसी", "उसी is the oblique of वही, “that very”. The sentence needs “this very”, यही."], m("अभी", "right now", "The sentence needs “this very”, यही.")],
  "hi:3": [["इसी", "इसी दिन means “this very day”. The sentence needs “that same day”, उसी दिन."], ["वहीं", "वहीं means “right there”, a place. The sentence needs “that same day”, उसी दिन."], ["उन्हीं", "उन्हीं is plural. दिन here is one day, so उसी."]],
  "hi:4": [["तो", "तो would contrast the hours with something else. “Only” is ही."], ["नहीं", "नहीं does not belong here. “Only” is ही."], ["और", "दो और घंटे means “two more hours”. “Only” is ही."]],
  "hi:5": [m("वहीं", "right there", "The sentence needs “right now”, अभी."), m("यही", "this very one", "The sentence needs “right now”, अभी."), m("कभी", "ever” or “sometime", "The sentence needs “right now”, अभी.")],
  "hi:6": [m("हमारी", "our", "हम + ही becomes हमीं."), not("हमी", "हम + ही keeps the nasal: हमीं."), ["तुम्हीं", "तुम्हीं is तुम + ही."]],
  "hi:7": [["इन्हीं", "इन्हीं is इन + ही."], ["उसी", "उसी is उस + ही."], m("उनका", "their", "उन + ही becomes उन्हीं.")],
  "hi:9": [["उसी", "उसी is the oblique of वही, used before a postposition. Here दुकान is direct: वही."], m("वहाँ", "there", "The sentence needs “the same”, वही."), m("कोई", "some", "The sentence needs “the same”, वही.")],
  "hi:10": [["किस", "किस लिए asks “why?”. “That's why” is इसी लिए."], ["इसका", "इसका means “its” or “his”. “That's why” is इसी लिए."], ["अपने", "अपने लिए means “for oneself”. “That's why” is इसी लिए."]],
  "hi:11": [["सीता ही गुजराती नहीं जानती है ।", "नहीं makes it negative: “Only Sita doesn't know Gujarati”."], ["सीता तो गुजराती जानती है ।", "तो contrasts Sita with others: “Sita, for her part, knows Gujarati”. “Only” is ही."], ["सीता ही गुजराती जानती थी ।", "जानती थी is past: “Only Sita knew Gujarati”."]],

  "qt:0": [m("कम", "few", "The sentence needs “many”, बहुत-सी."), m("कुछ", "some", "The sentence needs “many”, बहुत-सी."), m("सब", "all", "The sentence needs “many”, बहुत-सी.")],
  "qt:1": [m("कम", "few", "The sentence needs “many”, बहुत-से."), m("कुछ", "some", "The sentence needs “many”, बहुत-से."), m("थोड़े", "a few", "The sentence needs “many”, बहुत-से.")],
  "qt:2": [m("लाल", "red", "“Reddish” adds -सा: लाल-सा."), ["बहुत लाल", "बहुत लाल means “very red”. “Reddish” is लाल-सा."], m("सफ़ेद-सा", "whitish", "The sentence needs “reddish”, लाल-सा.")],
  "qt:3": [["सारे", "बहुत सारे means “very many”. “Very few” is बहुत कम."], m("अच्छे", "good", "“Very few” is बहुत कम."), m("बूढ़े", "old", "“Very few” is बहुत कम.")],
  "qt:4": [m("सिर्फ़", "only", "“At least” is कम से कम."), ["कोई", "कोई before a number means “about”. “At least” is कम से कम."], ["और", "दो और घंटे means “two more hours”. “At least” is कम से कम."]],
  "qt:5": [["कोई", "कोई before a number means “about”. “At most” is ज़्यादा से ज़्यादा."], ["और", "पाँच और समोसे means “five more samosas”. “At most” is ज़्यादा से ज़्यादा."], m("कुछ", "some", "“At most” is ज़्यादा से ज़्यादा.")],
  "qt:7": [["बहुत-सी बड़ी मकान", "बहुत-सी and बड़ी are feminine. मकान is masculine."], ["बड़े बहुत-से मकान", "Quantity words come first: बहुत-से बड़े मकान."], ["कुछ बड़े मकान", "कुछ means “some”, not “many”."]],
  "qt:8": [m("सब", "all", "“A certain amount” is थोड़ा-बहुत."), m("ज़्यादा से ज़्यादा", "at most", "“A certain amount” is थोड़ा-बहुत."), m("बहुत कम", "very little", "“A certain amount” is थोड़ा-बहुत.")],

  "in:0": [["रहो", "रहो is a command. As a subject, the infinitive stays direct: रहना."], ["रहूँगा", "रहूँगा is the future, “I will live”. As a subject, the infinitive stays direct: रहना."]],
  "in:1": [["खाता", `खाता is the imperfective participle. ${INF}`], ["खाओ", `खाओ is a command. ${INF}`], m("पीने", "drinking", "The sentence needs “eating”, खाने.")],
  "in:3": [not("पहुँचनें", "the oblique infinitive has no nasal: पहुँचने."), m("जाने", "going", "The sentence needs “reaching”, पहुँचने."), ["पहुँचो", `पहुँचो is a command. ${INF}`]],
  "in:4": [["खेलते", `खेलते is the imperfective participle. ${INF}`], ["खेलो", `खेलो is a command. ${INF}`], m("पढ़ने", "to study", "The sentence needs “to play”, खेलने.")],
  "in:5": [["पहले", "भेजने के पहले means “before sending”. “In order to” is के लिए."], ["बारे में", "भेजने के बारे में means “about sending”. “In order to” is के लिए."], ["पास", "के पास means “near” or “with”. “In order to” is के लिए."]],
  "in:6": [["सुनो", `सुनो is a command. ${INF}`], ["गाने", "गाने लायक़ means “worth singing”. The sentence needs “worth listening to”, सुनने लायक़."], ["देखने", "देखने लायक़ means “worth seeing”. The sentence needs “worth listening to”, सुनने लायक़."]],
  "in:7": [["पसंद", "पसंद है means “likes”. “Can, knows how to” is आना, बजाना आता है."], ["आतीं", "आतीं is feminine plural. The infinitive बजाना is a masculine noun, so आता."], ["चाहिए", "चाहिए means “needs” or “should”. “Can, knows how to” is आना, बजाना आता है."]],
  "in:8": [["बनाते", "बनाते is the imperfective participle. With आना the skill is the infinitive: बनाना."], ["खाना", "खाना खाना नहीं आता means “can't eat”. “Cook” is खाना बनाना."], ["बनाओ", "बनाओ is a command. With आना the skill is the infinitive: बनाना."]],
  "in:9": [["करता", `करता is the imperfective participle. ${INF}`], ["करो", `करो is a command. ${INF}`], ["कर", `कर is the stem. ${INF}`]],
  "in:10": [["चलाते", `चलाते is the imperfective participle. ${INF}`], ["चलाओ", `चलाओ is a command. ${INF}`], m("धोने", "washing", "The sentence needs “driving”, चलाने.")],
  "in:11": [["Because जाने is feminine", "The infinitive is a masculine noun. Before से it is oblique: जाने."], ["Because जाने is a command", "Commands are जाओ, जाइए. जाने is the oblique infinitive."], ["Because से makes it the future", "से does not change the tense. Before a postposition the infinitive is oblique: जाने."]],

  "mn:0": [["Raj must be on the plane at the moment.", "रेलगाड़ी means “train”. A plane is हवाई जहाज़."], ["Raj must be at the station at the moment.", "रेलगाड़ी में means “on the train”."], ["Raj must not be on the train at the moment.", "There is no नहीं in the sentence."]],
  "mn:1": [["We'll return only next year.", "महीने means “month”."], ["Only we will return next month.", "ही limits the word just before it, अगले महीने, not हम."], ["We won't return next month.", "There is no नहीं in the sentence."]],
  "mn:2": [["I have very few clothes.", "बहुत-से means “many”."], ["I had lots of clothes.", "हैं is present: “have”."], ["He has lots of clothes.", "मेरे पास means “I have”."]],
  "mn:3": [["The water of this village is fit to drink.", "नहीं makes it negative: “isn't fit”."], ["The water of that village isn't fit to drink.", "इस means “this”."], ["The milk of this village isn't fit to drink.", "पानी means “water”. Milk is दूध."]],
  "mn:4": [["My little brother can ride a bicycle.", "नहीं makes it negative: “can't”."], ["My big brother can't ride a bicycle.", "छोटे means “little” or “younger”."], ["My little brother can't drive a car.", "साइकिल is a bicycle. A car is गाड़ी."]],
  "mn:5": [["This room is the biggest.", "“Biggest” would be सब से बड़ा. काफ़ी means “quite”."], ["That room is quite big.", "यह means “this”."], ["This house is quite big.", "कमरा means “room”. A house is मकान or घर."]],
  "mn:6": [["Smoking is not allowed in this room.", "खाना खाना means “eating food”. Smoking is सिग्रेट पीना."], ["Eating is allowed in this room.", "मना means “forbidden”."], ["Eating is not allowed in that room.", "इस means “this”."]],

  "us:0": [["होना, करना, देना", "करना is regular in the future: करेगा. लेना is the third."], ["लेना, देना, पीना", "पीना only shortens its vowel: पिएगा. होना is the third."], ["आना, जाना, होना", "आना and जाना are regular: आएगा, जाएगा."]],
  "us:1": [["Yes: it adds था", "था is past. The future is one word: बोलेगा."], ["Only with आप", "Not with any subject. The future is one word: बोलेंगे."], ["Only in questions, with क्या", "Not in questions either. The future is one word: बोलेगा."]],
  "us:2": [["यहीं is feminine, यही masculine", "Neither shows gender. यहीं is a place, “right here”, and यही is “this very one”."], ["यही is “right here”, and यहीं is “this very one”", "It is the other way round: the nasal यहीं is the place."], ["यहीं is polite, यही casual", "Politeness has nothing to do with it. यहीं is a place and यही is “this very one”."]],
  "us:3": [["“Only red”", "“Only red” would be लाल ही. -सी adds “-ish”."], ["“The red one”", "-सी adds “-ish”: “reddish”."], ["“Not red”", "-सी adds “-ish”: “reddish”."]],
  "us:4": [["Yes: ही is a postposition, like को", "ही is not a postposition, so the word before it stays as it is."], ["Yes: the word before ही becomes feminine", "ही changes nothing about the word before it, except that some pronouns join with it, as in यही."], ["Only for pronouns: मैं ही becomes मुझ ही", "मैं ही stays direct. Some pronouns just join with ही, as in यही, but the case does not change."]],
  "us:5": [m("और", "and"), m("या", "or"), ["कि", "कि means “that” and joins a clause."]]
};

const fake = {"हमी": "hamī", "पहुँचनें": "pahũcnẽ"};
const later = {"लिखती": "likhtī", "जाओगे": "jāoge", "लिखूँगी": "likhū̃gī", "लिखोगी": "likhogī", "आऊँगा": "āū̃gā", "सीखेंगी": "sīkhẽgī", "ख़रीदेंगी": "kharīdẽgī",
  "ख़रीदोगी": "kharīdogī", "ख़रीदती": "kharīdtī", "खाएँगे": "khāẽge", "लौटूँगा": "lauṭū̃gā", "लौटेंगी": "lauṭẽgī", "लौटते": "lauṭte",
  "देंगी": "dẽgī", "लोगी": "logī", "पिएँगे": "piẽge", "पिऊँगा": "piū̃gā", "छुएगी": "chuegī", "छुएँगे": "chuẽge", "छुओगे": "chuoge",
  "सफ़ेद-सा": "safed-sā", "रहो": "raho", "रहूँगा": "rahū̃gā", "पहुँचो": "pahũco", "पढ़ने": "paṛhne", "देखने": "dekhne", "आतीं": "ātī̃",
  "धोने": "dhone", "बनाते": "banāte", "बनाओ": "banāo", "चलाते": "calāte", "चलाओ": "calāo", "खेलो": "khelo", "करेगा": "karegā",
  "बोलेंगे": "bolẽge"};

module.exports = {more, fake, later, few: []};
