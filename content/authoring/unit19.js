"use strict";
// Appendix A (unit 19, book pp. 257–258, Appendixes 1–2): numbers and money. Open from the start, so every sentence keeps
// to the grammar of Units 1–5 (होना, adjectives, postpositions, का, को, commands) plus what this appendix teaches.
// Every sentence is composed for the app; only the number words and facts come from the book.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");
const {NUM, hiOf, numForms, enOf} = require("./numbers");

const forms = {
  ...numForms(),
  "हज़ार":"hazār","लाख":"lākh","करोड़":"karoṛ","प्रतिशत":"pratiśat","बटे":"baṭe","डेढ़":"ḍeṛh","ढाई":"ḍhāī","सवा":"savā","साढ़े":"sāṛhe","पौने":"paune",
  "आधा":"ādhā","दर्जन":"darjan","रुपया":"rupayā","रुपये":"rupaye","पैसा":"paisā","दाम":"dām","किलो":"kilo",
  // regular forms of words taught by Unit 5
  "कुरते":"kurte","थैले":"thaile","छात्र":"chātr","उम्र":"umr"
};
// Deliberately invalid number words (Hard level pads sentence building with these): none is a real word.
const later = {"लोगों":"logõ","रुपयों":"rupayõ"};
const fake = {
  "पचतीस":"pactīs","सातीस":"sātīs","दोचास":"docās","चारसठ":"cārsaṭh","नौसी":"nausī","दसहत्तर":"dashattar","एकतीस":"ektīs",
  "पाँचालीस":"pā̃cālīs","तीनबीस":"tīnbīs","ढाईसौ":"ḍhāīsau","साढ़ेदो":"sāṛhedo"
};

// ---- number recognition: a word for a figure, or a figure for a word
const isNum = m => typeof m === "number";
const fig = m => isNum(m) ? String(m) : m;
// which word is n? wrong choices are other numbers, each explained by its value
const pick = (id, n, wrong, why) => mc(id, `Which word is ${n}?`, hiOf(n), wrong.map(m => [hiOf(m), `${hiOf(m)} is ${m}.`]), why);
// which number is this word? (shown and read aloud)
const read = (id, n, wrong, why) => mc(id, "Which number is this?", String(n), wrong.map(m => [String(m), `${m} is ${hiOf(m)}.`]), why, {hi: hiOf(n), audio: true});

const UNIT_FIRST = "From 21 to 99 the unit comes first and the ten after it, as in “five-and-forty”.";
const ONE_LESS = "The numbers just before a ten, from 29 to 79, are said as “one less than” that ten: उनतीस, उनतालीस, उनचास, उनसठ, उनहत्तर, उन्यासी.";
const NINES = "Two break the pattern: 89 is नवासी and 99 is निन्यानवे.";
const TEEN = "The numbers from 11 to 20 are single words to learn one by one.";

const teens = [
  pick("tn:0", 15, [50, 25, 5, 16, 35], `पंद्रह is 15. ${TEEN}`),
  pick("tn:1", 13, [23, 33, 3, 12, 53], `तेरह is 13. ${TEEN}`),
  pick("tn:2", 17, [70, 27, 7, 16, 37], `सत्रह is 17, and सत्तर is 70. ${TEEN}`),
  read("tn:3", 18, [80, 28, 8, 38, 19], `अठारह is 18. ${TEEN}`),
  pick("tn:4", 19, [29, 9, 20, 90, 49], `उन्नीस is 19, “one less than twenty”. ${TEEN}`),
  read("tn:5", 12, [22, 52, 2, 62, 11], `बारह is 12. ${TEEN}`),
  read("tn:6", 14, [24, 40, 4, 44, 64], `चौदह is 14. ${TEEN}`)
];

