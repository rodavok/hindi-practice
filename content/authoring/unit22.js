"use strict";
// Appendix D (unit 22, book pp. 261–262, Appendix 5): the body and health. Open from the start, so every sentence keeps
// to the grammar of Units 1–5 (possession with का, को with मुझे/उसे, the polite imperative, comparison with से) plus the
// appendix words. Every sentence is composed for the app.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

const forms = {
  // Appendix 5 (book spellings)
  "ख़ून":"khūn","रक्त":"rakt","गरदन":"gardan","गाल":"gāl","घुटना":"ghuṭnā","घुटने":"ghuṭne","घुटनों":"ghuṭnõ","चमड़ी":"camṛī","छाती":"chātī",
  "सीना":"sīnā","जीभ":"jībh","जोड़":"joṛ","टाँग":"ṭā̃g","त्वचा":"tvacā","दाँत":"dā̃t","नाखून":"nākhūn","पसीना":"pasīnā","पाँव":"pā̃v",
  "पैर":"pair","पीठ":"pīṭh","फेफड़ा":"phephṛā","बाँह":"bā̃h","माथा":"māthā","माथे":"māthe","शरीर":"śarīr","हड्डी":"haḍḍī",
  "इलाज":"ilāj","उलटी":"ulṭī","क़ै":"qai","कब्ज़":"kabz","कमज़ोर":"kamzor","कमज़ोरी":"kamzorī","खाँसी":"khā̃sī","चेचक":"cecak",
  "तंदुरुस्त":"tandurust","तंदुरुस्ती":"tandurustī","सेहत":"sehat","स्वास्थ्य":"svāsthy","दर्द":"dard","दस्त":"dast",
  "मरीज़":"marīz","रोगी":"rogī","मलेरिया":"maleriyā","सुई":"suī","हैज़ा":"haizā",
  // body and health words from the units, taught again here
  "सिर":"sir","आँख":"ā̃kh","आँखें":"ā̃khẽ","आँखों":"ā̃khõ","कान":"kān","कानों":"kānõ","नाक":"nāk","मुँह":"mũh","गला":"galā","हाथ":"hāth",
  "उँगली":"ũglī","पेट":"peṭ","दिल":"dil","चेहरा":"cehrā","दवा":"davā","डाक्टर":"ḍākṭar","अस्पताल":"aspatāl","बार":"bār",
  "सत्तर":"sattar","पैंसठ":"paĩsaṭh","दिन":"din","शाम":"śām","छुट्टी":"chuṭṭī"
};
// Deliberately invalid forms (Hard level pads sentence building with these): none is a real word.
const fake = {
  "सिरें":"sirẽ","पीठा":"pīṭhā","दर्दें":"dardẽ","घुटनी":"ghuṭnī","बुख़ारी":"bukhārī","खाँसा":"khā̃sā","मेरीं":"merī̃","कमज़ोरा":"kamzorā",
  "दवाएँं":"davāẽ̃","मुझा":"mujhā","गरदना":"gardanā"
};

const PAIN = "“X hurts” is X में दर्द है, “there is pain in X”: मेरे सिर में दर्द है.";
const OBL = "Before में, a masculine noun in -ा changes -ा to -े, and so does मेरा — मेरे घुटने में.";
const ILL = "An illness is something the person “has”, with को — मुझे बुख़ार है, उसे खाँसी है.";
const GEN = (w, g) => `${w} is ${g}.`;

