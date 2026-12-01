"use strict";
// Unit 13: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit13.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const pp = (name, w, en, rule) => [w, `${w.replace(name + " ", "")} means “${en}”. ${rule}`];
const CH = "With चाहिए the person takes को.";
const HAS = "With an infinitive + होना or पड़ना, the person takes को.";
const MIL = "With मिलना “to get”, the receiver takes को.";

const more = {
  "jb:0": [["अगर", "अगर means “if”, and it goes with तो. “When … then” is जब … तब."], m("जैसे", "as” or “like", "“When” is जब."), ["जो", "जो means “who” or “which”. “When” is जब."]],
  "jb:1": [["तक", "तक means “until”. The correlative of जब is तब."], ["भी", "भी means “too”. The correlative of जब is तब."], ["वह", "वह means “he” or “that”. The correlative of जब is तब."]],
  "jb:2": [["जब से", "जब से starts the relative clause. Its correlative is तब से."], ["तभी", "तभी means “just then”. The correlative of जब से is तब से."], ["तब", "तब alone means “then”. The correlative of जब से is तब से."]],
  "jb:3": [["जब तक", "जब तक starts the relative clause. Its correlative is तब तक."], ["तभी", "तभी means “just then”. The correlative of जब तक is तब तक."], ["तब", "तब alone means “then”. The correlative of जब तक is तब तक."]],
  "jb:4": [["Sita will stay with the child after the doctor comes.", "जब तक … नहीं … तब तक means “until”."], ["The doctor will stay with the child until Sita comes.", "सीता is the one who stays: सीता … रहेगी."], ["Sita stayed with the child until the doctor came.", "रहेगी is the future: “will stay”."]],
  "jb:5": [["तब तक", "तब तक means “until then”. The correlative of जैसे ही is वैसे ही."], ["जब", "जब starts a relative clause. The correlative of जैसे ही is वैसे ही."], m("कैसे", "how", "The correlative of जैसे ही is वैसे ही.")],
  "jb:6": [["ही", "जब ही is not used. “Whenever” is जब भी."], ["तो", "तो does not follow जब. “Whenever” is जब भी."], ["कि", "कि means “that”. “Whenever” is जब भी."]],
  "jb:7": [["until then", "That is तब तक. तभी means “just then”."], ["sometimes", "That is कभी कभी. तभी means “just then”."], ["never", "That is कभी नहीं. तभी means “just then”."]],
  "jb:8": [["जब माँ फ़ोन करेंगी तब मैं उन्हें सब कुछ बताऊँगी ।", "बताऊँगी is feminine. The speaker is a man."], ["जब माँ फ़ोन करेंगी तब मैं उन्हें सब कुछ बताता हूँ ।", "बताता हूँ is a present habit. The second sentence is in the future: बताऊँगा."], ["तब माँ फ़ोन करेंगी जब मैं उन्हें सब कुछ बताऊँगा ।", "This turns it round: “Mother will phone when I tell her everything”."]],
  "jb:9": [["When I was little, we lived in a city.", "गाँव means “village”."], ["When I was ill, we lived in a village.", "छोटा means “little”."], ["When I was little, they lived in a village.", "हम means “we”."]],

  "ch:0": [pp("मोहन", "मोहन से", "from Mohan” or “with Mohan", CH), pp("मोहन", "मोहन का", "Mohan's", CH), pp("मोहन", "मोहन में", "in Mohan", CH)],
  "ch:1": [["धोए", "धोए is the perfective. चाहिए follows the infinitive."], ["धोता", "धोता is the imperfective participle. चाहिए follows the infinitive."], ["धोओ", "धोओ is a command. चाहिए follows the infinitive."]],
  "ch:2": [["सुनी", "सुनी is the perfective. चाहिए follows the infinitive."], ["सुनो", "सुनो is a command. चाहिए follows the infinitive."], ["सुनानी", "सुनाना means “to tell” or “to recite”. “Listen to” is सुनना."]],
  "ch:3": [["है", "है is present. “Should have” is चाहिए था, here थी."], ["थीं", "थीं is plural. It agrees with फ़िल्म, which is singular: थी."], ["हो", "हो does not follow चाहिए. “Should have” is चाहिए था, here थी."]],
  "ch:4": [["लाते", "लाते is the imperfective participle. चाहिए follows the infinitive."], ["लाओ", "लाओ is a command. चाहिए follows the infinitive."], ["लानी", "लानी is feminine. With को on the object, the infinitive is masculine: लाना."]],
  "ch:5": [["थे", "थे is plural. With को on the object, it is masculine singular: था."], ["है", "है is present. “Should have” is चाहिए था."], ["हो", "हो does not follow चाहिए. “Should have” is चाहिए था."]],
  "ch:6": [["रहो", "रहो is a command. चाहिए follows the infinitive."], ["रहीं", "रहीं is the perfective. चाहिए follows the infinitive."], ["रहेंगी", "रहेंगी is the future. चाहिए follows the infinitive."]],
  "ch:7": [["सीता को नई साड़ी ख़रीदनी चाहिए थी ।", "चाहिए थी means “should have bought”."], ["सीता ने नई साड़ी ख़रीदनी चाहिए ।", "With चाहिए the person takes को, not ने."]],
  "ch:9": [["आप को डाक्टर से मिलना चाहिए था ।", "चाहिए था means “should have seen”."], ["आप को डाक्टर से मिलना पड़ेगा ।", "पड़ेगा means “will have to”, a compulsion. “Should” is चाहिए."]],
  "ch:10": [["थे", "थे is masculine. It agrees with बातें, feminine plural: थीं."], ["हैं", "हैं is present. “Should have” is चाहिए थीं."], ["हों", "हों does not follow चाहिए. “Should have” is चाहिए थीं."]],

  "pd:0": [["मिली", "मिली is the perfective. “Have to” is the infinitive + है, मिलना है."], ["मिलो", "मिलो is a command. “Have to” is the infinitive + है, मिलना है."], ["मिलूँ", "मिलूँ is the subjunctive. “Have to” is the infinitive + है, मिलना है."]],
  "pd:2": [["पड़ेगा", "पड़ेगा is the future: “will have to”. “Had to” is पड़ा."], ["पड़ना", "पड़ना is the infinitive. “Had to” is पड़ा."]],
  "pd:3": [["पड़ेगी", "पड़ेगी is the future: “will have to”. “Had to” is पड़ी."], ["पड़ती", "पड़ती needs an auxiliary and means a regular compulsion. “Had to” is पड़ी."], ["पड़ीं", "पड़ीं is plural. It agrees with साड़ी, which is singular: पड़ी."]],
  "pd:4": [["पड़ा", "पड़ा is the perfective, and पड़ा है means “has had to”. A daily habit is पड़ता है."], ["पड़ेगा", "पड़ेगा is the future, and it does not go with है. A daily habit is पड़ता है."], ["पड़ना", "पड़ना is the infinitive. A daily habit is पड़ता है."]],
  "pd:5": [["पड़ा", "पड़ा is past: “had to”. The sentence needs “will have to”, पड़ेगा."], ["पड़ता", "पड़ता is a regular compulsion and needs an auxiliary. The sentence needs “will have to”, पड़ेगा."]],
  "pd:6": [["वह लौटेगा ।", "लौटेगा is a plain future, “he will go back”, with no compulsion at all."], ["वह लौटना चाहता है ।", "चाहता है means “wants”. It is not a compulsion."], ["उसे लौटना चाहिए था ।", "चाहिए था means “should have”, a duty that was not done."]],
  "pd:7": [["Is there something you need to sell?", "ख़रीदना means “to buy”."], ["Did you have to buy something?", "है is present: “Is there something you need to …?”."], ["Do you have something to eat?", "ख़रीदना means “to buy”, not “to eat”."]],
  "pd:8": [pp("मोहन", "मोहन से", "from Mohan” or “with Mohan", HAS), pp("मोहन", "मोहन का", "Mohan's", HAS), pp("मोहन", "मोहन में", "in Mohan", HAS)],
  "pd:9": [["पड़ा", "पड़ा is masculine singular. It agrees with चिट्ठियाँ, feminine plural: पड़ीं."], ["पड़ेंगी", "पड़ेंगी is the future: “will have to”."], ["पड़तीं", "पड़तीं is a regular compulsion and needs an auxiliary. “Had to” is पड़ीं."]],
  "pd:10": [["राज को चलकर दफ़्तर जाना है ।", "जाना है means “has to go”, as planned. पड़ा says he had to, unwillingly."], ["राज को चलकर दफ़्तर जाना पड़ेगा ।", "पड़ेगा is the future: “will have to”."], ["राज ने चलकर दफ़्तर जाना पड़ा ।", "With पड़ना the person takes को, not ने."]],

  "jo:0": [["किस", "किस लड़की asks “which girl?”. A relative clause starts with जो."], ["जिसने", "जिसने needs a verb that takes ने. गा रही है takes none: जो."], ["कोई", "कोई लड़की means “some girl”. A relative clause starts with जो."]],
  "jo:1": [["उसे", "उसे means “to him” or “him”. The correlative here is the subject: वह."], ["उसका", "उसका means “his”. The correlative here is the subject: वह."], ["वे", "वे is plural. The boy is one person: वह."]],
  "jo:2": [["कौन", "कौन does not take ने, and it asks a question. A relative clause needs जिस."], ["जिन", "जिन is plural. आदमी here is one man: जिस."], ["जिसे", "जिसे means “to whom” or “whom”. Before आदमी ने, the relative is जिस."]],
  "jo:3": [["जिन्होंने", "जिन्होंने is plural. The correlative उसे is singular: जिसने."], ["कौन", "कौन asks “who?”, and it would need ने here. A relative clause needs जिसने."]],
  "jo:4": [["उनका", "उनका means “their”. With मिलना the receiver takes को, उन्हें."], ["उन्होंने", "उन्होंने has ने, but मिलना takes को, उन्हें."], ["उसे", "उसे is singular. जो लोग is plural: उन्हें."]],
  "jo:5": [["किस", "किस is singular and asks a question. A relative clause before बच्चों needs जिन."], ["जिन्हें", "जिन्हें already contains को, and को follows बच्चों. Before a noun the relative is जिन."]],
  "jo:6": [["किसने", "किसने asks “who?”. A relative clause needs जिन्होंने."], ["जिन्हें", "जिन्हें means “to whom”. मदद की takes ने, so जिन्होंने."]],
  "jo:7": [["उसका", "उसका means “its”. The sari is the object: उसे."], ["उन्हें", "उन्हें is plural. The sari is one thing: उसे."], ["उससे", "उससे means “from it”. The sari is the object: उसे."]],
  "jo:8": [["सब", "जो सब is not used. “Whoever” is जो कोई."], ["हर", "हर needs a noun after it. “Whoever” is जो कोई."], ["कौन", "कौन asks a question. “Whoever” is जो कोई."]],
  "jo:9": [["Never forget whatever I have taught you.", "तुमने सीखा means “you have learned”."], ["Never forget whatever you have read.", "सीखा means “learned”. “Read” is पढ़ा."], ["Forget whatever you have learned.", "कभी मत means “never”."]],
  "jo:10": [["जो किताब मैंने ख़रीदा, वह बहुत महँगी थी ।", "ख़रीदा is masculine. With ने the verb agrees with किताब, which is feminine: ख़रीदी."], ["जो किताब मैंने ख़रीदी, उसने बहुत महँगी थी ।", "उसने has ने, but होना takes none: वह."], ["जो किताब मैं ख़रीदी, वह बहुत महँगी थी ।", "ख़रीदना takes ने in the perfective: मैंने."]],

  "ml:0": [["मिलेगी", "मिलेगी is the future: “will get”. “Got” is मिली."], ["मिलती", "मिलती needs an auxiliary and means a habit. “Got” is मिली."]],
  "ml:1": [["मिला", "मिला है means “has been found”. “Is to be had” is मिलता है."], ["मिलतीं", "मिलतीं is feminine plural. It agrees with दूध, masculine singular: मिलता."], ["मिलना", "मिलना is the infinitive. “Is to be had” is मिलता है."]],
  "ml:2": [pp("राज", "राज से", "from Raj” or “with Raj", MIL), pp("राज", "राज का", "Raj's", MIL), pp("राज", "राज में", "in Raj", MIL)],
  "ml:3": [["बाज़ार में मुझे उषा मिलेगी ।", "मिलेगी is the future: “I will run into Usha”."], ["बाज़ार में मैंने उषा मिली ।", "मिलना takes no ने. The one who meets by chance takes को, मुझे."], ["बाज़ार में मुझसे उषा मिली ।", "मुझसे मिली means Usha met me on purpose. By chance is मुझे उषा मिली."]],
  "ml:4": [["Raj looks very much like my father.", "अपने means “his own”."], ["Raj looked very much like his father.", "है is present: “looks”."], ["Raj looks very much like his brother.", "पिता means “father”."]],
  "ml:5": [["जल्दी", "जल्दी means “quickly”. “Together” is मिल-जुलकर."], ["छोड़कर", "छोड़कर means “except” or “leaving”. “Together” is मिल-जुलकर."], ["दौड़कर", "दौड़कर means “running”. “Together” is मिल-जुलकर."]],
  "lg:0": [["लगतीं", "लगतीं is plural and means a habit. “Did you like” is लगी."], ["लगेगी", "लगेगी is the future: “will you like”."], ["मिली", "मिली means “got”. “Like, seem” is लगना."]],
  "lg:1": [["लगीं", "लगीं is plural. It agrees with भूख, which is singular: लगी."], ["लगती", "लगती है means “gets hungry”, as a habit. “Are hungry now” is लगी है."], ["मिली", "मिली means “got”. Hunger “strikes”: भूख लगी है."]],
  "lg:2": [["लगा", "लगा है means “has struck” once. Being afraid of dogs in general is डर लगता है."], ["लगतीं", "लगतीं is feminine plural. It agrees with डर, masculine singular: लगता."], ["लगना", "लगना is the infinitive. The sentence needs लगता है."]],
  "lg:3": [["लगे थे", "लगे थे is past: “it had taken”. A general fact is लगते हैं."], ["लगा है", "लगा है is singular and means “has taken”. A general fact about घंटे is लगते हैं."]],
  "lg:4": [["लिखती", "लिखती is the imperfective participle. Before में the infinitive is oblique: लिखने."], ["लिखी", "लिखी is the perfective. Before में the infinitive is oblique: लिखने."], ["लिखो", "लिखो is a command. Before में the infinitive is oblique: लिखने."]],
  "lg:5": [["This question seems easy to me.", "नहीं makes it negative: “doesn't seem easy”."], ["That question doesn't seem easy to me.", "यह means “this”."], ["This question didn't seem easy to me.", "लगता, with है dropped, is present: “doesn't seem”."]],
  "lg:6": [["लगेगी", "लगेगी is the future: “will get hurt”. Here कल means “yesterday”: लगी."], ["लगती", "लगती needs an auxiliary and means a habit. “Got hurt” is लगी."]],

  "mn:0": [["Whenever he phones me, I'm not at home.", "मैं उसे फ़ोन करता हूँ means “I phone him”."], ["Whenever I phone him, he is at home.", "नहीं makes it negative: “isn't at home”."], ["Whenever I visit him, he isn't at home.", "फ़ोन करता हूँ means “phone”."]],
  "mn:1": [["We'll have to stay in Allahabad for three days.", "दो means “two”."], ["We had to stay in Allahabad for two days.", "पड़ेगा is the future: “will have to”."], ["We want to stay in Allahabad for two days.", "पड़ेगा means “will have to”, a compulsion."]],
  "mn:2": [["This poor dog is hurt.", "उस means “that”."], ["That poor dog is frightened.", "चोट means “injury”. Fear is डर."], ["That poor dog will get hurt.", "लगी है means “has got”: the dog is hurt."]],
  "mn:3": [["The day after we reached Delhi, it rained a lot.", "उसी दिन means “that very day”."], ["The very day we left Delhi, it rained a lot.", "पहुँचे means “reached”."], ["The very day we reached Delhi, it was very hot.", "बारिश means “rain”."]],
  "mn:4": [["Last night a shop in their village caught fire.", "हमारे means “our”."], ["Last night a house in our village caught fire.", "दुकान means “shop”."], ["Last night a shop in our village opened.", "आग लग गई means “caught fire”."]],
  "mn:5": [["Raj doesn't like sweets, but he should eat them.", "अच्छी लगती है means “likes”, and नहीं goes with खानी चाहिए."], ["Raj likes sweets, but he must not buy them.", "खानी means “to eat”."], ["Raj liked sweets, but he shouldn't eat them.", "लगती है is present: “likes”."]],
  "mn:6": [["I don't like living in the village.", "There is no नहीं in the sentence."], ["I like living in the city.", "गाँव means “village”."], ["I liked living in the village.", "लगता है is present: “like”."]],

  "us:0": [["y- (यह, यहाँ)", "Those are the “this, here” words. Relative words begin with j-: जो, जब, जैसे."], ["m- (मैं, मेरा)", "Those are the “I, my” words. Relative words begin with j-: जो, जब, जैसे."], ["s- (सब, से)", "Relative words begin with j-: जो, जब, जैसे."]],
  "us:1": [["nothing: सीखनी never changes", "It changes to agree with the object: सीखना, सीखनी."], ["the feminine word चाहिए", "चाहिए never changes. सीखनी agrees with हिन्दी."], ["वह, the person behind उसे", "उसे has को, so the infinitive cannot agree with it. It agrees with हिन्दी."]],
  "us:3": [["A wish", "A wish is चाहना. पड़ा suggests an unplanned or unwelcome compulsion."], ["A plan made in advance", "That is the infinitive + है. पड़ा suggests an unplanned or unwelcome compulsion."], ["Ability", "That is सकना. पड़ा suggests an unplanned or unwelcome compulsion."]],
  "us:4": [["उसने would be more polite", "Politeness has nothing to do with it. Each pronoun takes the case its own clause needs."], ["वह is the relative pronoun", "The relative is जिस. वह is the correlative, and रहता takes no ने."], ["Because the subject is plural", "आदमी here is singular. Each pronoun takes the case its own clause needs."]],
  "us:5": [["The giver", "The giver need not be mentioned. The subject is the thing received."], ["The place", "The place is not the subject. The subject is the thing received."], ["The verb मिलना itself", "A verb is not its own subject. The subject is the thing received."]],
  "us:6": [["में, the postposition", "A postposition is never the subject. The subject is दो घंटे."], ["लगे itself", "लगे is the verb. Its subject is दो घंटे."], ["मैं, the writer, understood", "The writer is not the subject of लगना here. The subject is दो घंटे."]],
  "us:7": [["when … then", "That is जब … तब, without नहीं and तक."], ["as soon as … just then", "That is जैसे ही … वैसे ही."], ["whenever … every time", "That is जब भी."]]
};

const fake = {};
const later = {"उससे": "usse", "पड़": "paṛ", "पड़तीं": "paṛtī̃", "पड़ेंगी": "paṛẽgī", "बताऊँगी": "batāū̃gī", "बताता": "batātā", "मिलतीं": "miltī̃", "मिलूँ": "milū̃", "रहेंगी": "rahẽgī", "लगतीं": "lagtī̃", "लगेगी": "lagegī", "लानी": "lānī", "लिखती": "likhtī", "सुनानी": "sunānī"};

module.exports = {more, fake, later, few: []};