const tens = [
  pick("tt:0", 45, [35, 55, 65, 50, 44], `पैंतालीस is 45: the five comes first, then the forty. ${UNIT_FIRST}`),
  pick("tt:1", 39, [29, 49, 40, 38, 41], `उनतालीस is 39, “one less than forty”. ${ONE_LESS}`),
  read("tt:2", 67, [77, 47, 87, 57, 66], `सरसठ is 67. ${UNIT_FIRST}`),
  pick("tt:3", 89, [79, 99, 80, 69, 90], `नवासी is 89. ${NINES}`),
  read("tt:4", 25, [35, 50, 55, 15, 24], `पच्चीस is 25. ${UNIT_FIRST}`),
  pick("tt:5", 72, [82, 62, 92, 52, 42], `बहत्तर is 72: the two comes first, then the seventy. ${UNIT_FIRST}`),
  read("tt:6", 33, [43, 53, 63, 73, 13], `तैंतीस is 33. ${UNIT_FIRST}`),
  pick("tt:7", 96, [86, 66, 46, 76, 56], `छियानवे is 96: the six comes first, then the ninety. ${UNIT_FIRST}`),
  pick("tt:8", 54, [64, 44, 34, 84, 24], `चौवन is 54. ${UNIT_FIRST}`),
  read("tt:9", 61, [51, 71, 81, 41, 31], `इकसठ is 61: the one comes first, then the sixty. ${UNIT_FIRST}`),
  pick("tt:10", 98, [88, 58, 28, 78, 68], `अट्ठानवे is 98. ${UNIT_FIRST}`),
  read("tt:11", 59, [69, 49, 60, 79, 58], `उनसठ is 59, “one less than sixty”. ${ONE_LESS}`),
  pick("tt:12", 99, [89, 79, 100, 90, 98], `निन्यानवे is 99. ${NINES}`),
  read("tt:13", 46, [36, 56, 66, 86, 26], `छियालीस is 46. ${UNIT_FIRST}`),
  pick("tt:14", 83, [93, 63, 53, 23, 73], `तिरासी is 83. ${UNIT_FIRST}`),
  read("tt:15", 79, [89, 69, 80, 59, 99], `उन्यासी is 79, “one less than eighty”. ${ONE_LESS}`)
];