const parts = [
  mc("pt:0", "Which word means “knee”?", "घुटना", [
    ["गरदन", "गरदन is the neck."], ["गाल", "गाल is the cheek."], ["टाँग", "टाँग is the leg."], ["बाँह", "बाँह is the arm."], ["माथा", "माथा is the forehead."]],
    "घुटना is the knee, masculine."),
  mc("pt:1", "What is पीठ?", "the back", [
    ["the chest", "The chest is छाती or सीना."], ["the neck", "The neck is गरदन."], ["the stomach", "The stomach is पेट."], ["the forehead", "The forehead is माथा."], ["the leg", "The leg is टाँग."]],
    "पीठ is the back, feminine."),
  mc("pt:2", "Which two words both mean “chest”?", "छाती and सीना", [
    ["छाती and पीठ", "पीठ is the back."], ["सीना and पसीना", "पसीना is sweat."], ["गला and गाल", "गला is the throat and गाल the cheek."],
    ["माथा and सीना", "माथा is the forehead."], ["छाती and जीभ", "जीभ is the tongue."]], "छाती, feminine, and सीना, masculine, both mean the chest."),
  mc("pt:3", "Which two words both mean “foot”?", "पाँव and पैर", [
    ["पाँव and बाँह", "बाँह is the arm."], ["पैर and टाँग", "टाँग is the leg."], ["टाँग and घुटना", "These are the leg and the knee."],
    ["हाथ and पैर", "हाथ is the hand."], ["उँगली and पाँव", "उँगली is a finger."]], "पाँव and पैर both mean the foot, and both are masculine."),
  mc("pt:4", "How do you say “toe”?", "पाँव की उँगली", [
    ["हाथ की उँगली", "That is a finger, “a finger of the hand”."], ["पाँव का उँगली", "उँगली is feminine, so की."], ["पाँव के उँगली", "उँगली is feminine, so की."],
    ["उँगली का पाँव", "This is “the foot of the finger”."], ["पाँव की हड्डी", "हड्डी is a bone."]], "A toe is पाँव की उँगली, “a finger of the foot”. उँगली is feminine, so की."),
  mc("pt:5", "Which body word is feminine?", "गरदन", [
    ["माथा", GEN("माथा", "masculine")], ["गाल", GEN("गाल", "masculine")], ["घुटना", GEN("घुटना", "masculine")], ["दाँत", GEN("दाँत", "masculine")], ["शरीर", GEN("शरीर", "masculine")]],
    "गरदन, the neck, is feminine, though it does not end in -ी."),
  mc("pt:6", "Which body word is masculine?", "दाँत", [
    ["पीठ", GEN("पीठ", "feminine")], ["जीभ", GEN("जीभ", "feminine")], ["बाँह", GEN("बाँह", "feminine")], ["टाँग", GEN("टाँग", "feminine")], ["हड्डी", GEN("हड्डी", "feminine")]],
    "दाँत, the tooth, is masculine. Many body words without -ा are feminine (पीठ, जीभ, बाँह, टाँग), so their gender has to be learnt."),
  mc("pt:7", "Which two words both mean “skin”?", "चमड़ी and त्वचा", [
    ["चमड़ी and चेचक", "चेचक is smallpox."], ["त्वचा and छाती", "छाती is the chest."], ["चमड़ी and चेहरा", "चेहरा is the face."],
    ["त्वचा and जीभ", "जीभ is the tongue."], ["चमड़ी and हड्डी", "हड्डी is a bone."]], "चमड़ी and त्वचा both mean the skin, and both are feminine."),
  mc("pt:8", "What is ख़ून, also called रक्त?", "blood", [
    ["sweat", "Sweat is पसीना."], ["bone", "A bone is हड्डी."], ["skin", "Skin is चमड़ी or त्वचा."], ["the lungs", "A lung is फेफड़ा."], ["a joint", "A joint is जोड़."]],
    "ख़ून and रक्त both mean blood, and both are masculine."),
  mc("pt:9", "Which word means “lung”?", "फेफड़ा", [
    ["दिल", "दिल is the heart."], ["पेट", "पेट is the stomach."], ["शरीर", "शरीर is the body."], ["सीना", "सीना is the chest."], ["जोड़", "जोड़ is a joint."]], "फेफड़ा is a lung, masculine.")
];

