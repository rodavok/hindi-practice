"use strict";
// Unit 18: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit18.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const STATE = "A state is the perfective participle + हुआ, agreeing like an adjective.";
const CAUS = "In a causative sentence, the person made to do the work takes से.";

const more = {
  "pt:0": [["तोड़ा", `तोड़ा comes from तोड़ना, “to break” something. The cup is in a broken state: टूटा हुआ. ${STATE}`], ["टूटता", "टूटता हुआ means “breaking”, in progress. “Broken” is टूटा हुआ."]],
  "pt:1": [m("खड़ी", "standing", "The sentence needs “sitting”, बैठी."), ["बैठती", "बैठती हुई means “in the act of sitting down”. A state is बैठी हुई."], ["बैठीं", "बैठीं is plural. लड़की is singular: बैठी."]],
  "pt:2": [["गिराए", "गिराए comes from गिराना, “to knock down”. The man had fallen: गिरे हुए."], ["गिरते", "गिरते हुए means “falling”, in progress. “Fallen” is गिरे हुए."], not("गिरों", "a participle never takes -ों: गिरे हुए.")],
  "pt:3": [["दिए", "दिए हुए means “having given”. “Holding” is लिए हुए."], ["ली", "ली is feminine. As an adverb the participle ends in -े: लिए हुए."], ["लेते", "लेते हुए means “while taking”. “Holding” is लिए हुए."]],
  "pt:4": [["I saw her singing a song.", "सुना means “heard”."], ["I sang her a song.", "गाते हुए means she was singing."], ["I heard her laughing.", "गाना गाते हुए means “singing a song”."]],
  "pt:5": [["ही", "गाते ही means “as soon as she sang”. “Singing” is गाते हुए."], ["थी", "थी does not fit here. “Singing” as an adverb is गाते हुए."]],
  "pt:6": [["बनता", "बनता हुआ means “being made”. A finished state is बना हुआ."], ["बनना", "बनना is the infinitive. A finished state is बना हुआ."], m("टूटा", "broken", "The sentence needs “made”, बना.")],
  "pt:7": [["खिड़की टूटी हुई है ।", "है is present: “is broken”."], ["खिड़की टूटा हुआ था ।", "टूटा हुआ is masculine. खिड़की is feminine."], ["खिड़की टूट रही थी ।", "टूट रही थी means “was breaking”."]],
  "pt:8": [m("बैठी", "sitting", "A parked car is खड़ी, “standing”."), ["खड़ीं", "खड़ीं is plural. गाड़ी is singular: खड़ी."], ["चलती", "चलती हुई गाड़ी means “a moving car”. “Standing” is खड़ी."]],

  "pa:0": [["लिखे", "लिखे is the perfective. “Writing all day long” repeats the imperfective: लिखते लिखते."], ["लिखकर", "लिखकर means “having written”. “Writing all day long” is लिखते लिखते."], ["लिखो", "लिखो is a command. “Writing all day long” is लिखते लिखते."]],
  "pa:1": [["से", "जाते से is not used. “On your way” is जाते समय."], ["तक", "जाते तक is not used. “On your way” is जाते समय."], ["बिना", "बिना comes before the verb, and it needs the perfective: बिना जाए."]],
  "pa:2": [["हुए", "उतरते हुए means “while getting off”. “As soon as” is उतरते ही."], ["बाद", "उतरते बाद is not used. “As soon as” is उतरते ही."], ["तक", "उतरते तक is not used. “As soon as” is उतरते ही."]],
  "pa:3": [["की", "की is feminine. Before आते ही the subject takes के, माँ के आते ही."], ["से", "से means “from”. Before आते ही the subject takes के."], ["ने", "ने goes with the perfective. Before आते ही the subject takes के."]],
  "pa:4": [["बचीं", "बचीं is plural. गाड़ी is singular: बची."], ["बचे", "बचे is masculine plural. गाड़ी is feminine singular: बची."], ["बचाया", "बचाया means someone saved it, and needs ने. The car itself escaped: बची."]],
  "pa:5": [["पूछकर", "पूछकर means “having asked”. “Without asking” is बिना पूछे."], ["पूछते", "पूछते is the imperfective. बिना takes the perfective in -े: पूछे."], ["पूछो", "पूछो is a command. “Without asking” is बिना पूछे."]],
  "pa:6": [["Grandpa woke up listening to the radio.", "सो गए means “fell asleep”."], ["Grandma fell asleep listening to the radio.", "दादा जी means “Grandpa”."], ["Grandpa fell asleep listening to music.", "रेडियो is the radio."]],
  "pa:7": [["सोचकर", "सोचकर means “after thinking”."], ["सोचते ही", "सोचते ही means “as soon as one thinks”."], ["बिना सोचना", "बिना takes the perfective in -े: बिना सोचे."]],
  "pa:8": [["बाद", "खाते बाद is not used. “While eating” is खाते समय."], ["तक", "खाते तक is not used. “While eating” is खाते समय."], ["से", "खाते से is not used. “While eating” is खाते समय."]],
  "pa:9": [["As soon as he heard what I said, he burst into tears.", "हँस पड़ा means “burst out laughing”."], ["As soon as I heard what he said, I burst out laughing.", "मेरी बात means “what I said”, and वह is the one who laughed."], ["When he heard what I said, he didn't laugh.", "There is no नहीं in the sentence."]],

  "sn:0": [["जाएगा", "जाएगा is the future. “It's an hour since” is हो गया."], ["रहा", "हो रहा means “is becoming”. “It's an hour since” is हो गया."], ["सकता", "हो सकता means “can be”. “It's an hour since” is हो गया."]],
  "sn:1": [["करना", "करना is the infinitive. “Has been working” is करते हुए."], ["कर", "कर is the stem. “Has been working” is करते हुए."], ["करके", "करके means “having done”. “Has been working” is करते हुए."]],
  "sn:2": [["बनाए", "बनाए is plural. खाना is masculine singular: बनाया."], ["बनी", "बनी comes from बनना and is feminine. “The food Mother makes” is माँ का बनाया खाना."], ["बनाना", "बनाना is the infinitive. “The food Mother makes” is माँ का बनाया खाना."]],
  "sn:3": [["रहकर", "रहकर means “having stayed”. “While you're around” is आपके रहते."], ["रहो", "रहो is a command. “While you're around” is आपके रहते."], ["रहता", "रहता is singular and agrees. Used this way the participle is रहते."]],
  "sn:4": [["उठाते", "उठाते is the imperfective. “Despite my trying” is मेरे उठाए भी."], ["उठाकर", "उठाकर means “having lifted”. “Despite my trying” is मेरे उठाए भी."], ["उठाना", "उठाना is the infinitive. “Despite my trying” is मेरे उठाए भी."]],
  "sn:5": [["He'd been gone barely an hour when he came back.", "दस मिनट means “ten minutes”."], ["He'd been gone barely ten days when he came back.", "मिनट means “minutes”."], ["He'll be gone ten minutes and then come back.", "हुए थे and लौट आया are past."]],
  "sn:6": [["मुझे इंतज़ार करते हुए एक घंटा हो गया था ।", "हो गया था is past: “I had been waiting”."], ["मुझे इंतज़ार करते हुए एक दिन हो गया है ।", "दिन means “day”. The sentence needs “an hour”, एक घंटा."], ["मैं इंतज़ार करते हुए एक घंटा हो गया है ।", "The person takes को, मुझे."]],

  "tr:0": [["पहुँचवाना", "पहुँचवाना means “to have something delivered” by someone."], ["पढ़ाना", "पढ़ाना is the transitive partner of पढ़ना, “to teach”."], ["बनाना", "बनाना is the transitive partner of बनना, “to make”."]],
  "tr:1": [["बचे", "बचे comes from बचना, “to escape”, and is plural. The police saved him: बचाया."], ["बचाए", "बचाए is plural. With को on the object the verb is masculine singular: बचाया."], ["बचवाया", "बचवाया means “had him saved” by someone else."]],
  "tr:2": [["सुलाया", "सुलाया is the perfective. Before दिया the compound uses the stem: सुला."], ["सुलाकर", "सुलाकर means “having put to sleep”. Before दिया the compound uses the stem: सुला."]],
  "tr:3": [["खिलाए", "खिलाए is plural. With ने the verb agrees with खाना, singular: खिलाया."], ["खिलवाया", "खिलवाया means “had someone serve”."], ["दिखाया", "दिखाया means “showed”. “Served” is खिलाया."]],
  "tr:4": [["दिखाईं", "दिखाईं is plural. With ने the verb agrees with गाड़ी, singular: दिखाई."], ["देखी", "देखी means “saw”. “Showed” is दिखाई."], ["दिखवाई", "दिखवाई means “had someone show”."]],
  "tr:5": [["by shortening the vowel of the first syllable", "It is lengthened: मरना, मारना."], ["by doubling the consonant", "Nothing is doubled. The first vowel is lengthened: मरना, मारना."], ["it is irregular, with no pattern", "There is a pattern: the first vowel is lengthened."]],
  "tr:6": [["उड़ी", "उड़ी is a perfective, from उड़ना. The continuous uses the stem: उड़ा रहे हैं."], ["उड़ाना", "उड़ाना is the infinitive. The continuous uses the stem: उड़ा रहे हैं."]],
  "tr:7": [["लदा", "लदा is the perfective. Before गया the compound uses the stem: लद."], ["लादा", "लादा comes from लादना, “to load” something, and needs a doer."], ["लदते", "लदते is the imperfective. Before गया the compound uses the stem: लद."]],
  "tr:8": [["Explain this question to him.", "मुझे means “to me”."], ["Explain that question to me.", "यह means “this”."], ["Answer this question for me.", "समझाओ means “explain”."]],
  "tr:9": [["तोड़ देना", "तोड़ देना means “to break” it oneself."], ["बनवाना", "बनवाना means “to have something made”."], ["टूट जाना", "टूट जाना means “to get broken” by itself."]],

  "cs:0": [["करवाया", "करवाया is the perfective. The continuous uses the stem: करवा रहे हैं."], ["करते", "करते is the imperfective participle. The continuous uses the stem: करवा रहे हैं."], ["करने", "करने is the oblique infinitive. The continuous uses the stem: करवा रहे हैं."]],
  "cs:1": [["लिखवाईं", "लिखवाईं is plural. With ने the verb agrees with चिट्ठी, singular: लिखवाई."], ["लिखवाती", "लिखवाती is the imperfective participle and needs an auxiliary. “Had written” is लिखवाई."]],
  "cs:2": [["में", `में means “in”. ${CAUS}`], ["पर", `पर means “on”. ${CAUS}`], ["के लिए", `के लिए means “for”. ${CAUS}`]],
  "cs:3": [["बनवाया", "बनवाया is the perfective. The infinitive is बनवाना."], ["बनाया", "बनाया is the perfective of बनाना, “made”."]],
  "cs:4": [["I had my room painted.", "सफ़ाई means “cleaning”."], ["I had his room cleaned.", "अपने means “my own”."], ["I'll have my room cleaned.", "करवाई is past: “had cleaned”."]],
  "cs:5": [["धुले", "धुले comes from धुलना, “got washed”, and takes no ने. “Had washed” is धुलवाए."], ["धुलवाती", "धुलवाती is the imperfective participle and needs an auxiliary. “Had washed” is धुलवाए."]],
  "cs:6": [["कटवाओ", "कटवाओ is a command. Before दो the compound uses the stem: कटवा."], ["कटवाना", "कटवाना is the infinitive. Before दो the compound uses the stem: कटवा."]],
  "cs:7": [["में", `में means “in”. ${CAUS}`], ["पर", `पर means “on”. ${CAUS}`], ["तक", `तक means “until”. ${CAUS}`]],
  "cs:8": [["Raj sold his old house and bought a new one.", "बनवाया means “had built”."], ["Raj had his old house sold and built a new one.", "बेच दिया means he sold it himself."], ["Raj sold my old house and had a new one built.", "अपना means “his own”."]],

  "mn:0": [["The people sitting on the bridge were looking at the river.", "खड़े means “standing”."], ["The people standing on the bridge were looking at the train.", "नदी means “river”."], ["The people standing on the bridge are looking at the river.", "थे is past: “were looking”."]],
  "mn:1": [["I've only been here a month.", "हफ़्ता means “week”."], ["I've been here for years.", "एक ही हफ़्ता means “only a week”."], ["He's only been here a week.", "मुझे means “I”."]],
  "mn:2": [["He left home without eating.", "बताए means “telling”."], ["He came home without telling anyone.", "चला गया means “left”."], ["He will leave home without telling anyone.", "चला गया is past: “left”."]],
  "mn:3": [["He did all his work himself.", "करवाया means “got done by others”."], ["He got others to do some of his work.", "सारा means “all”."], ["Others got him to do all their work.", "उसने is the one who had it done, by दूसरों से."]],
  "mn:4": [["The child laughed himself to sleep.", "रोते means “crying”."], ["The child cried and then woke up.", "सो गया means “fell asleep”."], ["The child kept crying and wouldn't sleep.", "सो गया means he did fall asleep."]],
  "mn:5": [["The door was broken.", "खुला means “open”."], ["The window was open.", "दरवाज़ा means “door”."], ["The door is open.", "था is past: “was”."]],
  "mn:6": [["Mother had fruit fetched from the market.", "सब्ज़ी means “vegetables”."], ["Mother had vegetables fetched from the garden.", "बाज़ार means “market”."], ["Mother fetched vegetables from the market herself.", "मँगवाई means she had them fetched."]],

  "us:0": [["It makes the phrase plural", "हुई agrees with गाड़ी. It stresses the completed state."], ["It puts the phrase in the past", "हुई stresses the completed state, whatever the tense."], ["It shows respect", "हुई stresses the completed state."]],
  "us:1": [["-ों, like an oblique plural", "Used as an adverb, the participle ends in -े and never changes."], ["-ो, like a vocative", "Used as an adverb, the participle ends in -े and never changes."], ["-ना, like an infinitive", "Used as an adverb, the participle ends in -े and never changes."]],
  "us:2": [["until", "आते ही means “as soon as one comes”."], ["because", "आते ही means “as soon as one comes”."], ["even though", "आते ही means “as soon as one comes”."]],
  "us:3": [["the future tense", "Hindi uses the perfective participle, with the time as subject: उसे गए हुए एक साल हो गया."], ["the conjunctive participle (जाकर)", "Hindi uses the perfective participle: उसे गए हुए एक साल हो गया."], ["the subjunctive", "Hindi uses the perfective participle: उसे गए हुए एक साल हो गया."]],
  "us:4": [["-वा- after -ना", "-वा- comes before -ना: बनवाना."], ["-ता- before -ना", "Causatives contain -वा-: बनवाना, लिखवाना."], ["-या- before -ना", "Causatives contain -वा-: बनवाना, लिखवाना."]],
  "us:5": [["both of us together", "भाई से marks the brother as the one made to write."], ["someone else, not named", "भाई से names him: the brother wrote it."], ["my brother's friend", "भाई से marks the brother himself as the one who wrote."]],
  "us:6": [["He got up as soon as I lifted him", "नहीं उठा means “didn't get up”."], ["I lifted him, so he got up", "नहीं उठा means “didn't get up”, and भी means “even though”."], ["He tried to lift me, but I didn't get up", "मेरे उठाए means “my trying to get him up”."]]
};