// ---- hundreds, thousands, lakhs, crores, per cent, “over”, dozen
const NOAND = "Hindi numbers have no word for “and”: the hundreds come first, then the rest, as in दो सौ तीन.";
const LAKH = "Above a thousand, Hindi counts in lakhs and crores: एक लाख is 1,00,000 (100,000) and एक करोड़ is 1,00,00,000 (ten million). The commas follow these groups.";
const big = [
  mc("bg:0", "How do you say 203?", "दो सौ तीन", [
    ["दो सौ और तीन", "Hindi numbers have no और, “and”."], ["दो सौ तीस", "तीस is 30, so this is 230."], ["तीन सौ दो", "This is 302: the hundreds come first."],
    ["दो हज़ार तीन", "हज़ार is a thousand, so this is 2,003."], ["दो सौ तेरह", "तेरह is 13, so this is 213."]], NOAND),
  mc("bg:1", "Which is 1,00,000 (a hundred thousand)?", "एक लाख", [
    ["दस हज़ार", "दस हज़ार is 10,000."], ["एक करोड़", "एक करोड़ is 1,00,00,000, ten million."], ["दस लाख", "दस लाख is 10,00,000, a million."],
    ["एक हज़ार", "एक हज़ार is 1,000."], ["सौ हज़ार", "Hindi does not count in hundreds of thousands. A hundred thousand is एक लाख."]], LAKH),
  mc("bg:2", "Which is a million (10,00,000)?", "दस लाख", [
    ["एक लाख", "एक लाख is 1,00,000, a hundred thousand."], ["एक करोड़", "एक करोड़ is 1,00,00,000, ten million."], ["सौ लाख", "सौ लाख, a hundred lakh, is a crore, ten million."],
    ["दस हज़ार", "दस हज़ार is 10,000."], ["सौ हज़ार", "Hindi does not count in hundreds of thousands, and a hundred thousand is एक लाख anyway."]], LAKH),
  mc("bg:3", "Which number is this?", "1,00,00,000 (ten million)", [
    ["1,00,000 (a hundred thousand)", "1,00,000 is एक लाख."], ["10,00,000 (a million)", "10,00,000 is दस लाख."], ["1,000 (a thousand)", "1,000 is एक हज़ार."],
    ["10,00,00,000 (a hundred million)", "10,00,00,000 is दस करोड़."], ["10,000 (ten thousand)", "10,000 is दस हज़ार."]], LAKH, {hi: "एक करोड़", audio: true}),
  mc("bg:4", "How is 2,50,000 said?", "ढाई लाख", [
    ["पच्चीस हज़ार", "पच्चीस हज़ार is 25,000."], ["ढाई हज़ार", "ढाई हज़ार is 2,500."], ["दो लाख पाँच", "दो लाख पाँच is 2,00,005."],
    ["पच्चीस लाख", "पच्चीस लाख is 25,00,000."], ["साढ़े दो लाख", "For two and a half Hindi uses ढाई. साढ़े is used from three upwards."]], `2,50,000 is two and a half lakh, ढाई लाख. ${LAKH}`),
  mc("bg:5", "Which number is this?", "1,500", [
    ["1,250", "1,250 is सवा हज़ार."], ["2,500", "2,500 is ढाई हज़ार."], ["150", "150 is डेढ़ सौ."], ["15,000", "15,000 is पंद्रह हज़ार."], ["1,750", "1,750 is पौने दो हज़ार."]],
    "डेढ़ is one and a half, so डेढ़ हज़ार is one and a half thousand, 1,500.", {hi: "डेढ़ हज़ार", audio: true}),
  mc("bg:6", "Which number is this?", "125", [
    ["150", "150 is डेढ़ सौ."], ["175", "175 is पौने दो सौ."], ["105", "105 is एक सौ पाँच."], ["225", "225 is सवा दो सौ."], ["75", "75 is पचहत्तर."]],
    "सवा adds a quarter, so सवा सौ is a hundred and a quarter, 125.", {hi: "सवा सौ", audio: true}),
  gap("bg:7", "दिल्ली में एक ___ से ज़्यादा लोग हैं ।", "There are[7] more[5] than[4] {ten million}[2+3] people[6] in[1] Delhi[0].", "करोड़", [
    ["लाख", "एक लाख is only 1,00,000, a hundred thousand."], ["हज़ार", "एक हज़ार is only a thousand."], ["सौ", "एक सौ is a hundred."],
    ["दर्जन", "एक दर्जन is a dozen."], ["प्रतिशत", "प्रतिशत means “per cent”."]], `एक करोड़ is ten million. ${LAKH}`),
  mc("bg:8", "How do you say “ten per cent of the people”?", "दस प्रतिशत लोग", [
    ["दस लोग प्रतिशत", "प्रतिशत comes before the thing measured, like any word of quantity."], ["दस प्रतिशत लोगों", "लोगों is the oblique form, used before a postposition."],
    ["सौ प्रतिशत लोग", "सौ प्रतिशत is a hundred per cent."], ["दस हज़ार लोग", "दस हज़ार लोग is ten thousand people."], ["दस बटे लोग", "बटे means “over”, as in fractions and addresses."]],
    "प्रतिशत “per cent” comes before the thing measured, like any word of quantity: दस प्रतिशत लोग."),
  mc("bg:9", "In an address, how is 12/5 read?", "बारह बटे पाँच", [
    ["पाँच बटे बारह", "This is 5/12. The first number is read first."], ["बारह सौ पाँच", "बारह सौ पाँच is 1,205."], ["बावन", "बावन is 52."],
    ["बारह प्रतिशत पाँच", "प्रतिशत means “per cent”."], ["बारह और पाँच", "बारह और पाँच is “twelve and five”."]],
    "बटे means “over”. It reads fractions and addresses such as 12/5, house 12 in block 5: बारह बटे पाँच."),
  gap("bg:10", "मुझे एक ___ समोसे दीजिए ।", "{Please give}[4] me[0] a[1] dozen[2] samosas[3].", "दर्जन", [
    ["सौ", "एक सौ is a hundred."], ["हज़ार", "एक हज़ार is a thousand."], ["प्रतिशत", "प्रतिशत means “per cent”."], ["बटे", "बटे means “over”, as in fractions."], ["लाख", "एक लाख is a hundred thousand."]],
    "दर्जन “dozen” is a word of quantity: एक दर्जन समोसे, “a dozen samosas”.")
];