const pain = [
  gap("pn:0", "मेरी ___ में दर्द है ।", "My[0] back[1] hurts[2+3+4].", "पीठ", [
    ["सिर", "सिर is masculine, so मेरे सिर में."], ["पेट", "पेट is masculine, so मेरे पेट में."], ["घुटने", "घुटना is masculine, so मेरे घुटने में."],
    ["दाँत", "दाँत is masculine, so मेरे दाँत में."], ["माथे", "माथा is masculine, so मेरे माथे में."]], `${PAIN} पीठ is feminine, so मेरी.`),
  gap("pn:1", "मेरे ___ में दर्द है ।", "My[0] knee[1] hurts[2+3+4].", "घुटने", [
    ["घुटना", OBL], ["घुटनी", "There is no such word. The knee is घुटना."], ["टाँग", "टाँग is the leg, and feminine, so मेरी टाँग."],
    ["पीठ", "पीठ is the back, and feminine, so मेरी पीठ."], ["बाँह", "बाँह is the arm, and feminine, so मेरी बाँह."]], `${PAIN} ${OBL}`),
  gap("pn:2", "उसके ___ में दर्द है ।", "His[0] head[1] hurts[2+3+4].", "सिर", [
    ["गरदन", "गरदन is feminine, so उसकी गरदन."], ["पीठ", "पीठ is feminine, so उसकी पीठ."], ["जीभ", "जीभ is feminine, so उसकी जीभ."],
    ["माथा", "माथा is the forehead, and before में it changes -ा to -े, उसके माथे में."], ["घुटना", "घुटना is the knee, and before में it changes -ा to -े, उसके घुटने में."]], `${PAIN} सिर is masculine, so उसके before में.`),
  gap("pn:3", "मेरे पेट में ___ है ।", "My[0] stomach[1] hurts[2+3+4].", "दर्द", [
    ["बुख़ार", "बुख़ार is a fever, and a fever is not “in” the stomach. A fever is मुझे बुख़ार है."], ["खाँसी", "खाँसी is a cough."], ["पसीना", "पसीना is sweat."],
    ["ज़ुकाम", "ज़ुकाम is a cold."], ["कमज़ोरी", "कमज़ोरी is weakness."]], PAIN),
  gap("pn:4", "___ पीठ में दर्द है ।", "My[0] back[1] hurts[2+3+4].", "मेरी", [
    ["मेरा", "पीठ is feminine, so मेरी."], ["मेरे", "पीठ is feminine, so मेरी."], ["उसकी", "उसकी is “his” or “her”."],
    ["मैं", "मैं is “I”. The back is “my” back, मेरी पीठ."], ["आपकी", "आपकी is “your”."]], `${PAIN} पीठ is feminine, so मेरी.`),
  gap("pn:5", "मेरे ___ में दर्द है ।", "My[0] tooth[1] hurts[2+3+4].", "दाँत", [
    ["जीभ", "जीभ is the tongue, and feminine, so मेरी जीभ."], ["गरदन", "गरदन is the neck, and feminine, so मेरी गरदन."], ["नाक", "नाक is the nose, and feminine, so मेरी नाक."],
    ["गाल", "गाल is the cheek."], ["कान", "कान is the ear."]], `${PAIN} दाँत is masculine.`),
  meaning("pn:6", "मेरे दोनों कानों में दर्द है ।", "Both my ears hurt.", [
    ["Both my eyes hurt.", "Eyes are आँखें."], ["My nose hurts.", "The nose is नाक."], ["Both my hands hurt.", "Hands are हाथ."],
    ["Both my knees hurt.", "Knees are घुटने."], ["My ear hurts.", "दोनों कानों is “both ears”."]], "कानों is the plural of कान before में. दोनों is “both”."),
  meaning("pn:7", "उसकी आँखों में दर्द है ।", "Her eyes hurt.", [
    ["Her ears hurt.", "Ears are कान."], ["My eyes hurt.", "उसकी is “her” or “his”."], ["Her eyes are red.", "दर्द is pain."],
    ["Her teeth hurt.", "Teeth are दाँत."], ["Her face hurts.", "The face is चेहरा."]], "आँखों is the plural of आँख before में. उसकी agrees with आँखों, feminine."),
  mc("pn:8", "How do you say “My stomach hurts”?", "मेरे पेट में दर्द है ।", [
    ["मेरा पेट में दर्द है ।", OBL], ["मेरी पेट में दर्द है ।", "पेट is masculine, so मेरे."], ["मेरे पेट में दर्द हैं ।", "There is one pain, so है."],
    ["मेरे पेट से दर्द है ।", "से is “from”. Pain is “in” the stomach, में."], ["मेरे पेट में दर्द हूँ ।", "हूँ goes with मैं. The pain is the subject, so है."]], PAIN)
];

