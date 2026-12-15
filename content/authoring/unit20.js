"use strict";
// Appendix B (unit 20, book pp. 258–260, Appendix 3, with dates from Unit 8 and the time from Unit 12): the calendar,
// dates and the time. Open from the start, so every sentence keeps to the grammar of Units 1–5 plus what this
// appendix teaches (days, months, seasons, dates, “o'clock” phrases). Every sentence is composed for the app.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");
const {numForms} = require("./numbers");

const forms = {
  ...numForms(),
  // days (book p. 259–260)
  "सोमवार":"somvār","मंगलवार":"maṅgalvār","बुधवार":"budhvār","गुरुवार":"guruvār","बृहस्पतिवार":"bṛhaspativār","शुक्रवार":"śukravār",
  "शनिवार":"śanivār","रविवार":"ravivār","इतवार":"itvār","वार":"vār","मंगल":"maṅgal",
  // months: English names in Hindi, and the Hindu months (the wheel on p. 259)
  "जनवरी":"janvarī","फ़रवरी":"farvarī","मार्च":"mārc","अप्रैल":"aprail","मई":"maī","जून":"jūn","जुलाई":"julāī","अगस्त":"agast",
  "सितंबर":"sitambar","अक्तूबर":"aktūbar","नवंबर":"navambar","दिसंबर":"disambar",
  "चैत":"cait","बैसाख":"baisākh","जेठ":"jeṭh","असाढ़":"asāṛh","सावन":"sāvan","भादों":"bhādõ","क्वार":"kvār","कातिक":"kātik","अगहन":"aghan",
  "पूस":"pūs","माघ":"māgh","फागुन":"phāgun",
  // seasons, the Hindu calendar, eras
  "बसंत":"basant","ग्रीष्म":"grīṣm","वर्षा":"varṣā","शरद":"śarad","हेमंत":"hemant","शिशिर":"śiśir","जाड़ा":"jāṛā","जाड़ों":"jāṛõ","जाड़े":"jāṛe",
  "सर्दी":"sardī","सर्दियों":"sardiyõ","गर्मी":"garmī","गर्मियों":"garmiyõ","पक्ष":"pakṣ","शुक्ल":"śukl","कृष्ण":"kṛṣṇ","बदी":"badī",
  "सन्":"san","ईसवी":"īsvī","संवत्":"samvat","राम":"rām","नवमी":"navmī","जन्माष्टमी":"janmāṣṭamī",
  // dates and time (Units 6–12, taught again here)
  "दिन":"din","हफ़्ता":"haftā","महीना":"mahīnā","महीने":"mahīne","तारीख़":"tārīkh","जन्मदिन":"janmdin","छुट्टी":"chuṭṭī","छुट्टियाँ":"chuṭṭiyā̃",
  "परसों":"parsõ","दोपहर":"dopahar","शाम":"śām","बजे":"baje","बजा":"bajā","बजकर":"bajkar","बजने":"bajne","मिनट":"minaṭ","घंटा":"ghaṇṭā","घंटे":"ghaṇṭe",
  "पहली":"pahlī","सवा":"savā","साढ़े":"sāṛhe","पौने":"paune","डेढ़":"ḍeṛh","ढाई":"ḍhāī","हज़ार":"hazār","रातें":"rātẽ"
};
// Deliberately invalid forms (Hard level pads sentence building with these): none is a real word.
const fake = {
  "सोमवारा":"somvārā","बुधवारी":"budhvārī","जनवरा":"janvarā","बजीं":"bajī̃","बजेकर":"bajekar","जाड़ाओं":"jāṛāõ","तारीख़ा":"tārīkhā",
  "पहलीं":"pahlī̃","मिनटें":"minṭẽ","गर्मीयों":"garmīyõ","इतवारे":"itvāre"
};
const later = {"तीसरी":"tīsrī","छुट्टियों":"chuṭṭiyõ"};