// ---- quarters and halves
const FRAC = "सवा adds a quarter, साढ़े adds a half and पौने takes a quarter away: सवा तीन is 3¼, साढ़े तीन 3½ and पौने तीन 2¾.";
const OWN = "One and a half and two and a half have words of their own, डेढ़ and ढाई. साढ़े is used from three upwards.";
const frac = [
  mc("fr:0", "How do you say 1½?", "डेढ़", [
    ["साढ़े एक", OWN], ["ढाई", "ढाई is 2½."], ["सवा", "सवा on its own is 1¼."], ["पौने दो", "पौने दो is 1¾."], ["आधा", "आधा is ½, “half”."]], OWN),
  mc("fr:1", "How do you say 2½?", "ढाई", [
    ["साढ़े दो", OWN], ["डेढ़", "डेढ़ is 1½."], ["सवा दो", "सवा दो is 2¼."], ["पौने तीन", "पौने तीन is 2¾."], ["साढ़े तीन", "साढ़े तीन is 3½."]], OWN),
  mc("fr:2", "Which number is this?", "4½", [
    ["4¼", "4¼ is सवा चार."], ["3½", "3½ is साढ़े तीन."], ["4¾", "4¾ is पौने पाँच."], ["5½", "5½ is साढ़े पाँच."], ["3¾", "3¾ is पौने चार."]], FRAC, {hi: "साढ़े चार", audio: true}),
  mc("fr:3", "Which number is this?", "3¾", [
    ["4¾", "पौने takes a quarter away. 4¾ is पौने पाँच."], ["4¼", "4¼ is सवा चार."], ["3¼", "3¼ is सवा तीन."], ["4½", "4½ is साढ़े चार."], ["3½", "3½ is साढ़े तीन."]], FRAC, {hi: "पौने चार", audio: true}),
  mc("fr:4", "Which number is this?", "5¼", [
    ["4¾", "4¾ is पौने पाँच."], ["5½", "5½ is साढ़े पाँच."], ["6¼", "6¼ is सवा छह."], ["4¼", "4¼ is सवा चार."], ["5¾", "5¾ is पौने छह."]], FRAC, {hi: "सवा पाँच", audio: true}),
  mc("fr:5", "Which number is this?", "175", [
    ["225", "225 is सवा दो सौ."], ["250", "250 is ढाई सौ."], ["150", "150 is डेढ़ सौ."], ["125", "125 is सवा सौ."], ["275", "275 is पौने तीन सौ."]],
    "पौने दो सौ is a quarter less than two hundred, 175. The fractions work with सौ, हज़ार and लाख as with small numbers.", {hi: "पौने दो सौ", audio: true}),
  mc("fr:6", "Which number is this?", "250", [
    ["25", "25 is पच्चीस."], ["2,500", "2,500 is ढाई हज़ार."], ["205", "205 is दो सौ पाँच."], ["150", "150 is डेढ़ सौ."], ["350", "350 is साढ़े तीन सौ."]],
    "ढाई सौ is two and a half hundred, 250.", {hi: "ढाई सौ", audio: true}),
  gap("fr:7", "मुझे ___ किलो दाल दीजिए ।", "{Please give}[4] me[0] {one and a half}[1] kilos[2] of dal[3].", "डेढ़", [
    ["साढ़े", "साढ़े needs a number after it, and is used from three upwards."], ["ढाई", "ढाई is 2½."], ["सवा", "सवा on its own is 1¼."],
    ["आधा", "आधा किलो is half a kilo."], ["पौने", "पौने on its own is ¾."]], OWN),
  meaning("fr:8", "यहाँ साढ़े तीन सौ लोग हैं ।", "There are 350 people here.", [
    ["There are 325 people here.", "325 is सवा तीन सौ."], ["There are 375 people here.", "375 is पौने चार सौ."], ["There are 303 people here.", "303 is तीन सौ तीन."],
    ["There are 3,500 people here.", "3,500 is साढ़े तीन हज़ार."], ["There are 250 people here.", "250 is ढाई सौ."]], `साढ़े तीन सौ is three and a half hundred, 350. ${FRAC}`)
];