const ill = [
  gap("il:0", "मुझे ___ है ।", "I have[0+2] a cough[1].", "खाँसी", [
    ["बुख़ार", "बुख़ार is a fever."], ["ज़ुकाम", "ज़ुकाम is a cold."], ["कब्ज़", "कब्ज़ is constipation."], ["मलेरिया", "मलेरिया is malaria."], ["हैज़ा", "हैज़ा is cholera."]], ILL),
  gap("il:1", "___ बुख़ार है ।", "I have[0+2] a fever[1].", "मुझे", [
    ["मैं", ILL], ["मेरा", "मेरा is “my”. A fever is something “to me”, मुझे."], ["मेरी", "मेरी is “my”, feminine. A fever is मुझे बुख़ार है."],
    ["उसे", "उसे is “to him” or “to her”."], ["हमें", "हमें is “to us”."]], ILL),
  meaning("il:2", "उसे मलेरिया है ।", "He has malaria.", [
    ["He has cholera.", "Cholera is हैज़ा."], ["He has smallpox.", "Smallpox is चेचक."], ["He has a fever.", "A fever is बुख़ार."],
    ["I have malaria.", "उसे is “to him” or “to her”. “I” would be मुझे."], ["He had malaria.", "है is present, “has”."]], ILL),
  gap("il:3", "राज का गला ___ है ।", "Raj[0+1] has[4] a sore[3] throat[2].", "ख़राब", [
    ["कमज़ोर", "कमज़ोर is “weak”."], ["तंदुरुस्त", "तंदुरुस्त is “healthy”."], ["बड़ा", "बड़ा is “big”."], ["ठंडा", "ठंडा is “cold”."], ["लाल", "लाल is “red”."]],
    "A sore throat is गला ख़राब है, “the throat is bad”."),
  mc("il:4", "Which word means “healthy, fit”?", "तंदुरुस्त", [
    ["कमज़ोर", "कमज़ोर is “weak”."], ["बीमार", "बीमार is “ill”."], ["मरीज़", "मरीज़ is a patient."], ["तंदुरुस्ती", "तंदुरुस्ती is the noun, “health”."], ["ख़राब", "ख़राब is “bad”."]],
    "तंदुरुस्त is “healthy”, and तंदुरुस्ती “health”."),
  mc("il:5", "Which three words all mean “health”?", "तंदुरुस्ती, सेहत, स्वास्थ्य", [
    ["तंदुरुस्त, सेहत, स्वास्थ्य", "तंदुरुस्त is the adjective, “healthy”."], ["तंदुरुस्ती, सेहत, शरीर", "शरीर is the body."], ["कमज़ोरी, सेहत, स्वास्थ्य", "कमज़ोरी is weakness."],
    ["तंदुरुस्ती, इलाज, स्वास्थ्य", "इलाज is treatment."], ["तंदुरुस्ती, सेहत, सुई", "सुई is an injection."]], "तंदुरुस्ती and सेहत, feminine, and स्वास्थ्य, masculine, all mean health."),
  gap("il:6", "मेरी माँ बहुत ___ हैं ।", "My[0] mother[1] is[4] very[2] weak[3].", "कमज़ोर", [
    ["कमज़ोरी", "कमज़ोरी is the noun, “weakness”."], ["तंदुरुस्ती", "तंदुरुस्ती is the noun, “health”."], ["तंदुरुस्त", "तंदुरुस्त is “healthy”, the opposite."],
    ["बीमार", "बीमार is “ill”."], ["मरीज़", "मरीज़ is a patient, a noun."]], "कमज़ोर is “weak” and कमज़ोरी “weakness”. A mother is spoken of with respect, so हैं."),
  mc("il:7", "What is a मरीज़ or रोगी?", "a patient", [
    ["a doctor", "A doctor is डाक्टर."], ["a treatment", "Treatment is इलाज."], ["an injection", "An injection is सुई."], ["a hospital", "A hospital is अस्पताल."], ["a medicine", "Medicine is दवा."]],
    "मरीज़ and रोगी both mean a patient, a man or a woman."),
  mc("il:8", "What is सुई?", "an injection, a needle", [
    ["a medicine", "Medicine is दवा."], ["a treatment", "Treatment is इलाज."], ["pain", "Pain is दर्द."], ["a cough", "A cough is खाँसी."], ["a bone", "A bone is हड्डी."]],
    "सुई is a needle, and so an injection. It is feminine."),
  meaning("il:9", "डाक्टर साहब, मुझे बुख़ार और खाँसी है ।", "Doctor, I have a fever and a cough.", [
    ["Doctor, I have a fever and a cold.", "A cold is ज़ुकाम."], ["Doctor, he has a fever and a cough.", "मुझे is “to me”."], ["Doctor, I have a headache and a cough.", "बुख़ार is a fever."],
    ["Doctor, I had a fever and a cough.", "है is present."], ["Doctor, I have a fever but no cough.", "और is “and”."]], ILL),
  mc("il:10", "Which is a word for “vomiting”?", "उलटी", [
    ["दस्त", "दस्त is diarrhoea."], ["कब्ज़", "कब्ज़ is constipation."], ["खाँसी", "खाँसी is a cough."], ["पसीना", "पसीना is sweat."], ["हैज़ा", "हैज़ा is cholera."]],
    "उलटी and क़ै both mean vomiting, and both are feminine.")
];