// ---- days of the week
const KAL = "कल is both “yesterday” and “tomorrow”, and परसों both “the day before yesterday” and “the day after tomorrow”. The tense of the verb tells which.";
const DAYM = "The days of the week end in वार, “day”, and are masculine.";
const days = [
  gap("dy:0", "आज सोमवार है, तो कल ___ है ।", "Today[0] is[2] Monday[1], so[3] tomorrow[4] is[6] Tuesday[5].", "मंगलवार", [
    ["बुधवार", "बुधवार is Wednesday."], ["रविवार", "रविवार is Sunday, the day before Monday."], ["शनिवार", "शनिवार is Saturday."],
    ["शुक्रवार", "शुक्रवार is Friday."], ["गुरुवार", "गुरुवार is Thursday."]], `मंगलवार is Tuesday. ${KAL}`),
  gap("dy:1", "कल रविवार ___, तो आज सोमवार है ।", "Yesterday[0] was[2] Sunday[1], so[3] today[4] is[6] Monday[5].", "था", [
    ["है", "With है, कल would be “tomorrow”."], ["थी", `थी is feminine. ${DAYM}`], ["थे", "थे is plural. रविवार is one day."],
    ["हूँ", "हूँ goes with मैं."], ["हो", "हो goes with तुम."]], `${KAL} ${DAYM}`),
  mc("dy:2", "Which two words both mean “Sunday”?", "रविवार and इतवार", [
    ["रविवार and शनिवार", "शनिवार is Saturday."], ["सोमवार and इतवार", "सोमवार is Monday."], ["गुरुवार and बृहस्पतिवार", "These are the two names of Thursday."],
    ["शुक्रवार and रविवार", "शुक्रवार is Friday."], ["इतवार and बुधवार", "बुधवार is Wednesday."]], "Sunday has two names, रविवार and the everyday इतवार."),
  mc("dy:3", "Which is another name for गुरुवार, Thursday?", "बृहस्पतिवार", [
    ["शुक्रवार", "शुक्रवार is Friday."], ["शनिवार", "शनिवार is Saturday."], ["बुधवार", "बुधवार is Wednesday."], ["इतवार", "इतवार is Sunday."], ["मंगलवार", "मंगलवार is Tuesday."]],
    "Thursday has two names, गुरुवार and बृहस्पतिवार."),
  mc("dy:4", "In everyday speech, what does मंगल on its own mean?", "Tuesday", [
    ["Monday", "Monday is सोमवार."], ["Wednesday", "Wednesday is बुधवार."], ["Thursday", "Thursday is गुरुवार."], ["Friday", "Friday is शुक्रवार."], ["Saturday", "Saturday is शनिवार."]],
    "In speech the वार of a day's name is often dropped, so मंगल is मंगलवार, Tuesday."),
  meaning("dy:5", "परसों शनिवार है ।", "The day after tomorrow is Saturday.", [
    ["The day before yesterday was Saturday.", "With है, परसों looks ahead. The day before yesterday would be परसों शनिवार था."],
    ["Tomorrow is Saturday.", "Tomorrow would be कल शनिवार है. परसों is two days away."], ["Yesterday was Saturday.", "That would be कल शनिवार था."],
    ["The day after tomorrow is Sunday.", "Sunday is रविवार or इतवार."], ["The day after tomorrow is Friday.", "Friday is शुक्रवार."]], KAL),
  gap("dy:6", "मेरी हिन्दी की क्लास गुरुवार ___ है ।", "My[0] Hindi[1+2] class[3] is[6] on[5] Thursday[4].", "को", [
    ["में", "में means “in”."], ["से", "से means “from”."], ["तक", "तक means “until”."], ["का", "का means “of”."], ["पर", "पर means “on top of”. With a day, “on” is को."]],
    "“On” a day or a date is को — गुरुवार को, पाँच जून को."),
  meaning("dy:7", "कल मंगलवार था ।", "Yesterday was Tuesday.", [
    ["Tomorrow is Tuesday.", "था is “was”, so कल here is yesterday."], ["Yesterday was Thursday.", "Thursday is गुरुवार."], ["Yesterday was Monday.", "Monday is सोमवार."],
    ["The day before yesterday was Tuesday.", "The day before yesterday would be परसों."], ["Today is Tuesday.", "Today would be आज."]], KAL)
];