// ---- prices
const PRICE = "A price is given with का, as in पचास रुपये का, “of fifty rupees”. का, की, के agrees with the thing sold.";
const OBL = "Before का the noun takes its oblique form, so रुपया becomes रुपये, even after एक.";
const money = [
  gap("mo:0", "यह कुरता चालीस रुपये ___ है ।", "This[0] kurta[1] costs[4+5] forty[2] rupees[3].", "का", [
    ["की", "की goes with a feminine noun. कुरता is masculine."], ["के", "के goes with a plural or oblique noun. There is one कुरता."], ["को", "को means “to”."],
    ["में", "में means “in”."], ["से", "से means “from”."]], PRICE),
  gap("mo:1", "यह किताब ___ रुपये की है ।", "This[0] book[1] costs[4+5] sixty[2] rupees[3].", "साठ", [
    ["सात", "सात is 7."], ["सत्तर", "सत्तर is 70."], ["छियासठ", "छियासठ is 66."], ["उनसठ", "उनसठ is 59."], ["अड़सठ", "अड़सठ is 68."]],
    "साठ is 60. की agrees with किताब, feminine."),
  gap("mo:2", "ये जूते चार सौ रुपये ___ हैं ।", "These[0] shoes[1] cost[5+6] {four hundred}[2+3] rupees[4].", "के", [
    ["का", "का goes with one masculine thing. जूते is plural."], ["की", "की goes with a feminine noun. जूता is masculine."], ["को", "को means “to”."],
    ["में", "में means “in”."], ["से", "से means “from”."]], PRICE),
  gap("mo:3", "यह पान एक ___ का है ।", "This[0] paan[1] costs[4+5] one[2] rupee[3].", "रुपये", [
    ["रुपया", OBL], ["रुपयों", "रुपयों is the oblique plural. There is only one rupee."], ["पैसा", "पैसा is a paisa, a hundredth of a rupee, and before का it would be पैसे."],
    ["सौ", "एक सौ का is “costs a hundred”."], ["हज़ार", "एक हज़ार का is “costs a thousand”."]], OBL),
  mc("mo:4", "How do you say Rs 42.50?", "बयालीस रुपये पचास पैसे", [
    ["बावन रुपये चालीस पैसे", "बावन is 52 and चालीस 40, so this is Rs 52.40."], ["बयालीस रुपये पंद्रह पैसे", "पंद्रह is 15, so this is Rs 42.15."],
    ["चौबीस रुपये पचास पैसे", "चौबीस is 24, so this is Rs 24.50."], ["बयालीस पैसे पचास रुपये", "The rupees come first, then the paise."], ["बयालीस रुपये पचपन पैसे", "पचपन is 55, so this is Rs 42.55."]],
    "A rupee, रुपया, has a hundred paise, पैसे. Rupees come first, then paise: बयालीस रुपये पचास पैसे."),
  gap("mo:5", "यह साइकिल ___ की है ?", "{How much}[2+3] is[4] this[0] bicycle[1]?", "कितने", [
    ["कितनी", "कितनी would agree with साइकिल. In a price, कितने stands for कितने रुपये, “how many rupees”."], ["कितना", "In a price, कितने stands for कितने रुपये, “how many rupees”."],
    ["कौन", "कौन is “who”."], ["क्या", "क्या is “what”."], ["कैसी", "कैसी is “what kind of”."]],
    "In a price, कितने stands for कितने रुपये, “how many rupees”: यह कितने का है ? “How much is this?”. का agrees with the thing sold."),
  meaning("mo:6", "यह किताब कितने की है ?", "How much is this book?", [
    ["How many books are there?", "That would be कितनी किताबें हैं ?."], ["Whose book is this?", "That would be यह किसकी किताब है ?."], ["Which book is this?", "That would be यह कौनसी किताब है ?."],
    ["How big is this book?", "That would be यह किताब कितनी बड़ी है ?."], ["How old is this book?", "That would be यह किताब कितनी पुरानी है ?."]],
    "कितने की है ? asks a price. कितने stands for कितने रुपये, and की agrees with किताब."),
  gap("mo:7", "इस कुरते का ___ क्या है ?", "What[4] is[5] the price[3] of[2] this[0] kurta[1]?", "दाम", [
    ["पैसा", "पैसा is a paisa, or money."], ["नाम", "नाम is “name”."], ["सवाल", "सवाल is “question”."], ["मतलब", "मतलब is “meaning”."], ["काम", "काम is “work”."]],
    "दाम is “price”. Before का, कुरता takes its oblique form, कुरते."),
  mc("mo:8", "Which is true?", "पैंसठ पचपन से ज़्यादा है ।", [
    ["पचपन पैंसठ से ज़्यादा है ।", "पचपन is 55 and पैंसठ 65, so 55 is less."], ["पैंसठ पचपन से कम है ।", "कम is “less”, but 65 is more than 55."], ["पैंतीस पचपन से ज़्यादा है ।", "पैंतीस is 35, less than 55."],
    ["पचास साठ से ज़्यादा है ।", "पचास is 50, less than 60."], ["नब्बे सौ से ज़्यादा है ।", "नब्बे is 90, less than 100."]],
    "से marks the number compared with, and ज़्यादा is “more”: पैंसठ पचपन से ज़्यादा है, “65 is more than 55”.",
    {say: "पैंसठ पचपन से ज़्यादा है ।", en: "Sixty-five[0] is[4] more[3] than[2] fifty-five[1]."})
];