const doctor = [
  gap("dr:0", "यह दवा दिन में तीन बार ___ ।", "{Please take}[6] this[0] medicine[1] three[4] times[5] a[3] day[2].", "लीजिए", [
    ["कीजिए", "कीजिए is “do”."], ["जाइए", "जाइए is “go”."], ["आइए", "आइए is “come”."], ["दीजिए", "दीजिए is “give”."], ["बैठिए", "बैठिए is “sit”."]],
    "दिन में तीन बार is “three times a day”. Medicine can be “taken”, दवा लीजिए, or “eaten” or “drunk”, दवा खाइए or पीजिए."),
  gap("dr:1", "आज घर पर ___ कीजिए ।", "Rest[3+4] at[2] home[1] today[0].", "आराम", [
    ["दवा", "दवा is medicine."], ["पानी", "पानी is water, which is “drunk”, पानी पीजिए."], ["दर्द", "दर्द is pain."],
    ["खाँसी", "खाँसी is a cough."], ["काम", "काम कीजिए is “work”."]], "आराम कीजिए is “rest”."),
  gap("dr:2", "बहुत ___ पीजिए ।", "Drink[2] a lot of[0] water[1].", "पानी", [
    ["खाना", "खाना is food, which is “eaten”, खाइए."], ["दवा", "दवा is medicine."], ["चाय", "चाय is tea."], ["दूध", "दूध is milk."], ["आराम", "आराम कीजिए is “rest”."]],
    "पीजिए is “please drink”."),
  gap("dr:3", "आप आज ___ जाइए ।", "{Please go}[0+3] to the hospital[2] today[1].", "अस्पताल", [
    ["दवा", "दवा is medicine."], ["इलाज", "इलाज is treatment."], ["मरीज़", "मरीज़ is a patient."], ["दर्द", "दर्द is pain."], ["सुई", "सुई is an injection."]],
    "With a place, जाना needs no word for “to”: अस्पताल जाइए."),
  meaning("dr:4", "ठंडा पानी मत पीजिए ।", "Don't drink cold water.", [
    ["Drink cold water.", "मत makes it “don't”."], ["Don't drink hot water.", "ठंडा is “cold”."], ["Don't drink cold milk.", "पानी is water."],
    ["Don't eat cold food.", "पानी पीजिए is “drink water”."], ["Don't give cold water.", "पीजिए is “drink”."]], "मत before the imperative makes it “don't”."),
  mc("dr:5", "What does इलाज mean?", "treatment, cure", [
    ["patient", "A patient is मरीज़."], ["medicine", "Medicine is दवा."], ["health", "Health is सेहत."], ["injection", "An injection is सुई."], ["illness", "बीमार is “ill”."]],
    "इलाज is treatment or a cure, masculine."),
  mc("dr:6", "Which is a word for “sweat”?", "पसीना", [
    ["सीना", "सीना is the chest."], ["ख़ून", "ख़ून is blood."], ["पानी", "पानी is water."], ["दस्त", "दस्त is diarrhoea."], ["जोड़", "जोड़ is a joint."]],
    "पसीना is sweat, masculine.")
];

