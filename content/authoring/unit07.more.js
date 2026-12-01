"use strict";
// Unit 7: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit07.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const now = (w, en) => [w, `${w} is present: “${en}”. The sentence is about what used to happen.`];
const inf = (w, need) => [w, `${w} is the infinitive. The sentence needs the participle, ${need}.`];
const pp = (w, en, rule) => [w, `${w} means “${en}”. ${rule}`];

const more = {
  "ps:0": [["थी", "थी is singular. दादी जी takes the plural of respect, थीं."], now("हैं", "she chats"), ["है", "है is present and singular."]],
  "ps:1": [["करतीं", "करतीं is feminine plural. Raj is a boy."], inf("करना", "करता"), ["करो", "करो is a command. The sentence needs the participle, करता."]],
  "ps:2": [["थी", "थी is feminine singular. तुम takes the plural, and this is said to a man."], now("हो", "Where do you work?"), ["हैं", "हैं goes with आप, हम, ये and वे, and it is present."]],
  "ps:3": [["मेरी बहिनें सुबह जल्दी उठते थे ।", "उठते थे is masculine. बहिनें is feminine plural."], ["मेरी बहिनें सुबह जल्दी उठती हैं ।", "This is the sentence unchanged, in the present."], ["मेरी बहिनें सुबह जल्दी सोती थीं ।", "सोती means “sleep”. The sentence needs “get up”, उठती."]],
  "ps:4": [["जाता", "जाता is masculine singular. लड़कियाँ is feminine plural."], inf("जाना", "जाती"), m("आती", "come", "The sentence needs “go”, जाती.")],
  "ps:5": [now("है", "Mother knows Sanskrit"), ["थे", "थे is masculine plural. With को the verb agrees with संस्कृत, feminine singular."], ["हैं", "हैं is present and plural."]],
  "ps:6": [m("सोते", "sleep", "The sentence needs “play”, खेलते."), m("हँसते", "laugh", "The sentence needs “play”, खेलते."), ["खेलो", "खेलो is a command. The sentence needs the participle, खेलते."]],
  "ps:7": [["In the summer we will stay in the mountains.", "Nothing here points to the future. Without an auxiliary, रहते here means “would stay”."], ["In the summer we don't stay in the mountains.", "There is no नहीं in the sentence."], ["In the winter we would stay in the mountains.", "गर्मियों means “summer”."]],
  "ps:8": [["होतीं", "होतीं is feminine plural. हवा is singular."], inf("होना", "होती"), ["करती", "साफ़ करती थी means “used to clean” something. The air itself was clean: साफ़ होती थी."]],
  "ps:9": [["मेरा भाई दिल्ली में काम करती थी ।", "करती is feminine. भाई is masculine."], ["मेरा भाई दिल्ली में काम करता होगा ।", "करता होगा means “must work”. “Used to work” is करता था."], ["मेरा भाई दिल्ली में काम नहीं करता था ।", "नहीं makes it negative: “didn't use to work”."]],
  "ps:10": [["खातीं", "खातीं is feminine plural. वे लोग is masculine, so खाते."], m("पीते", "drink", "The sentence needs “eat”, खाते."), inf("खाना", "खाते")],

  "ko:0": [["कौन", "कौन asks “who?”. A statement needs कोई, “someone”."], m("हर कोई", "everyone", "The sentence needs “someone”, कोई."), m("सब कुछ", "everything", "The sentence needs “someone”, कोई.")],
  "ko:1": [["सब कुछ", "सब कुछ नहीं जानता means “doesn't know everything”."], ["किसी को", "किसी को नहीं जानता means “knows nobody”."], m("कुछ न कुछ", "something or other", "With नहीं, “nothing” is कुछ नहीं.")],
  "ko:2": [m("कोई", "someone"), m("कुछ", "something"), ["हर", "हर means “every” and needs a noun after it. “Everyone” is हर कोई."]],
  "ko:3": [["कोई", "कोई alone means “someone”: “Someone here speaks Hindi”."], m("कोई न कोई", "someone or other", "The sentence needs “everyone”, हर कोई."), ["किसी", "किसी is oblique, used before a postposition. “Everyone” is हर कोई."]],
  "ko:4": [m("कुछ", "something", "The sentence needs “everything”, सब कुछ."), ["कुछ नहीं", "कुछ नहीं means “nothing”."], m("कोई", "someone", "The sentence needs “everything”, सब कुछ.")],
  "ko:5": [["किसी", "किसी is oblique, used before a postposition. “Some more” is कुछ और."], m("सब कुछ", "everything", "“Some more” is कुछ और."), m("कोई न कोई", "someone or other", "“Some more” is कुछ और.")],
  "ko:6": [["कुछ", "कुछ और means “something else” or “some more”. “Someone else's” is किसी और का."], ["किन", "किन is the plural oblique of कौन, “which?”. “Someone else's” is किसी और का."], ["हर", "हर means “every”. “Someone else's” is किसी और का."]],

  "ks:0": [m("हर", "every", "The sentence needs “some”, कोई."), m("कई", "several", "कई needs a plural noun, and the sentence needs “some”, कोई."), ["कौनसी", "कौनसी asks “which?”. The sentence is a statement: कोई चिट्ठी."]],
  "ks:1": [m("हर", "every", "The sentence needs “a, any”, किसी."), ["कुछ", "कुछ is plural, “some”. One doctor before को is किसी."], m("कई", "several", "The sentence needs “a, any”, किसी.")],
  "ks:2": [["हर", "हर means “every” and goes with a singular noun. The sentence needs “some”, कुछ."], m("सब", "all", "The sentence needs “some”, कुछ."), ["किन", "किन is the plural oblique of कौन, “which?”. The sentence needs “some”, कुछ."]],
  "ks:3": [m("सब", "all", "The sentence needs “some”, कुछ."), ["कोई", "कोई is singular, and before को it would become किसी. With a plural noun, “some” is कुछ."], ["हर", "हर means “every” and goes with a singular noun. The sentence needs “some”, कुछ."]],
  "ks:4": [["सब", "सब दाल means “all the daal”. The sentence needs “some”, कुछ."], ["बहुत", "बहुत दाल means “a lot of daal”. The sentence needs “some”, कुछ."], m("हर", "every", "The sentence needs “some”, कुछ.")],
  "ks:5": [["बहुत", "बहुत छोटा means “very small”. “A bit” is कुछ."], ["सब से", "सब से छोटा means “the smallest”. “A bit” is कुछ."], ["ज़्यादा", "ज़्यादा छोटा means “smaller”. “A bit” is कुछ."]],
  "ks:6": [["कुछ", "कुछ सौ means “a few hundred”. “About” before a number is कोई."], ["कई", "कई सौ means “several hundred”. “About” before a number is कोई."], m("सब", "all", "“About” before a number is कोई.")],
  "ks:7": [["कई", "कई means “several”. “About” before a number is कोई."], m("हर", "every", "“About” before a number is कोई."), m("सब", "all", "“About” before a number is कोई.")],
  "ks:8": [["किन", "किन is plural. शहर here is one city, so किस."], ["कोई", "कोई means “some”, and before में it would become किसी. The question needs “which”, किस."], ["इस", "इस शहर means “this city”. The question needs “which”, किस."]],
  "ks:9": [["किसी", "किसी कमरे में means “in some room”. “Every” is हर."], ["इस", "इस कमरे में means “in this room”. “Every” is हर."], ["कोई", "कोई means “some”, and before में it would become किसी. “Every” is हर."]],

  "nd:0": [["उसे", "उसे means “to him” or “to her”: “He needs …”."], ["हमें", "हमें means “to us”: “We need …”."], ["तुम्हें", "तुम्हें means “to you”: “You need …”."]],
  "nd:1": [["थी", "थी is feminine singular. The verb agrees with समोसे, masculine plural."], now("हैं", "The guests need more samosas"), ["है", "है is present and singular."]],
  "nd:2": [["थे", "थे is masculine plural. The verb agrees with किताब, feminine singular."], now("है", "Raj needs a new book"), ["हैं", "हैं is present and plural."]],
  "nd:3": [m("वजह", "reason", "“Need” is ज़रूरत."), m("देर", "delay", "“Need” is ज़रूरत."), m("फ़र्क़", "difference", "“Need” is ज़रूरत.")],
  "nd:4": [pp("के", "of", "ज़रूरत is feminine, so it takes की."), pp("से", "from", "ज़रूरत is feminine, so it takes की."), pp("में", "in", "ज़रूरत is feminine, so it takes की.")],
  "nd:5": [["मोहन को चप्पलों की ज़रूरत थी ।", "थी is past: “Mohan needed sandals”."], ["मोहन चप्पलों की ज़रूरत है ।", "The one who needs takes को, मोहन को."], ["मोहन को जूतों की ज़रूरत है ।", "जूतों means “shoes”. Sandals are चप्पलों."]],
  "nd:6": [["उन", "उन को means “to them”: “Do they want tea?”."], ["किन", "किन is the plural oblique of कौन, “which?”. “Anyone” before को is किसी."], ["हर", "हर needs a noun after it. “Anyone” before को is किसी."]],
  "nd:7": [["किसी को यह पुरानी गाड़ी चाहिए ।", "There is no नहीं, “Someone needs this old car”."], ["किसी को यह पुराना गाड़ी नहीं चाहिए ।", "पुराना is masculine. गाड़ी is feminine, so पुरानी."], ["हर किसी को यह पुरानी गाड़ी नहीं चाहिए ।", "हर किसी को … नहीं means “not everyone”. “Nobody” is किसी को … नहीं."]],

  "or:0": [m("पाँच", "five", "“Fifth” is पाँचवाँ, and with क्लास it is पाँचवीं."), m("चौथी", "fourth", "The sentence needs “fifth”, पाँचवीं."), m("छठी", "sixth", "The sentence needs “fifth”, पाँचवीं.")],
  "or:1": [m("तीन", "three", "“Third” is तीसरा."), ["तीसरे", "तीसरे is masculine plural or oblique. सवाल here is direct singular, so तीसरा."], m("दूसरा", "second", "The sentence needs “third”, तीसरा.")],
  "or:2": [m("दूसरी", "second", "The sentence needs “first”, पहली."), m("एक", "one", "“First” is पहला, and with छुट्टी it is पहली."), m("तीसरी", "third", "The sentence needs “first”, पहली.")],
  "or:3": [m("चार", "four", "“Fourth” is चौथा, and before के साथ it is चौथे."), ["चौथी", "चौथी is feminine. बेटे is masculine."], m("तीसरे", "third", "The sentence needs “fourth”, चौथे.")],
  "or:4": [m("सातवाँ", "seventh"), m("पाँचवाँ", "fifth"), m("छहों", "all six")],
  "or:5": [m("बारह", "twelve", "Ordinals add -वाँ: बारहवाँ."), m("दसवाँ", "tenth"), m("आठवाँ", "eighth")],
  "or:6": [m("दोनों", "both", "The sentence needs “all three”, तीनों."), m("चारों", "all four", "The sentence needs “all three”, तीनों."), ["तीसरा", "तीसरा means “third”, and it is singular. The sentence needs “all three”, तीनों."]],
  "or:7": [m("हज़ारों", "thousands of", "The sentence needs “hundreds of”, सैकड़ों."), m("दर्जनों", "dozens of", "The sentence needs “hundreds of”, सैकड़ों."), m("लाखों", "hundreds of thousands of", "The sentence needs “hundreds of”, सैकड़ों.")],
  "or:8": [m("तीनों", "all three", "The sentence needs “both”, दोनों."), m("दूसरे", "other” or “second", "The sentence needs “both”, दोनों."), m("चारों", "all four", "The sentence needs “both”, दोनों.")],
  "or:9": [m("लाखों", "hundreds of thousands of", "The sentence needs “thousands of”, हज़ारों."), m("दर्जनों", "dozens of", "The sentence needs “thousands of”, हज़ारों."), m("करोड़ों", "tens of millions of", "The sentence needs “thousands of”, हज़ारों.")],

  "cj:0": [["होते", "होते is plural. डाकघर is singular, so होता."], inf("होना", "होता"), ["करते", "बंद करना needs someone who closes something. The post office itself closes: बंद होता है."]],
  "cj:1": [["करते", "करते is plural. मैं is singular, so करता."], inf("करना", "करता"), ["होते", "शुरू होना means “to begin” by itself. I start something: शुरू करता हूँ."]],
  "cj:2": [["होते", "होते is plural. काम is singular, so होता."], ["करते", "शुरू करना needs someone who starts something. The work itself starts: शुरू होता है."], inf("होना", "होता")],
  "cj:3": [["ठीक", "ठीक करती है means “mends” or “fixes”. “Cleans” is साफ़ करती है."], ["पसंद", "पसंद करती है means “likes”. “Cleans” is साफ़ करती है."], ["बंद", "बंद करती है means “closes”. “Cleans” is साफ़ करती है."]],
  "cj:4": [["पसंद", "पसंद करता है means “likes”. “Finishes” is ख़त्म करता है."], ["ठीक", "ठीक करता है means “mends” or “fixes”. “Finishes” is ख़त्म करता है."], ["महसूस", "महसूस करता है means “feels”. “Finishes” is ख़त्म करता है."]],
  "cj:5": [["मेरी छुट्टी शुक्रवार को शुरू होती है ।", "शुरू होती है means “begins”. “Ends” is ख़त्म होती है."], ["मेरी छुट्टी शुक्रवार को ख़त्म होती थी ।", "होती थी means “used to end”."], ["मेरी छुट्टी शुक्रवार को ख़त्म होते हैं ।", "होते हैं is plural. छुट्टी is feminine singular, so होती है."]],
  "cj:6": [["होते", "होते is plural. स्कूल is singular, so होता."], inf("होना", "होता"), ["करते", "शुरू करना needs someone who starts something. School itself started: शुरू होता था."]],

  "mn:0": [["As a child I used to be very frightened in the morning.", "रात को means “at night”."], ["As a child I was never frightened at night.", "There is no कभी नहीं, बहुत डरती थी means “used to be very frightened”."], ["As a child I used to sleep a lot at night.", "डरती means “be frightened”. “Sleep” is सोती."]],
  "mn:1": [["There is always something or other at home in the evening.", "कोई न कोई means “someone or other”. “Something or other” is कुछ न कुछ."], ["There was always someone at home in the evening.", "होता है is present: “there is”."], ["There is sometimes someone at home in the evening.", "हमेशा means “always”."]],
  "mn:2": [["The weather is rather hot today.", "ठंडा means “cold”."], ["The weather was rather cold today.", "है is present: “is”."], ["The weather is rather cold tomorrow.", "आज means “today”."]],
  "mn:3": [["He needs something else.", "था is past: “needed”."], ["I needed something else.", "उसे means “to him” or “to her”, not “to me”."], ["He had something else.", "चाहिए means “needed” or “wanted”, not “had”."]],
  "mn:4": [["About five students are sitting at the station.", "थे is past: “were sitting”."], ["About five teachers were sitting at the station.", "विद्यार्थी means “students”. A teacher is अध्यापक."], ["About five students were sitting at the hotel.", "स्टेशन is the station. A hotel is होटल."]],
  "mn:5": [["My second sister is a doctor.", "तीसरी means “third”."], ["My third brother is a doctor.", "बहिन means “sister”."], ["My third sister was a doctor.", "है is present: “is”."]],
  "mn:6": [["Hundreds of letters used to come to the office.", "हज़ारों means “thousands of”."], ["Thousands of letters used to go out from the office.", "आती means “come”."], ["Thousands of newspapers used to come to the office.", "चिट्ठियाँ means “letters”."]],
  "mn:7": [["My brother needed new sandals.", "जूते means “shoes”. Sandals are चप्पलें."], ["My brother needed old shoes.", "नए means “new”."], ["My brothers needed new shoes.", "भाई को is singular. “Brothers” would be भाइयों को."]],

  "ru:0": [["Yes, but only in the negative", "Negative or not, a one-off past event needs the perfective."], ["Yes, if the speaker is a man", "The speaker makes no difference. A one-off past event needs the perfective."], ["Yes, as long as it ends in था", "था makes it “used to”. A one-off past event needs the perfective."]],
  "ru:1": [["को", "को is a postposition. The subject is थैला, which चाहिए goes with."], ["नया", "नया describes the subject. The subject itself is थैला."], ["राज को", "राज को is oblique, and an oblique phrase is never the subject. The subject is थैला."]],
  "ru:2": [["किस is polite and किसी is casual", "Politeness has nothing to do with it. किसी comes from कोई, and किस from कौन."], ["किसी and किस mean the same", "किसी means “some(one)” and किस asks “who?” or “which?”."], ["किसी is feminine and किस is masculine", "Neither shows gender. किसी comes from कोई, and किस from कौन."]],
  "ru:3": [["When it is plural", "In the plural it becomes कुछ. It stays कोई only for “about” before a number."], ["When it means “someone”", "Then it becomes किसी, as in किसी को."], ["After हर", "हर कोई becomes हर किसी before a postposition."]],
  "ru:4": [["कई, in both", "कई means “several”. The plural of कोई and किसी is कुछ."], ["सब, in both", "सब means “all”. The plural of कोई and किसी is कुछ."], ["किन, in both", "किन is the plural oblique of कौन. The plural of कोई and किसी is कुछ."]],
  "ru:5": [["Because someone closes the shop, and होना shows that", "A person closing something takes बंद करना. होना is used when nothing is acted on."], ["Because बंद is a verb", "बंद is an adjective, “closed”. होना or करना makes the verb."], ["Because होती है is more polite", "Politeness has nothing to do with it. होना is used when nothing is acted on."]],
  "ru:6": [["Like nouns, adding -एँ in the plural: पाँचवाएँ", "Ordinals agree like -ा adjectives, with nasal endings: पाँचवीं, पाँचवें."], ["Only with feminine nouns, as in पाँचवीं", "They agree with any noun, like -ा adjectives: पाँचवाँ, पाँचवें, पाँचवीं."], ["With -ों before a postposition: पाँचवों", "Like any adjective before a noun, an ordinal never takes -ों: पाँचवें कमरे में."]]
};

const fake = {"पाँचवों": "pā̃cvõ", "पाँचवाएँ": "pā̃cvāẽ"};
const later = {"खेलो": "khelo", "खातीं": "khātī̃", "जूतों": "jūtõ", "चौथी": "cauthī", "छठी": "chaṭhī", "छहों": "chahõ"};

module.exports = {more, fake, later, few: []};