// ---- months, dates, years
const MGEN = "English month names ending in -ई are feminine (जनवरी, फ़रवरी, मई, जुलाई), the rest masculine.";
const DATE = "The first of the month is पहली, agreeing with तारीख़ “date”, feminine. From the third on, dates are plain numbers: पंद्रह मई.";
const YEAR = "A year is read in hundreds after सन्, with no word for “and”: सन् उन्नीस सौ सैंतालीस.";
const months = [
  gap("mt:0", "इस साल दिसंबर बहुत ___ था ।", "This[0] year[1] December[2] was[5] very[3] cold[4].", "ठंडा", [
    ["ठंडी", `ठंडी is feminine. ${MGEN}`], ["ठंडे", "ठंडे is plural. दिसंबर is one month."], ["गरम", "गरम is “hot”."],
    ["लंबा", "लंबा is “long”."], ["ख़राब", "ख़राब is “bad”."]], MGEN),
  gap("mt:1", "इस साल जनवरी बहुत ___ थी ।", "This[0] year[1] January[2] was[5] very[3] cold[4].", "ठंडी", [
    ["ठंडा", `ठंडा is masculine. ${MGEN}`], ["ठंडे", "ठंडे is plural. जनवरी is one month."], ["गरम", "गरम is “hot”."],
    ["लंबी", "लंबी is “long”."], ["ख़राब", "ख़राब is “bad”."]], MGEN),
  mc("mt:2", "Which month name is feminine?", "जुलाई", [
    ["जून", MGEN], ["अगस्त", MGEN], ["मार्च", MGEN], ["अप्रैल", MGEN], ["अक्तूबर", MGEN]], MGEN),
  mc("mt:3", "Which month name is masculine?", "नवंबर", [
    ["मई", MGEN], ["जनवरी", MGEN], ["फ़रवरी", MGEN], ["जुलाई", MGEN]], `${MGEN} The Hindu months are all masculine.`),
  gap("mt:4", "मेरा जन्मदिन ___ जुलाई को है ।", "My[0] birthday[1] is[5] on[4] {the first}[2] of July[3].", "पहली", [
    ["पहला", "पहला is masculine. A date agrees with तारीख़, feminine."], ["पहले", "पहले is masculine plural, or “before”."],
    ["दूसरी", "दूसरी is the second."], ["तीसरी", "तीसरी is “third”, but from the third on dates are plain numbers, तीन जुलाई."]], DATE),
  gap("mt:5", "आज ___ मई है ।", "Today[0] is[3] {the fifteenth}[1] of May[2].", "पंद्रह", [
    ["पचास", "पचास is 50."], ["पच्चीस", "पच्चीस is 25."], ["पाँच", "पाँच is 5."], ["सोलह", "सोलह is 16."], ["पैंतीस", "पैंतीस is 35."]], DATE),
  mc("mt:6", "How is the year 1947 said?", "सन् उन्नीस सौ सैंतालीस", [
    ["सन् उन्नीस सौ और सैंतालीस", "Hindi numbers have no और, “and”."], ["सन् उन्नीस सौ सत्तावन", "सत्तावन is 57, so this is 1957."],
    ["सन् उन्नीस सौ चौहत्तर", "चौहत्तर is 74, so this is 1974."], ["सन् सत्रह सौ उनचास", "सत्रह सौ उनचास is 1749."], ["सन् उन्नीस सौ सैंतीस", "सैंतीस is 37, so this is 1937."]], YEAR),
  mc("mt:7", "How is the year 2026 said?", "सन् दो हज़ार छब्बीस", [
    ["सन् दो हज़ार छत्तीस", "छत्तीस is 36, so this is 2036."], ["सन् दो हज़ार सोलह", "सोलह is 16, so this is 2016."], ["सन् दो हज़ार बासठ", "बासठ is 62, so this is 2062."],
    ["सन् दो सौ छब्बीस", "दो सौ छब्बीस is 226."], ["सन् दो हज़ार और छब्बीस", "Hindi numbers have no और, “and”."]], "From 2000 on, a year is read with हज़ार — सन् दो हज़ार छब्बीस."),
  meaning("mt:8", "मेरा जन्मदिन दस जून को है ।", "My birthday is on the tenth of June.", [
    ["My birthday is on the second of June.", "The second would be दूसरी जून."], ["My birthday is on the tenth of January.", "January is जनवरी."],
    ["My birthday is on the twelfth of June.", "Twelve is बारह."], ["My birthday is on the tenth of July.", "July is जुलाई."], ["My birthday was on the tenth of June.", "है is present, “is”."]],
    `${DATE} “On” a date is को.`),
  meaning("mt:9", "मेरी छुट्टियाँ दस दिसंबर से पाँच जनवरी तक हैं ।", "My holidays are from the 10th of December to the 5th of January.", [
    ["My holidays are from the 5th of January to the 10th of December.", "से marks the start and तक the end, so they start on दस दिसंबर."],
    ["My holidays are from the 10th of November to the 5th of January.", "November is नवंबर."], ["My holidays are from the 10th of December to the 15th of January.", "Fifteen is पंद्रह."],
    ["My holidays are on the 10th of December and the 5th of January.", "से … तक is “from … to”, not “and”."], ["My holidays are from the 2nd of December to the 5th of January.", "दस is ten."]],
    "से … तक is “from … to”. छुट्टियाँ, “holidays”, is the plural of छुट्टी, feminine, so the verb is हैं.")
];