const build = [
  tiles("tl:0", "My[0] head[1] hurts[2+3+4].", ["मेरे","सिर","में","दर्द","है"], [["मेरा", OBL], ["मेरी", "सिर is masculine, so मेरे."]], {why: PAIN}),
  tiles("tl:1", "I have[0+2] a fever[1].", ["मुझे","बुख़ार","है"], [["मैं", ILL], ["था", "था is “had”."]], {why: ILL}),
  tiles("tl:2", "My[0] back[1] hurts[2+3+4].", ["मेरी","पीठ","में","दर्द","है"], [["मेरे", "पीठ is feminine, so मेरी."], ["से", "Pain is “in” the back, में."]], {why: `${PAIN} पीठ is feminine.`}),
  tiles("tl:3", "{Please take}[2] this[0] medicine[1].", ["यह","दवा","लीजिए"], [["कीजिए", "कीजिए is “do”."], ["मत", "मत would make it “don't take”."]], {why: "दवा लीजिए is “take the medicine”. दवा खाइए or पीजिए is also said."}),
  tiles("tl:4", "Sita[0] is[3] very[1] weak[2].", ["सीता","बहुत","कमज़ोर","है"], [["कमज़ोरी", "कमज़ोरी is the noun, “weakness”."], ["हूँ", "हूँ goes with मैं."]], {why: "कमज़ोर is “weak”."}),
  tiles("tl:5", "Rest[3+4] at[2] home[1] today[0].", ["आज","घर","पर","आराम","कीजिए"], [["दर्द", "दर्द is pain."], ["जाइए", "जाइए is “go”."]],
    {alt: [["घर","पर","आज","आराम","कीजिए"]], why: "आराम कीजिए is “rest”."})
];

const mean = [
  meaning("mn:0", "मेरे बेटे को खाँसी और ज़ुकाम है ।", "My son has a cough and a cold.", [
    ["My son has a fever and a cold.", "A fever is बुख़ार."], ["My daughter has a cough and a cold.", "बेटे is “son”."], ["My son has a cough but no cold.", "और is “and”."],
    ["I have a cough and a cold.", "मेरे बेटे को is “to my son”."], ["My son had a cough and a cold.", "है is present."]], `${ILL} बेटा becomes बेटे before को.`),
  meaning("mn:1", "डाक्टर साहब, मेरी गरदन में दर्द है ।", "Doctor, my neck hurts.", [
    ["Doctor, my back hurts.", "The back is पीठ."], ["Doctor, my throat hurts.", "The throat is गला."], ["Doctor, my head hurts.", "The head is सिर."],
    ["Doctor, my cheek hurts.", "The cheek is गाल."], ["Doctor, my knee hurts.", "The knee is घुटना."]], `${PAIN} गरदन is feminine, so मेरी.`),
  meaning("mn:2", "आपका चेहरा बहुत लाल है, क्या आप बीमार हैं ?", "Your face is very red. Are you ill?", [
    ["Your face is very red. Are you tired?", "बीमार is “ill”."], ["Your face is very pale. Are you ill?", "लाल is “red”."], ["Your eyes are very red. Are you ill?", "चेहरा is the face."],
    ["Your face is very red. You are ill.", "क्या makes a question."], ["My face is very red. Am I ill?", "आपका is “your”."]], "क्या at the start of a sentence makes a yes-no question."),
  meaning("mn:3", "उसके दाँत बहुत साफ़ हैं ।", "His teeth are very clean.", [
    ["His tooth is very clean.", "हैं is plural, so “teeth”."], ["His teeth are very dirty.", "साफ़ is “clean”."], ["His nails are very clean.", "Nails are नाखून."],
    ["His hands are very clean.", "Hands are हाथ."], ["My teeth are very clean.", "उसके is “his” or “her”."]], "दाँत is the same in the plural. उसके and हैं show there are many.")
];