const build = [
  tiles("tl:0", "There are[5] thirty-two[3] students[4] in[2] my[0] class[1].", ["मेरी","क्लास","में","बत्तीस","छात्र","हैं"], [
    ["बाईस", "बाईस is 22. Thirty-two is बत्तीस."], ["है", "There are many students, so the verb is plural, हैं."]],
    {alt: [["बत्तीस","छात्र","मेरी","क्लास","में","हैं"]], why: "“There are …” is told with में and हैं, as in मेरी क्लास में बत्तीस छात्र हैं. बत्तीस is 32."}),
  tiles("tl:1", "This[0] book[1] costs[4+5] fifty[2] rupees[3].", ["यह","किताब","पचास","रुपये","की","है"], [
    ["का", "किताब is feminine, so the price takes की."], ["पचपन", "पचपन is 55. Fifty is पचास."]],
    {why: PRICE}),
  tiles("tl:2", "Sita's[0+1] age[2] is[5] forty-five[3] years[4].", ["सीता","की","उम्र","पैंतालीस","साल","है"], [
    ["पैंतीस", "पैंतीस is 35. Forty-five is पैंतालीस."], ["का", "उम्र is feminine, so it is सीता की उम्र."]],
    {why: "Age is told with उम्र, as in सीता की उम्र पैंतालीस साल है. पैंतालीस is 45."}),
  tiles("tl:3", "{Please give}[4] me[0] {two and a half}[1] kilos[2] of dal[3].", ["मुझे","ढाई","किलो","दाल","दीजिए"], [
    ["डेढ़", "डेढ़ is one and a half. Two and a half is ढाई."], ["साढ़े", "साढ़े is used from three upwards. Two and a half is ढाई."]],
    {alt: [["ढाई","किलो","दाल","मुझे","दीजिए"]], why: OWN}),
  tiles("tl:4", "There are[4] {a hundred and fifty}[1+2] people[3] here[0].", ["यहाँ","डेढ़","सौ","लोग","हैं"], [
    ["सवा", "सवा सौ is 125."], ["है", "लोग is plural, so हैं."]],
    {alt: [["डेढ़","सौ","लोग","यहाँ","हैं"]], why: "डेढ़ सौ is one and a half hundred, 150."}),
  tiles("tl:5", "Ten[0] {per cent}[1] of the people[2] are[4] ill[3].", ["दस","प्रतिशत","लोग","बीमार","हैं"], [
    ["लोगों", "लोगों is the oblique form, used before a postposition. Here लोग is the subject."], ["है", "The subject is लोग, plural, so हैं."]],
    {why: "प्रतिशत “per cent” comes before the thing measured, like any word of quantity."}),
  tiles("tl:6", "{How much}[2+3] is[4] this[0] kurta[1]?", ["यह","कुरता","कितने","का","है"], [
    ["कितना", "In a price, कितने stands for कितने रुपये, “how many rupees”."], ["की", "कुरता is masculine, so का."]],
    {why: "यह कितने का है ? asks a price. कितने stands for कितने रुपये, and का agrees with कुरता."}),
  tiles("tl:7", "My[0] grandmother's[1+3] age[4] is[7] seventy-eight[5] years[6].", ["मेरी","दादी","जी","की","उम्र","अठहत्तर","साल","है"], [
    ["अड़सठ", "अड़सठ is 68. Seventy-eight is अठहत्तर."], ["मेरा", "दादी is feminine: मेरी दादी."]],
    {alt: [["मेरी","दादी","की","उम्र","अठहत्तर","साल","है"]], why: "अठहत्तर is 78: the eight comes first, then the seventy."}),
  tiles("tl:8", "Two[0] hundred[1] {and three}[2].", ["दो","सौ","तीन"], [
    ["और", "Hindi numbers have no और, “and”."], ["तीस", "तीस is 30. Three is तीन."]], {why: NOAND}),
  tiles("tl:9", "There are[8] more[6] than[5] {a lakh}[3+4] people[7] in[2] this[0] town[1].", ["इस","शहर","में","एक","लाख","से","ज़्यादा","लोग","हैं"], [
    ["हज़ार", "हज़ार is a thousand. A lakh is एक लाख."], ["कम", "कम is “less”. “More” is ज़्यादा."]],
    {alt: [["एक","लाख","से","ज़्यादा","लोग","इस","शहर","में","हैं"]], why: "से ज़्यादा is “more than”. एक लाख is 1,00,000, a hundred thousand."})
];