// ---- the Hindu calendar
const HMON = "The Hindu months run from the middle of one western month to the middle of the next: चैत (March–April), बैसाख, जेठ, असाढ़, सावन, भादों, क्वार, कातिक, अगहन, पूस, माघ and फागुन (February–March).";
const SEAS = "The six seasons are बसंत (spring), ग्रीष्म (summer), वर्षा (the rains), शरद (autumn), हेमंत (winter) and शिशिर (the cool season), two months each.";
const hindu = [
  mc("hc:0", "Which Hindu month falls in July–August, in the rains?", "सावन", [
    ["भादों", "भादों is August–September."], ["असाढ़", "असाढ़ is June–July."], ["जेठ", "जेठ is May–June, the hottest time."], ["क्वार", "क्वार is September–October."], ["चैत", "चैत is March–April."]], HMON),
  mc("hc:1", "Which Hindu month falls in December–January, in the cold weather?", "पूस", [
    ["माघ", "माघ is January–February."], ["अगहन", "अगहन is November–December."], ["कातिक", "कातिक is October–November."], ["फागुन", "फागुन is February–March."], ["जेठ", "जेठ is May–June."]], HMON),
  mc("hc:2", "The new year is often celebrated from the first day of the dark fortnight of which month?", "चैत", [
    ["बैसाख", "बैसाख is the month after चैत."], ["फागुन", "फागुन is the last month, before चैत."], ["माघ", "माघ is January–February."], ["कातिक", "कातिक is October–November."], ["पूस", "पूस is December–January."]],
    "Calendars vary, but the year is often taken to begin with the dark fortnight of चैत, in March."),
  mc("hc:3", "Which season is बसंत?", "spring", [
    ["summer", "Summer is ग्रीष्म."], ["the rains", "The rains are वर्षा."], ["autumn", "Autumn is शरद."], ["winter", "Winter is हेमंत."], ["the cool season", "The cool season is शिशिर."]], SEAS),
  mc("hc:4", "Which season do सावन and भादों make up?", "वर्षा", [
    ["शरद", "शरद, autumn, is क्वार and कातिक."], ["ग्रीष्म", "ग्रीष्म, summer, is जेठ and असाढ़."], ["बसंत", "बसंत, spring, is चैत and बैसाख."],
    ["हेमंत", "हेमंत, winter, is अगहन and पूस."], ["शिशिर", "शिशिर, the cool season, is माघ and फागुन."]], SEAS),
  mc("hc:5", "What is शुक्ल पक्ष?", "The bright, waxing fortnight", [
    ["The dark, waning fortnight", "The dark fortnight is कृष्ण पक्ष, or बदी."], ["A whole lunar month", "पक्ष is a fortnight, half a month."],
    ["The extra month added to the year", "पक्ष is a fortnight. The extra month is something else."], ["The first week of the month", "पक्ष is a fortnight, not a week."], ["A season of two months", "पक्ष is a fortnight, half a month."]],
    "Each Hindu month has a bright, waxing fortnight, शुक्ल पक्ष, and a dark, waning one, कृष्ण पक्ष or बदी."),
  mc("hc:6", "What gender are the Hindu months, such as सावन and माघ?", "All masculine", [
    ["All feminine", "They are all masculine."], ["Feminine if they end in -ई", "That rule is for the English month names, such as जुलाई."],
    ["Masculine in the bright fortnight, feminine in the dark", "Gender belongs to the word, not the time of the month."]], `The Hindu months are all masculine. ${MGEN}`, {}),
  mc("hc:7", "राम नवमी, Rama's birthday, falls on which day?", "The ninth of the bright half of चैत", [
    ["The eighth of the dark half of भादों", "That is Krishna's birthday, जन्माष्टमी."], ["The ninth of the dark half of चैत", "राम नवमी is in the bright half, शुक्ल पक्ष."],
    ["The ninth of the bright half of भादों", "राम नवमी is in चैत, in spring."], ["The first day of the dark half of चैत", "That day is often the new year."], ["The eighth of the bright half of चैत", "नवमी is the ninth."]],
    "Many festivals are named by their day in the Hindu month. राम नवमी is on the ninth of the bright half of चैत, and जन्माष्टमी on the eighth of the dark half of भादों."),
  mc("hc:8", "How does a Vikram year (संवत्) become a year of the Christian era (ईसवी सन्)?", "Take away 57, or 58 early in the year", [
    ["Add 57", "Vikram years run ahead of the Christian era, so you take away."], ["Take away 7", "The difference is 57 or 58 years."], ["Take away 570", "The difference is 57 or 58 years."],
    ["Nothing: they are the same", "संवत् दो हज़ार इक्यासी is about ईसवी सन् दो हज़ार चौबीस, 2081 and 2024."], ["Add 58", "Vikram years run ahead of the Christian era, so you take away."]],
    "Vikram years, written after संवत्, are 57 years ahead of the Christian era, and 58 from the second half of पूस to the first half of फागुन.")
];