const unit = {
  id: "unit22", n: 22, appendix: "D", base: 5,
  title: "Body and health", titleHi: "मेरे सिर में दर्द है",
  scope: "Appendix 5: parts of the body (with gender), X में दर्द है for pain with the oblique (मेरे घुटने में), illnesses with को (मुझे बुख़ार है, उसे खाँसी है), गला ख़राब है, health words (तंदुरुस्त, कमज़ोर, सेहत), patients and treatment, the doctor's advice with -इए imperatives and मत",
  pages: "book 261–262 (Appendix 5)",
  skills: {parts: "Parts of the body", pain: "Saying what hurts", ill: "Illness and health", doctor: "At the doctor's", meaning: "Reading sentences"},
  vocab: [
    ["ख़ून","blood","n","m"],["रक्त","blood","n","m"],["गरदन","neck","n","f"],["गाल","cheek","n","m"],["घुटना","knee","n","m"],["चमड़ी","skin","n","f"],
    ["छाती","chest","n","f"],["सीना","chest","n","m"],["जीभ","tongue","n","f"],["जोड़","joint","n","m"],["टाँग","leg","n","f"],["त्वचा","skin","n","f"],
    ["दाँत","tooth","n","m"],["नाखून","nail","n","m"],["पसीना","sweat","n","m"],["पाँव","foot","n","m"],["पैर","foot","n","m"],["पीठ","back","n","f"],
    ["फेफड़ा","lung","n","m"],["बाँह","arm","n","f"],["माथा","forehead","n","m"],["शरीर","body","n","m"],["हड्डी","bone","n","f"],
    ["इलाज","treatment, cure","n","m"],["उलटी","vomiting","n","f"],["क़ै","vomiting, nausea","n","f"],["कब्ज़","constipation","n","f"],["कमज़ोर","weak","a"],
    ["कमज़ोरी","weakness","n","f"],["खाँसी","cough","n","f"],["चेचक","smallpox","n","f"],["तंदुरुस्त","healthy, fit","a"],["तंदुरुस्ती","health","n","f"],
    ["सेहत","health","n","f"],["स्वास्थ्य","health","n","m"],["दर्द","pain","n","m"],["दस्त","diarrhoea","n","m"],["मरीज़","patient","n","m"],["रोगी","patient","n","m"],
    ["मलेरिया","malaria","n","m"],["सुई","injection, needle","n","f"],["हैज़ा","cholera","n","m"],
    ["सिर","head","n","m"],["आँख","eye","n","f"],["कान","ear","n","m"],["नाक","nose","n","f"],["मुँह","mouth","n","m"],["गला","throat","n","m"],["हाथ","hand","n","m"],
    ["उँगली","finger","n","f"],["पेट","stomach","n","m"],["दिल","heart","n","m"],["चेहरा","face","n","m"],["दवा","medicine","n","f"],["अस्पताल","hospital","n","m"]
  ].map(([hi, en, c, g]) => Object.assign({hi, en, c}, g ? {g} : {})),
  gloss: {},
  lessons: [
    {id: "parts", title: "सिर, पीठ, घुटना", desc: "Parts of the body", skill: "parts", items: parts},
    {id: "pain", title: "मेरे सिर में दर्द है", desc: "Saying what hurts", skill: "pain", items: pain},
    {id: "ill", title: "मुझे बुख़ार है", desc: "Illness and health", skill: "ill", items: ill},
    {id: "doctor", title: "दवा लीजिए", desc: "At the doctor's", skill: "doctor", items: doctor},
    {id: "build", title: "Build sentences", desc: "Tap the words in order", skill: "build", items: build},
    {id: "meaning", title: "What does it mean?", desc: "Read a sentence, pick the translation", skill: "meaning", items: mean}
  ],
  test: {vocab: 5, parts: 3, pain: 4, ill: 4, doctor: 2, build: 2, meaning: 2},
  _grammar: [
    {id: "ax-body", title: "Parts of the body (Appendix 5) and their genders: many without -ा are feminine (पीठ, जीभ, बाँह, टाँग, गरदन, नाक); pairs छाती/सीना, पाँव/पैर, चमड़ी/त्वचा, ख़ून/रक्त; पाँव की उँगली “toe”"},
    {id: "ax-pain", title: "Pain with में — मेरे सिर में दर्द है, the possessive and an -ा noun oblique before में (मेरे घुटने में); plural oblique कानों, आँखों"},
    {id: "ax-illness", title: "Illness with को — मुझे बुख़ार है, उसे खाँसी है; गला ख़राब है “sore throat”; health words (तंदुरुस्त, कमज़ोर, तंदुरुस्ती, सेहत, स्वास्थ्य); advice with -इए imperatives (दवा लीजिए or खाइए, आराम कीजिए) and मत"}
  ]
};

writeUnit(22, unit, {forms, fake});