const fake = {"गिरों": "girõ"};
const later = {"उड़ी": "uṛī", "उठाकर": "uṭhākar", "उठाते": "uṭhāte", "उड़ाते": "uṛāte", "कटवाओ": "kaṭvāo", "खड़ीं": "khaṛī̃", "खिलवाया": "khilvāyā", "खिलाए": "khilāe", "गिराए": "girāe", "गिराना": "girānā", "टूटता": "ṭūṭtā", "दिखवाई": "dikhvāī", "दिखाईं": "dikhāī̃", "धुलवाती": "dhulvātī", "धुले": "dhule", "पहुँचवाना": "pahũcvānā", "पूछकर": "pūchkar", "पूछते": "pūchte", "बचवाया": "bacvāyā", "बचाए": "bacāe", "बचीं": "bacī̃", "बचे": "bace", "बनता": "bantā", "बैठती": "baiṭhtī", "बैठीं": "baiṭhī̃", "रहकर": "rahkar", "लदते": "ladte", "लदा": "ladā", "लादा": "lādā", "लिखकर": "likhkar", "लिखवाईं": "likhvāī̃", "लिखवाती": "likhvātī", "सुलाकर": "sulākar", "सुलाया": "sulāyā", "सोचकर": "sockar"};

module.exports = {more, fake, later, few: []};