// ---- the time
const TIME = "To tell the time, एक बजा है is one o'clock, and from two upwards बजे हैं — तीन बजे हैं. कितने बजे हैं ? asks the time.";
const AT = "“At” a time is बजे, even at one o'clock: एक बजे.";
const QH = "सवा adds a quarter, साढ़े a half and पौने takes a quarter away. Half past one is डेढ़ and half past two ढाई.";
const MIN = "Minutes past the hour use बजकर (चार बजकर बीस मिनट), and minutes to the hour बजने में (दस बजने में पाँच मिनट).";
const time = [
  gap("tm:0", "तीन ___ हैं ।", "It's[2] three[0] o'clock[1].", "बजे", [
    ["बजा", "बजा is only for one o'clock, एक बजा है."], ["बजकर", "बजकर adds minutes past the hour."], ["बजने", "बजने में gives minutes to the hour."],
    ["घंटे", "घंटे are hours, so तीन घंटे is “three hours”."], ["मिनट", "मिनट is “minutes”."]], TIME),
  gap("tm:1", "एक ___ है ।", "It's[2] one[0] o'clock[1].", "बजा", [
    ["बजे", "From two upwards it is बजे हैं. One o'clock is singular, एक बजा है."], ["बजकर", "बजकर adds minutes past the hour."], ["घंटा", "एक घंटा is “an hour”."],
    ["बजने", "बजने में gives minutes to the hour."], ["मिनट", "मिनट is “minute”."]], TIME),
  gap("tm:2", "मेरी क्लास साढ़े दस ___ है ।", "My[0] class[1] is[5] at[4] {half past}[2] ten[3].", "बजे", [
    ["बजा", AT], ["बजकर", "बजकर adds minutes past the hour."], ["घंटे", "घंटे are hours."], ["मिनट", "मिनट is “minutes”."], ["बजने", "बजने में gives minutes to the hour."]], AT),
  mc("tm:3", "How do you say “It's half past one”?", "डेढ़ बजा है ।", [
    ["साढ़े एक बजे हैं ।", "Half past one is डेढ़. साढ़े is used from three upwards."], ["ढाई बजे हैं ।", "ढाई बजे हैं is half past two."], ["सवा बजा है ।", "सवा बजा है is a quarter past one."],
    ["पौने दो बजे हैं ।", "पौने दो बजे हैं is a quarter to two."], ["एक बजकर पंद्रह मिनट हैं ।", "एक बजकर पंद्रह मिनट is a quarter past one."]],
    `${QH} Like एक, डेढ़ takes the singular बजा है.`, {say: "डेढ़ बजा है ।", en: "It's[2] {half past one}[0+1]."}),
  mc("tm:4", "What time is it?", "7:45", [
    ["8:15", "8:15 is सवा आठ."], ["8:45", "8:45 is पौने नौ."], ["7:15", "7:15 is सवा सात."], ["8:30", "8:30 is साढ़े आठ."], ["7:30", "7:30 is साढ़े सात."]],
    `पौने आठ is a quarter to eight. ${QH}`, {hi: "पौने आठ बजे हैं ।", audio: true}),
  mc("tm:5", "What time is it?", "5:15", [
    ["4:45", "4:45 is पौने पाँच."], ["5:30", "5:30 is साढ़े पाँच."], ["5:45", "5:45 is पौने छह."], ["4:15", "4:15 is सवा चार."], ["6:15", "6:15 is सवा छह."]],
    `सवा पाँच is a quarter past five. ${QH}`, {hi: "सवा पाँच बजे हैं ।", audio: true}),
  gap("tm:6", "चार बजकर बीस ___ हैं ।", "It's[4] twenty[2] minutes[3] past[1] four[0].", "मिनट", [
    ["घंटे", "घंटे are hours."], ["बजे", "बजे is “o'clock”, and the hour is already given."], ["दिन", "दिन is “day”."], ["साल", "साल is “year”."], ["सौ", "सौ is a hundred."]], MIN),
  mc("tm:7", "What time is it?", "9:55", [
    ["10:05", "Minutes past use बजकर, so 10:05 is दस बजकर पाँच मिनट."], ["5:10", "The hour comes first, and दस is the hour."], ["9:50", "9:50 is दस बजने में दस मिनट."],
    ["10:55", "10:55 is ग्यारह बजने में पाँच मिनट."], ["10:15", "10:15 is सवा दस."]], MIN, {hi: "दस बजने में पाँच मिनट हैं ।", audio: true}),
  gap("tm:8", "मैं सुबह नौ बजे से शाम पाँच बजे ___ दफ़्तर में हूँ ।", "I'm[0+11] at[10] the office[9] from[4] nine[2+3] in the morning[1] till[8] five[6+7] in the evening[5].", "तक", [
    ["से", "से means “from”, and the start is already नौ बजे से."], ["को", "को after a time means “at” or “on”."], ["में", "में means “in”."], ["पर", "पर means “on”."], ["का", "का means “of”."]],
    "से … तक is “from … until”. बजे before से and तक is the oblique, as after any postposition."),
  gap("tm:9", "आप कल ___ बजे आइए ।", "{Please come}[0+4] tomorrow[1] at[3] two[2].", "दो", [
    ["दस", "दस is ten."], ["बारह", "बारह is twelve."], ["ढाई", "ढाई बजे is half past two."], ["सवा दो", "सवा दो बजे is a quarter past two."], ["पौने दो", "पौने दो बजे is a quarter to two."]], AT)
];