const mean = [
  meaning("mn:0", "मेरी दादी जी की उम्र नवासी साल है ।", "My grandmother is 89.", [
    ["My grandmother is 79.", "79 is उन्यासी."], ["My grandmother is 99.", "99 is निन्यानवे."], ["My grandmother is 69.", "69 is उनहत्तर."],
    ["My grandmother is 90.", "90 is नब्बे."], ["My grandmother is 19.", "19 is उन्नीस."]], `नवासी is 89. ${NINES}`),
  meaning("mn:1", "इस शहर में पचास लाख लोग हैं ।", "This city has five million people.", [
    ["This city has fifty thousand people.", "Fifty thousand is पचास हज़ार."], ["This city has half a million people.", "Half a million is पाँच लाख."],
    ["This city has fifty million people.", "Fifty million is पाँच करोड़."], ["This city has fifteen lakh people.", "Fifteen lakh is पंद्रह लाख."], ["This city has five thousand people.", "Five thousand is पाँच हज़ार."]],
    `पचास लाख is fifty lakh, five million. ${LAKH}`),
  meaning("mn:2", "कमरे में सवा सौ कुरसियाँ हैं ।", "There are 125 chairs in the room.", [
    ["There are 150 chairs in the room.", "150 is डेढ़ सौ."], ["There are 175 chairs in the room.", "175 is पौने दो सौ."], ["There are 105 chairs in the room.", "105 is एक सौ पाँच."],
    ["There are 25 chairs in the room.", "25 is पच्चीस."], ["There are 225 chairs in the room.", "225 is सवा दो सौ."]], `सवा सौ is 125. ${FRAC}`),
  meaning("mn:3", "मुझे डेढ़ दर्जन समोसे दीजिए ।", "Please give me a dozen and a half samosas.", [
    ["Please give me two and a half dozen samosas.", "Two and a half is ढाई."], ["Please give me a dozen and a quarter samosas.", "“And a quarter” is सवा."],
    ["Please give me fifteen samosas.", "Fifteen is पंद्रह."], ["Please give me a dozen samosas.", "A dozen is एक दर्जन."], ["Please give me half a dozen samosas.", "Half a dozen is आधा दर्जन."]],
    "डेढ़ is one and a half, so डेढ़ दर्जन is eighteen. दीजिए is the polite command of देना, “to give”."),
  meaning("mn:4", "ये चप्पलें सवा सौ रुपये की हैं ।", "These sandals cost Rs 125.", [
    ["These sandals cost Rs 150.", "150 is डेढ़ सौ."], ["These sandals cost Rs 175.", "175 is पौने दो सौ."], ["These sandals cost Rs 25.", "25 is पच्चीस."],
    ["This sandal costs Rs 125.", "चप्पलें is plural, and so are की and हैं."], ["These sandals cost Rs 1.25.", "That would be एक रुपया पच्चीस पैसे."]],
    "की agrees with चप्पलें, feminine plural, and हैं is plural. सवा सौ is 125."),
  meaning("mn:5", "चालीस पचास से कम है ।", "Forty is less than fifty.", [
    ["Fifty is less than forty.", "से marks the number compared with: चालीस is the smaller one."], ["Forty is more than fifty.", "कम is “less”."],
    ["Fourteen is less than fifteen.", "Fourteen is चौदह and fifteen पंद्रह."], ["Forty is less than sixty.", "Sixty is साठ."], ["Four is less than five.", "Four is चार and five पाँच."]],
    "से marks the number compared with, and कम is “less”.")
];