// ---- seasons in everyday Hindi
const PL = "जाड़ा and सर्दी “cold” are used for winter, and गर्मी “heat” for summer. For the season they are usually plural, जाड़ों में, सर्दियों में, गर्मियों में.";
const seasons = [
  gap("ss:0", "___ में यहाँ बहुत सर्दी है ।", "In[1] winter[0] it is[5] very[3] cold[4] here[2].", "जाड़ों", [
    ["जाड़ा", `Before में the noun is oblique. ${PL}`], ["गर्मियों", "गर्मियों में is “in summer”."], ["बसंत", "बसंत is spring."], ["वर्षा", "वर्षा is the rains."], ["शरद", "शरद is autumn."]], PL),
  gap("ss:1", "___ में दिल्ली बहुत गरम है ।", "In[1] summer[0] Delhi[2] is[5] very[3] hot[4].", "गर्मियों", [
    ["जाड़ों", "जाड़ों में is “in winter”."], ["सर्दियों", "सर्दियों में is “in winter”."], ["बसंत", "बसंत is spring."], ["शरद", "शरद is autumn."], ["शिशिर", "शिशिर is the cool season."]], PL),
  mc("ss:2", "How do you say “the summer holidays”?", "गर्मी की छुट्टियाँ", [
    ["जाड़े की छुट्टियाँ", "जाड़ा is winter."], ["गर्मी का छुट्टियाँ", "छुट्टियाँ is feminine, so की."], ["गर्मी के छुट्टियाँ", "छुट्टियाँ is feminine, so की."],
    ["छुट्टियों की गर्मी", "This is “the heat of the holidays”."]], "Used with another noun, the season word stays singular: गर्मी की छुट्टियाँ.", {}),
  meaning("ss:3", "जाड़ों में दिन छोटे हैं और रातें लंबी ।", "In winter the days are short and the nights long.", [
    ["In summer the days are short and the nights long.", "जाड़ों is winter."], ["In winter the days are long and the nights short.", "छोटे “short” goes with दिन, and लंबी with रातें."],
    ["In winter the days and the nights are short.", "लंबी is “long”."], ["In the rains the days are short and the nights long.", "The rains are वर्षा."], ["In winter the days are cold and the nights long.", "छोटे is “short”."]],
    "छोटे agrees with दिन, masculine plural, and लंबी with रातें, feminine plural."),
  mc("ss:4", "Which word means both “cold” and “winter”?", "सर्दी", [
    ["गर्मी", "गर्मी is “heat” and “summer”."], ["वर्षा", "वर्षा is “rain” and “the rains”."], ["बसंत", "बसंत is spring."], ["ठंडा", "ठंडा is an adjective, “cold”, not a season."], ["शरद", "शरद is autumn."]], PL)
];

const build = [
  tiles("tl:0", "Today[0] is[2] Wednesday[1].", ["आज","बुधवार","है"], [["था", "था is “was”."], ["गुरुवार", "गुरुवार is Thursday."]], {why: "आज बुधवार है. बुधवार is Wednesday."}),
  tiles("tl:1", "Yesterday[0] was[2] Saturday[1].", ["कल","शनिवार","था"], [["है", "With है, कल would be “tomorrow”."], ["थी", DAYM]], {why: `${KAL} ${DAYM}`}),
  tiles("tl:2", "My[0] birthday[1] is[5] on[4] {the first}[2] of May[3].", ["मेरा","जन्मदिन","पहली","मई","को","है"], [
    ["पहला", "A date agrees with the feminine तारीख़, so पहली."], ["में", "“On” a date is को."]], {alt: [["पहली","मई","को","मेरा","जन्मदिन","है"]], why: DATE}),
  tiles("tl:3", "It's[3] {a quarter to}[0] six[1+2].", ["पौने","छह","बजे","हैं"], [["सवा", "सवा छह is a quarter past six."], ["बजा", "बजा is only for one o'clock."]], {why: QH}),
  tiles("tl:4", "{What time}[0+1] is it[2]?", ["कितने","बजे","हैं"], [["कितना", "The question is about बजे, plural, so कितने."], ["बजा", "The question is कितने बजे हैं ?"]], {why: TIME}),
  tiles("tl:5", "In[1] winter[0] it is[5] very[3] cold[4] here[2].", ["जाड़ों","में","यहाँ","बहुत","सर्दी","है"], [
    ["जाड़ा", `Before में the noun is oblique. ${PL}`], ["गर्मी", "गर्मी is “heat”."]], {alt: [["यहाँ","जाड़ों","में","बहुत","सर्दी","है"]], why: PL}),
  tiles("tl:6", "What[3] is[4] today's[0+1] date[2]?", ["आज","की","तारीख़","क्या","है"], [
    ["का", "तारीख़ is feminine, so आज की तारीख़."], ["कितने", "कितने asks “how many”."]], {alt: [["आज","क्या","तारीख़","है"], ["आज","तारीख़","क्या","है"]], why: "आज की तारीख़ क्या है ? asks the date. तारीख़ is feminine."})
];

const mean = [
  meaning("mn:0", "आज बुधवार, तीन जनवरी है ।", "Today is Wednesday, the 3rd of January.", [
    ["Today is Thursday, the 3rd of January.", "Thursday is गुरुवार."], ["Today is Wednesday, the 13th of January.", "Thirteen is तेरह."],
    ["Today is Wednesday, the 3rd of June.", "June is जून."], ["Today is Wednesday, the 3rd of February.", "February is फ़रवरी."], ["Today is Tuesday, the 3rd of January.", "Tuesday is मंगलवार."]],
    "From the third on, a date is a plain number: तीन जनवरी."),
  meaning("mn:1", "सवा नौ बजे मेरी क्लास है ।", "My class is at a quarter past nine.", [
    ["My class is at a quarter to nine.", "A quarter to nine is पौने नौ."], ["My class is at half past nine.", "Half past nine is साढ़े नौ."], ["My class is at nine.", "Nine o'clock is नौ बजे."],
    ["My class is at a quarter past ten.", "Ten is दस."], ["My class is at a quarter past eight.", "Eight is आठ."]], `सवा नौ is a quarter past nine. ${AT}`),
  meaning("mn:2", "माघ और फागुन शिशिर के महीने हैं ।", "Magh and Phagun are the months of the cool season.", [
    ["Magh and Phagun are the months of spring.", "Spring is बसंत."], ["Magh and Phagun are the months of autumn.", "Autumn is शरद."], ["Magh and Phagun are the months of the rains.", "The rains are वर्षा."],
    ["Magh and Chait are the months of the cool season.", "चैत is the month after फागुन, in spring."], ["Pus and Magh are the months of the cool season.", "पूस is the month before माघ, in winter."]], SEAS),
  meaning("mn:3", "कल रात को ग्यारह बजे मैं घर पर था ।", "Last night at eleven I was at home.", [
    ["Tomorrow night at eleven I'll be at home.", "था is “was”, so कल here is yesterday."], ["Last night at twelve I was at home.", "Twelve is बारह."], ["Last night at seven I was at home.", "Seven is सात."],
    ["Last night at eleven I was at the office.", "घर पर is “at home”."], ["Last night at half past eleven I was at home.", "Half past eleven is साढ़े ग्यारह."]], `${KAL} ${AT}`)
];