const unit = {
  id: "unit19", n: 19, appendix: "A", base: 5,
  title: "Numbers and money", titleHi: "सौ, हज़ार, लाख",
  scope: "Appendixes 1–2: numbers 0–100 (the unit before the ten from 21 to 99, “one less” numbers before each ten, नवासी and निन्यानवे), hundreds with no “and”, हज़ार, लाख, करोड़ and Indian comma groups, प्रतिशत, बटे, दर्जन; डेढ़, ढाई, सवा, साढ़े, पौने; prices with का (पचास रुपये की), कितने का ?, दाम, रुपये and पैसे",
  pages: "book 257–258 (Appendixes 1–2)",
  skills: {teens: "11 to 20", tens: "21 to 99", big: "Hundreds, lakhs, crores", frac: "Quarters and halves", money: "Prices", meaning: "Reading sentences"},
  vocab: [
    ...NUM.map(([hi], n) => [hi, `${n} (${enOf(n)})`, "x"]),
    ["हज़ार","thousand","x"],["लाख","lakh, a hundred thousand","x"],["करोड़","crore, ten million","x"],["प्रतिशत","per cent","x"],["बटे","over (in fractions and addresses)","x"],
    ["डेढ़","one and a half","x"],["ढाई","two and a half","x"],["सवा","plus a quarter; one and a quarter","x"],["साढ़े","plus a half (from three up)","x"],["पौने","less a quarter","x"],
    ["आधा","half","a"],["दर्जन","dozen","n","m"],["रुपया","rupee","n","m"],["पैसा","paisa; money","n","m"],["दाम","price","n","m"],["किलो","kilo","n","m"]
  ].map(([hi, en, c, g]) => Object.assign({hi, en, c}, g ? {g} : {})),
  gloss: {},
  lessons: [
    {id: "teens", title: "ग्यारह से बीस", desc: "The numbers 11 to 20", skill: "teens", items: teens},
    {id: "tens", title: "पैंतालीस, उनचास", desc: "21 to 99: the unit first, “one less”", skill: "tens", items: tens},
    {id: "big", title: "सौ, हज़ार, लाख, करोड़", desc: "Big numbers, per cent, “over”, dozen", skill: "big", items: big},
    {id: "frac", title: "डेढ़, ढाई, साढ़े", desc: "Quarters and halves", skill: "frac", items: frac},
    {id: "money", title: "कितने का है ?", desc: "Prices and comparing numbers", skill: "money", items: money},
    {id: "build", title: "Build sentences", desc: "Tap the words in order", skill: "build", items: build},
    {id: "meaning", title: "What does it mean?", desc: "Read a sentence, pick the translation", skill: "meaning", items: mean}
  ],
  test: {vocab: 5, teens: 2, tens: 4, big: 3, frac: 3, money: 3, build: 2, meaning: 3},
  _grammar: [
    {id: "ax-numbers", title: "Numbers 0–100 (Appendix 1): from 21 to 99 the unit comes before the ten (पैंतालीस “five-forty”); the numbers before each ten from 29 to 79 are “one less” (उनतीस … उन्यासी), but 89 and 99 are नवासी and निन्यानवे"},
    {id: "ax-big-numbers", title: "Hundreds with no “and” (दो सौ तीन); हज़ार, लाख (1,00,000) and करोड़ (1,00,00,000), with commas after the groups; प्रतिशत before the thing measured (दस प्रतिशत लोग); बटे “over” in fractions and addresses; दर्जन"},
    {id: "ax-fractions", title: "डेढ़ 1½ and ढाई 2½; सवा adds a quarter, साढ़े a half (from three up), पौने takes a quarter away, also with सौ, हज़ार, लाख (सवा सौ 125, ढाई लाख)"},
    {id: "ax-prices", title: "Prices with का agreeing with the thing sold (किताब पचास रुपये की है); रुपये before का even after एक; कितने का ? “how much?”; दाम “price”; रुपये पैसे"}
  ]
};

writeUnit(19, unit, {forms, fake, later});