const unit = {
  id: "unit20", n: 20, appendix: "B", base: 5,
  title: "Calendar, dates and time", titleHi: "आज की तारीख़ क्या है ?",
  scope: "Appendix 3, with dates and the time: days of the week (masculine, वार often dropped, two names for Thursday and Sunday), कल and परसों both ways; English month names in Hindi (feminine in -ई); dates with पहली and plain numbers, years after सन् in hundreds; the Hindu months, शुक्ल and कृष्ण पक्ष, the six seasons, संवत्; जाड़ों में, गर्मियों में but गर्मी की छुट्टियाँ; एक बजा है, दो बजे हैं, सवा, साढ़े, पौने, डेढ़, ढाई, बजकर, बजने में",
  pages: "book 258–260 (Appendix 3)",
  skills: {days: "Days of the week", months: "Months, dates, years", hindu: "The Hindu calendar", time: "Telling the time", seasons: "Seasons", meaning: "Reading sentences"},
  vocab: [
    ["सोमवार","Monday","n","m"],["मंगलवार","Tuesday","n","m"],["बुधवार","Wednesday","n","m"],["गुरुवार","Thursday","n","m"],["बृहस्पतिवार","Thursday (longer name)","n","m"],
    ["शुक्रवार","Friday","n","m"],["शनिवार","Saturday","n","m"],["रविवार","Sunday","n","m"],["इतवार","Sunday (everyday word)","n","m"],["वार","day (of the week)","n","m"],
    ["जनवरी","January","n","f"],["फ़रवरी","February","n","f"],["मार्च","March","n","m"],["अप्रैल","April","n","m"],["मई","May","n","f"],["जून","June","n","m"],
    ["जुलाई","July","n","f"],["अगस्त","August","n","m"],["सितंबर","September","n","m"],["अक्तूबर","October","n","m"],["नवंबर","November","n","m"],["दिसंबर","December","n","m"],
    ["चैत","Chait (March–April)","n","m"],["बैसाख","Baisakh (April–May)","n","m"],["जेठ","Jeth (May–June)","n","m"],["असाढ़","Asarh (June–July)","n","m"],
    ["सावन","Savan (July–August)","n","m"],["भादों","Bhadon (August–September)","n","m"],["क्वार","Kvar (September–October)","n","m"],["कातिक","Katik (October–November)","n","m"],
    ["अगहन","Agahan (November–December)","n","m"],["पूस","Pus (December–January)","n","m"],["माघ","Magh (January–February)","n","m"],["फागुन","Phagun (February–March)","n","m"],
    ["बसंत","spring","n","m"],["ग्रीष्म","summer (season)","n","m"],["वर्षा","rain; the rains","n","f"],["शरद","autumn","n","m"],["हेमंत","winter (season)","n","m"],["शिशिर","the cool season","n","m"],
    ["जाड़ा","winter; cold","n","m"],["सर्दी","cold; winter","n","f"],["गर्मी","heat; summer","n","f"],
    ["पक्ष","fortnight (of a lunar month)","n","m"],["शुक्ल पक्ष","bright fortnight","n","m"],["कृष्ण पक्ष","dark fortnight","n","m"],["बदी","dark fortnight","n","f"],
    ["सन्","year (of the Christian era)","n","m"],["ईसवी सन्","Christian era","n","m"],["संवत्","year of the Vikram era","n","m"],
    ["दिन","day","n","m"],["हफ़्ता","week","n","m"],["महीना","month","n","m"],["तारीख़","date","n","f"],["जन्मदिन","birthday","n","m"],["छुट्टी","holiday, day off","n","f"],
    ["परसों","day before yesterday; day after tomorrow","x"],["दोपहर","midday, afternoon","n","f"],["शाम","evening","n","f"],
    ["बजे","o'clock; at … o'clock","x"],["बजकर","(minutes) past","x"],["मिनट","minute","n","m"],["घंटा","hour","n","m"],["पहली","first (of a date)","a"]
  ].map(([hi, en, c, g]) => Object.assign({hi, en, c}, g ? {g} : {})),
  gloss: {},
  lessons: [
    {id: "days", title: "सोमवार, मंगलवार", desc: "Days of the week, कल and परसों", skill: "days", items: days},
    {id: "months", title: "जनवरी, फ़रवरी", desc: "Months, dates and years", skill: "months", items: months},
    {id: "hindu", title: "चैत, बैसाख", desc: "Hindu months, fortnights, seasons, eras", skill: "hindu", items: hindu},
    {id: "time", title: "कितने बजे हैं ?", desc: "Telling the time", skill: "time", items: time},
    {id: "seasons", title: "जाड़ों में, गर्मियों में", desc: "Winter and summer in everyday Hindi", skill: "seasons", items: seasons},
    {id: "build", title: "Build sentences", desc: "Tap the words in order", skill: "build", items: build},
    {id: "meaning", title: "What does it mean?", desc: "Read a sentence, pick the translation", skill: "meaning", items: mean}
  ],
  test: {vocab: 5, days: 3, months: 4, hindu: 3, time: 5, seasons: 2, build: 2, meaning: 1},
  _grammar: [
    {id: "ax-days", title: "Days of the week (Appendix 3): masculine, in वार, often dropped in speech (मंगल); गुरुवार or बृहस्पतिवार, रविवार or इतवार; कल and परसों both back and forward, the tense deciding; “on” a day with को"},
    {id: "ax-months", title: "English month names in Hindi, feminine in -ई (जनवरी, फ़रवरी, मई, जुलाई), the rest masculine; dates with पहली then plain numbers (पंद्रह मई), “on” with को; years after सन् in hundreds, from 2000 with हज़ार"},
    {id: "ax-hindu-calendar", title: "The Hindu calendar: lunar months (चैत … फागुन, all masculine), each with a bright शुक्ल पक्ष and a dark कृष्ण पक्ष or बदी; six seasons of two months (बसंत, ग्रीष्म, वर्षा, शरद, हेमंत, शिशिर); संवत् years 57 or 58 ahead of ईसवी सन्; festivals named by the day (राम नवमी, जन्माष्टमी)"},
    {id: "ax-time", title: "The time: एक बजा है, from two बजे हैं, कितने बजे हैं ?; “at” with बजे; सवा, साढ़े, पौने with the hour, डेढ़ बजा and ढाई बजे; minutes past with बजकर, to with बजने में; से … तक"},
    {id: "ax-seasons", title: "जाड़ा, सर्दी “winter, cold” and गर्मी “summer, heat”: plural for the season (जाड़ों में, गर्मियों में), singular with another noun (गर्मी की छुट्टियाँ)"}
  ]
};

writeUnit(20, unit, {forms, fake, later, few: ["mt:3", "mt:4", "hc:6", "ss:2"]});
