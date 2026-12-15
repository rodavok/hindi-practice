"use strict";
// Appendix C (unit 21, book p. 260, Appendix 4): kinship terms. Open from the start, so every sentence keeps to the
// grammar of Units 1–5 (possession with का, honorific plural, comparison with से) plus the kin words. The family tree on
// p. 260 is drawn from a married man's point of view, so in-laws are his wife's family. Every sentence is composed for the app.
const {gap, meaning, mc, tiles, writeUnit} = require("../../tools/author");

const forms = {
  "दादा":"dādā","नाना":"nānā","नानी":"nānī","बुआ":"buā","फूफा":"phūphā","ताऊ":"tāū","ताई":"tāī","चाची":"cācī","मामा":"māmā","मामी":"māmī",
  "मौसी":"mausī","मौसा":"mausā","ससुर":"sasur","सास":"sās","बहनोई":"bahnoī","भाभी":"bhābhī","साला":"sālā","साले":"sāle","सलहज":"salhaj",
  "साली":"sālī","साढ़ू":"sāṛhū","भाँजा":"bhā̃jā","भाँजी":"bhā̃jī","भतीजा":"bhatījā","भतीजी":"bhatījī","बहू":"bahū","दामाद":"dāmād",
  "पोता":"potā","पोती":"potī","नाता":"nātā","नातिन":"nātin","चचेरा":"cacerā","चचेरी":"cacerī","चचेरे":"cacere","ममेरा":"mamerā",
  "ममेरी":"mamerī","ममेरे":"mamere","सगा":"sagā","सगी":"sagī","सगे":"sage","स्वयं":"svayam","बेटे":"beṭe"
};
// Deliberately invalid forms (Hard level pads sentence building with these): none is a real word.
const fake = {
  "मामाएँ":"māmāẽ","चाचाएँ":"cācāẽ","भतीजाएँ":"bhatījāẽ","सासा":"sāsā","ससुरें":"sasurẽ","नानीयाँ":"nānīyā̃","पोतीयाँ":"potīyā̃",
  "सगाओं":"sagāõ","दामादा":"dāmādā","बहूएँ":"bahūẽ","सलहजा":"salhajā"
};

const FATHER = "On the father's side, his elder brother is ताऊ, his younger brother चाचा and his sister बुआ. Their husbands and wives are ताई, चाची and फूफा.";
const MOTHER = "On the mother's side, her brother is मामा and her sister मौसी. Their wives and husbands are मामी and मौसा. Her parents are नाना and नानी.";
const OWN = "A brother's wife is भाभी and a sister's husband बहनोई.";
const COUSIN = "A cousin through the father's brother is चचेरा भाई or चचेरी बहिन, and through the mother's brother ममेरा भाई or ममेरी बहिन. A real brother or sister, with the same parents, is सगा भाई or सगी बहिन. These words agree like any -ा adjective.";
const INLAW = "A man's wife's parents are his ससुर and सास, her brother his साला and her sister his साली. The wife of the साला is सलहज, and the husband of the साली is साढ़ू.";
const DOWN = "A brother's children are भतीजा and भतीजी, a sister's children भाँजा and भाँजी. A son's wife is बहू and a daughter's husband दामाद.";
const GRAND = "A son's children are पोता and पोती, and a daughter's children नाता and नातिन.";
const RESP = "An older relative is spoken of with respect, so the verb is the plural हैं.";

const father = [
  gap("fa:0", "मेरे पिता जी के छोटे भाई मेरे ___ हैं ।", "My[0] father's[1+3] younger[4] brother[5] is[8] my[6] uncle[7].", "चाचा", [
    ["ताऊ", "ताऊ is the father's elder brother."], ["मामा", "मामा is the mother's brother."], ["फूफा", "फूफा is the husband of the father's sister."],
    ["मौसा", "मौसा is the husband of the mother's sister."], ["ससुर", "ससुर is a wife's or husband's father."]], `${FATHER} ${RESP}`),
  gap("fa:1", "मेरे पिता जी के बड़े भाई मेरे ___ हैं ।", "My[0] father's[1+3] elder[4] brother[5] is[8] my[6] uncle[7].", "ताऊ", [
    ["चाचा", "चाचा is the father's younger brother."], ["मामा", "मामा is the mother's brother."], ["दादा", "दादा is the father's father."],
    ["फूफा", "फूफा is the husband of the father's sister."], ["मौसा", "मौसा is the husband of the mother's sister."]], FATHER),
  gap("fa:2", "मेरे पिता जी की बहिन मेरी ___ हैं ।", "My[0] father's[1+3] sister[4] is[7] my[5] aunt[6].", "बुआ", [
    ["मौसी", "मौसी is the mother's sister."], ["चाची", "चाची is the wife of the father's younger brother."], ["ताई", "ताई is the wife of the father's elder brother."],
    ["मामी", "मामी is the wife of the mother's brother."], ["सास", "सास is a wife's or husband's mother."]], FATHER),
  gap("fa:3", "मेरी बुआ के पति मेरे ___ हैं ।", "My[0] {father's sister's}[1+2] husband[3] is[6] my[4] uncle[5].", "फूफा", [
    ["मौसा", "मौसा is the husband of the mother's sister."], ["चाचा", "चाचा is the father's younger brother."], ["ताऊ", "ताऊ is the father's elder brother."],
    ["मामा", "मामा is the mother's brother."], ["ससुर", "ससुर is a wife's or husband's father."]], FATHER),
  mc("fa:4", "Who is your ताई?", "Your father's elder brother's wife", [
    ["Your father's younger brother's wife", "She is चाची."], ["Your father's sister", "She is बुआ."], ["Your mother's brother's wife", "She is मामी."],
    ["Your mother's sister", "She is मौसी."], ["Your wife's mother", "She is सास."]], FATHER),
  mc("fa:5", "Who are your दादा and दादी?", "Your father's father and mother", [
    ["Your mother's father and mother", "They are नाना and नानी."], ["Your wife's father and mother", "They are ससुर and सास."], ["Your father's elder brother and his wife", "They are ताऊ and ताई."],
    ["Your son's son and daughter", "They are पोता and पोती."], ["Your elder brother and his wife", "They are भाई and भाभी."]],
    "दादा and दादी are the father's parents, नाना and नानी the mother's."),
  meaning("fa:6", "मेरी चाची दिल्ली में हैं ।", "My aunt, my father's younger brother's wife, is in Delhi.", [
    ["My aunt, my mother's sister, is in Delhi.", "The mother's sister is मौसी."], ["My aunt, my father's sister, is in Delhi.", "The father's sister is बुआ."],
    ["My aunt, my mother's brother's wife, is in Delhi.", "The mother's brother's wife is मामी."], ["My uncle, my father's younger brother, is in Delhi.", "चाची is feminine. He would be चाचा."],
    ["My aunt, my father's elder brother's wife, is in Delhi.", "The father's elder brother's wife is ताई."]], `${FATHER} ${RESP}`)
];

const mother = [
  gap("mo:0", "मेरी माँ के भाई मेरे ___ हैं ।", "My[0] mother's[1+2] brother[3] is[6] my[4] uncle[5].", "मामा", [
    ["चाचा", "चाचा is the father's younger brother."], ["ताऊ", "ताऊ is the father's elder brother."], ["मौसा", "मौसा is the husband of the mother's sister."],
    ["फूफा", "फूफा is the husband of the father's sister."], ["नाना", "नाना is the mother's father."]], `${MOTHER} ${RESP}`),
  gap("mo:1", "मेरी माँ की बहिन मेरी ___ हैं ।", "My[0] mother's[1+2] sister[3] is[6] my[4] aunt[5].", "मौसी", [
    ["बुआ", "बुआ is the father's sister."], ["मामी", "मामी is the wife of the mother's brother."], ["चाची", "चाची is the wife of the father's younger brother."],
    ["ताई", "ताई is the wife of the father's elder brother."], ["नानी", "नानी is the mother's mother."]], MOTHER),
  gap("mo:2", "मेरी मौसी के पति मेरे ___ हैं ।", "My[0] {mother's sister's}[1+2] husband[3] is[6] my[4] uncle[5].", "मौसा", [
    ["फूफा", "फूफा is the husband of the father's sister."], ["मामा", "मामा is the mother's brother."], ["चाचा", "चाचा is the father's younger brother."],
    ["ताऊ", "ताऊ is the father's elder brother."], ["ससुर", "ससुर is a wife's or husband's father."]], MOTHER),
  gap("mo:3", "मेरी माँ के पिता जी मेरे ___ हैं ।", "My[0] mother's[1+2] father[3+4] is[7] my[5] grandfather[6].", "नाना", [
    ["दादा", "दादा is the father's father."], ["ससुर", "ससुर is a wife's or husband's father."], ["मामा", "मामा is the mother's brother."],
    ["ताऊ", "ताऊ is the father's elder brother."], ["चाचा", "चाचा is the father's younger brother."]], MOTHER),
  gap("mo:4", "मेरे मामा की पत्नी मेरी ___ हैं ।", "My[0] {mother's brother's}[1+2] wife[3] is[6] my[4] aunt[5].", "मामी", [
    ["मौसी", "मौसी is the mother's sister."], ["चाची", "चाची is the wife of the father's younger brother."], ["ताई", "ताई is the wife of the father's elder brother."],
    ["बुआ", "बुआ is the father's sister."], ["सास", "सास is a wife's or husband's mother."]], MOTHER),
  mc("mo:5", "Who is your नानी?", "Your mother's mother", [
    ["Your father's mother", "She is दादी."], ["Your wife's mother", "She is सास."], ["Your mother's sister", "She is मौसी."],
    ["Your daughter's daughter", "She is नातिन."], ["Your son's daughter", "She is पोती."]], MOTHER),
  meaning("mo:6", "मेरे मामा मेरी माँ से बड़े हैं ।", "My mother's brother is older than my mother.", [
    ["My mother is older than her brother.", "से marks the one compared with, so the मामा is the older."], ["My father's younger brother is older than my mother.", "The father's younger brother is चाचा."],
    ["My mother's sister is older than my mother.", "The mother's sister is मौसी."], ["My mother's brother is younger than my mother.", "बड़े is “bigger, older”."],
    ["My mother's father is older than my mother.", "The mother's father is नाना."]], `मामा is the mother's brother. ${RESP}`)
];

const siblings = [
  gap("sb:0", "मेरे भाई की पत्नी मेरी ___ हैं ।", "My[0] brother's[1+2] wife[3] is[6] my[4] sister-in-law[5].", "भाभी", [
    ["बहू", "बहू is a son's wife."], ["सलहज", "सलहज is the wife of a wife's brother."], ["साली", "साली is a wife's sister."],
    ["बहिन", "बहिन is your own sister."], ["चाची", "चाची is the wife of the father's younger brother."]], OWN),
  gap("sb:1", "मेरी बहिन के पति मेरे ___ हैं ।", "My[0] sister's[1+2] husband[3] is[6] my[4] brother-in-law[5].", "बहनोई", [
    ["साला", "साला is a wife's brother."], ["साढ़ू", "साढ़ू is the husband of a wife's sister."], ["दामाद", "दामाद is a daughter's husband."],
    ["भाई", "भाई is your own brother."], ["ससुर", "ससुर is a wife's or husband's father."]], OWN),
  gap("sb:2", "मेरे चाचा का बेटा मेरा ___ भाई है ।", "My[0] {father's brother's}[1+2] son[3] is[7] my[4] cousin[5+6].", "चचेरा", [
    ["ममेरा", "ममेरा भाई is a cousin through the mother's brother."], ["सगा", "सगा भाई is a real brother, with the same parents."], ["चचेरी", "चचेरी is feminine. भाई is masculine."],
    ["चचेरे", "चचेरे is plural or oblique. There is one भाई."]], COUSIN),
  gap("sb:3", "मेरे मामा की बेटी मेरी ___ बहिन है ।", "My[0] {mother's brother's}[1+2] daughter[3] is[7] my[4] cousin[5+6].", "ममेरी", [
    ["चचेरी", "चचेरी बहिन is a cousin through the father's brother."], ["सगी", "सगी बहिन is a real sister, with the same parents."], ["ममेरा", "ममेरा is masculine. बहिन is feminine."],
    ["ममेरे", "ममेरे is masculine plural or oblique. बहिन is feminine."]], COUSIN),
  mc("sb:4", "What is a सगा भाई?", "A real brother, with the same parents", [
    ["A cousin through the father's brother", "That is चचेरा भाई."], ["A cousin through the mother's brother", "That is ममेरा भाई."], ["A sister's husband", "That is बहनोई."],
    ["An elder brother", "That is बड़ा भाई."], ["A wife's brother", "That is साला."]], COUSIN),
  meaning("sb:5", "राज मेरा ममेरा भाई है ।", "Raj is my cousin, my mother's brother's son.", [
    ["Raj is my cousin, my father's brother's son.", "That would be चचेरा भाई."], ["Raj is my real brother.", "That would be सगा भाई."], ["Raj is my brother-in-law.", "A sister's husband is बहनोई, a wife's brother साला."],
    ["Raj is my mother's brother.", "That would be मामा."], ["Raj is my nephew.", "A nephew is भतीजा or भाँजा."]], COUSIN)
];

const inlaws = [
  gap("il:0", "मेरी पत्नी के पिता जी मेरे ___ हैं ।", "My[0] wife's[1+2] father[3+4] is[7] my[5] father-in-law[6].", "ससुर", [
    ["दादा", "दादा is the father's father."], ["नाना", "नाना is the mother's father."], ["साला", "साला is a wife's brother."],
    ["मामा", "मामा is the mother's brother."], ["फूफा", "फूफा is the husband of the father's sister."]], INLAW),
  gap("il:1", "मेरी पत्नी की माँ मेरी ___ हैं ।", "My[0] wife's[1+2] mother[3] is[6] my[4] mother-in-law[5].", "सास", [
    ["दादी", "दादी is the father's mother."], ["नानी", "नानी is the mother's mother."], ["साली", "साली is a wife's sister."],
    ["मौसी", "मौसी is the mother's sister."], ["बुआ", "बुआ is the father's sister."]], INLAW),
  gap("il:2", "मेरी पत्नी का भाई मेरा ___ है ।", "My[0] wife's[1+2] brother[3] is[6] my[4] brother-in-law[5].", "साला", [
    ["बहनोई", "बहनोई is a sister's husband."], ["साढ़ू", "साढ़ू is the husband of a wife's sister."], ["ससुर", "ससुर is a wife's father."],
    ["भतीजा", "भतीजा is a brother's son."], ["दामाद", "दामाद is a daughter's husband."]], INLAW),
  gap("il:3", "मेरी पत्नी की बहिन मेरी ___ है ।", "My[0] wife's[1+2] sister[3] is[6] my[4] sister-in-law[5].", "साली", [
    ["सलहज", "सलहज is the wife of a wife's brother."], ["भाभी", "भाभी is a brother's wife."], ["सास", "सास is a wife's mother."],
    ["बहू", "बहू is a son's wife."], ["भाँजी", "भाँजी is a sister's daughter."]], INLAW),
  mc("il:4", "Who is a man's साढ़ू?", "His wife's sister's husband", [
    ["His wife's brother", "He is साला."], ["His sister's husband", "He is बहनोई."], ["His wife's brother's wife", "She is सलहज."],
    ["His daughter's husband", "He is दामाद."], ["His wife's father", "He is ससुर."]], INLAW),
  gap("il:5", "मेरे साले की पत्नी मेरी ___ है ।", "My[0] {wife's brother's}[1+2] wife[3] is[6] my[4] sister-in-law[5].", "सलहज", [
    ["साली", "साली is a wife's sister."], ["भाभी", "भाभी is your own brother's wife."], ["सास", "सास is a wife's mother."],
    ["बहू", "बहू is a son's wife."], ["मामी", "मामी is the wife of the mother's brother."]], `${INLAW} Before की, साला takes its oblique form, साले.`),
  mc("il:6", "Why take care with the word साला?", "It is also used as a term of abuse", [
    ["It is very formal", "साला is an everyday word."], ["It means a sister's husband", "A sister's husband is बहनोई."], ["It is feminine", "साला is masculine. The feminine साली is a wife's sister."],
    ["It is used only in letters", "साला is an everyday word."], ["It is used only by women", "In the book's family tree it is a man's wife's brother."]],
    "साला is a wife's brother, but it is also a common insult, so take care with it.")
];

const younger = [
  gap("yg:0", "मेरे भाई का बेटा मेरा ___ है ।", "My[0] brother's[1+2] son[3] is[6] my[4] nephew[5].", "भतीजा", [
    ["भाँजा", "भाँजा is a sister's son."], ["पोता", "पोता is a son's son."], ["नाता", "नाता is a daughter's son."],
    ["बेटा", "बेटा is your own son."], ["दामाद", "दामाद is a daughter's husband."]], DOWN),
  gap("yg:1", "मेरी बहिन की बेटी मेरी ___ है ।", "My[0] sister's[1+2] daughter[3] is[6] my[4] niece[5].", "भाँजी", [
    ["भतीजी", "भतीजी is a brother's daughter."], ["पोती", "पोती is a son's daughter."], ["नातिन", "नातिन is a daughter's daughter."],
    ["बहू", "बहू is a son's wife."], ["साली", "साली is a wife's sister."]], DOWN),
  gap("yg:2", "मेरे बेटे की पत्नी मेरी ___ है ।", "My[0] son's[1+2] wife[3] is[6] my[4] daughter-in-law[5].", "बहू", [
    ["भाभी", "भाभी is a brother's wife."], ["सलहज", "सलहज is the wife of a wife's brother."], ["साली", "साली is a wife's sister."],
    ["पोती", "पोती is a son's daughter."], ["बेटी", "बेटी is your own daughter."]], `${DOWN} Before की, बेटा takes its oblique form, बेटे.`),
  gap("yg:3", "मेरी बेटी के पति मेरे ___ हैं ।", "My[0] daughter's[1+2] husband[3] is[6] my[4] son-in-law[5].", "दामाद", [
    ["बहनोई", "बहनोई is a sister's husband."], ["साला", "साला is a wife's brother."], ["भतीजा", "भतीजा is a brother's son."],
    ["ससुर", "ससुर is a wife's or husband's father."], ["बेटा", "बेटा is your own son."]], `${DOWN} A दामाद is treated with respect, so हैं.`),
  gap("yg:4", "मेरे बेटे की बेटी मेरी ___ है ।", "My[0] son's[1+2] daughter[3] is[6] my[4] granddaughter[5].", "पोती", [
    ["नातिन", "नातिन is a daughter's daughter."], ["भतीजी", "भतीजी is a brother's daughter."], ["भाँजी", "भाँजी is a sister's daughter."],
    ["बहू", "बहू is a son's wife."], ["पोता", "पोता is masculine, a son's son."]], GRAND),
  gap("yg:5", "मेरी बेटी का बेटा मेरा ___ है ।", "My[0] daughter's[1+2] son[3] is[6] my[4] grandson[5].", "नाता", [
    ["पोता", "पोता is a son's son."], ["भतीजा", "भतीजा is a brother's son."], ["भाँजा", "भाँजा is a sister's son."],
    ["दामाद", "दामाद is a daughter's husband."], ["नातिन", "नातिन is feminine, a daughter's daughter."]], GRAND),
  meaning("yg:6", "मेरी पोती की उम्र पाँच साल है ।", "My granddaughter, my son's daughter, is five.", [
    ["My grandson, my son's son, is five.", "पोती is feminine. A son's son is पोता."], ["My granddaughter, my daughter's daughter, is five.", "A daughter's daughter is नातिन."],
    ["My niece, my brother's daughter, is five.", "A brother's daughter is भतीजी."], ["My granddaughter, my son's daughter, is fifteen.", "Fifteen is पंद्रह."],
    ["My daughter-in-law is five.", "A son's wife is बहू."]], GRAND)
];

const build = [
  tiles("tl:0", "Sita[0] is[4] my[1] real[2] sister[3].", ["सीता","मेरी","सगी","बहिन","है"], [
    ["सगा", "बहिन is feminine, so सगी."], ["चचेरी", "चचेरी बहिन is a cousin."]], {alt: [["मेरी","सगी","बहिन","सीता","है"]], why: COUSIN}),
  tiles("tl:1", "My[0] {mother's brother}[1] is[4] in[3] Delhi[2].", ["मेरे","मामा","दिल्ली","में","हैं"], [
    ["मेरी", "मामा is masculine, so मेरे."], ["चाचा", "चाचा is the father's younger brother."]], {alt: [["दिल्ली","में","मेरे","मामा","हैं"]], why: `${MOTHER} ${RESP}`}),
  tiles("tl:2", "Raj[0] is[4] my[1] cousin[2+3], my father's brother's son.", ["राज","मेरा","चचेरा","भाई","है"], [
    ["ममेरा", "ममेरा भाई is the son of the mother's brother."], ["चचेरी", "भाई is masculine, so चचेरा."]], {alt: [["मेरा","चचेरा","भाई","राज","है"]], why: COUSIN}),
  tiles("tl:3", "My[0] daughter-in-law[1] is[4] very[2] clever[3].", ["मेरी","बहू","बहुत","होशियार","है"], [
    ["भाभी", "भाभी is a brother's wife."], ["मेरा", "बहू is feminine, so मेरी."]], {why: DOWN}),
  tiles("tl:4", "{My mother's father}[0+1] and[2] mother[3+4] are[7] in[6] Varanasi[5].", ["नाना","जी","और","नानी","जी","वाराणसी","में","हैं"], [
    ["दादा", "दादा is the father's father."], ["है", "There are two of them, so हैं."]],
    {alt: [["नानी","जी","और","नाना","जी","वाराणसी","में","हैं"], ["वाराणसी","में","नाना","जी","और","नानी","जी","हैं"], ["वाराणसी","में","नानी","जी","और","नाना","जी","हैं"]], why: MOTHER})
];

const mean = [
  meaning("mn:0", "सीता मेरी भाँजी है और प्रकाश मेरा भतीजा ।", "Sita is my sister's daughter and Prakash my brother's son.", [
    ["Sita is my brother's daughter and Prakash my sister's son.", "भाँजी is a sister's daughter and भतीजा a brother's son."], ["Sita is my granddaughter and Prakash my grandson.", "Grandchildren are पोती, पोता, नातिन, नाता."],
    ["Sita is my daughter-in-law and Prakash my son-in-law.", "These are बहू and दामाद."], ["Sita is my sister and Prakash my brother.", "These would be बहिन and भाई."],
    ["Sita is my sister's daughter and Prakash my sister's son.", "A sister's son is भाँजा. भतीजा is a brother's son."]], DOWN),
  meaning("mn:1", "मेरे ससुर जी बहुत होशियार हैं ।", "My father-in-law is very clever.", [
    ["My grandfather is very clever.", "A grandfather is दादा or नाना."], ["My mother-in-law is very clever.", "A mother-in-law is सास."], ["My uncle is very clever.", "An uncle is चाचा, ताऊ, मामा, मौसा or फूफा."],
    ["My brother-in-law is very clever.", "A brother-in-law is साला or बहनोई."], ["My son-in-law is very clever.", "A son-in-law is दामाद."]], `${INLAW} ${RESP}`),
  meaning("mn:2", "मेरी बुआ मेरे पिता जी से छोटी हैं ।", "My father's sister is younger than my father.", [
    ["My father is younger than his sister.", "से marks the one compared with, so the बुआ is the younger."], ["My mother's sister is younger than my father.", "The mother's sister is मौसी."],
    ["My father's sister is older than my father.", "छोटी is “smaller, younger”."], ["My father's younger brother is younger than my father.", "बुआ is feminine, the father's sister."],
    ["My father's sister is younger than my mother.", "मेरे पिता जी is “my father”."]], FATHER),
  meaning("mn:3", "दादी जी और नानी जी दोनों वाराणसी में हैं ।", "My father's mother and my mother's mother are both in Varanasi.", [
    ["My father's father and mother are both in Varanasi.", "The father's father is दादा."], ["My mother's mother and father are both in Varanasi.", "The mother's father is नाना."],
    ["My mother-in-law and my grandmother are both in Varanasi.", "A mother-in-law is सास."], ["My father's mother and my mother's sister are both in Varanasi.", "The mother's sister is मौसी."],
    ["My father's mother and my mother's mother are both in Delhi.", "वाराणसी is Varanasi."]], "दादी is the father's mother and नानी the mother's mother. दोनों is “both”."),
  meaning("mn:4", "मेरी साली का नाम कमला है ।", "My wife's sister is called Kamla.", [
    ["My wife's brother's wife is called Kamla.", "She would be सलहज."], ["My brother's wife is called Kamla.", "She would be भाभी."], ["My wife's mother is called Kamla.", "She would be सास."],
    ["My sister is called Kamla.", "She would be बहिन."], ["My son's wife is called Kamla.", "She would be बहू."]], INLAW),
  mc("mn:5", "In the book's family tree, who is स्वयं?", "You yourself, the person the words are seen from", [
    ["Your wife", "Your wife is पत्नी."], ["Your father", "Your father is पिता."], ["Your eldest son", "A son is बेटा."], ["Your father's father", "He is दादा."]],
    "स्वयं means “oneself”. The tree names each relative as seen from स्वयं, a married man.")
];

const unit = {
  id: "unit21", n: 21, appendix: "C", base: 5,
  title: "Family and relatives", titleHi: "मेरा परिवार",
  scope: "Appendix 4: kinship terms from the book's family tree, seen by a married man — the father's side (दादा, दादी, ताऊ, चाचा, बुआ and their spouses), the mother's side (नाना, नानी, मामा, मौसी and their spouses), brothers- and sisters-in-law (भाभी, बहनोई, साला, साली, सलहज, साढ़ू, ससुर, सास), cousins (चचेरा, ममेरा, सगा), the next generations (भतीजा, भाँजा, बहू, दामाद, पोता, नाता)",
  pages: "book 260 (Appendix 4)",
  skills: {father: "Father's side", mother: "Mother's side", siblings: "Brothers, sisters, cousins", inlaws: "In-laws", younger: "The next generations", meaning: "Reading sentences"},
  vocab: [
    ["दादा","grandfather (father's father)","n","m"],["दादी","grandmother (father's mother)","n","f"],["नाना","grandfather (mother's father)","n","m"],["नानी","grandmother (mother's mother)","n","f"],
    ["ताऊ","uncle (father's elder brother)","n","m"],["ताई","aunt (wife of ताऊ)","n","f"],["चाचा","uncle (father's younger brother)","n","m"],["चाची","aunt (wife of चाचा)","n","f"],
    ["बुआ","aunt (father's sister)","n","f"],["फूफा","uncle (husband of बुआ)","n","m"],["मामा","uncle (mother's brother)","n","m"],["मामी","aunt (wife of मामा)","n","f"],
    ["मौसी","aunt (mother's sister)","n","f"],["मौसा","uncle (husband of मौसी)","n","m"],["पिता","father","n","m"],["माता","mother","n","f"],
    ["ससुर","father-in-law","n","m"],["सास","mother-in-law","n","f"],["भाभी","brother's wife","n","f"],["बहनोई","sister's husband","n","m"],
    ["साला","wife's brother","n","m"],["सलहज","wife of a wife's brother","n","f"],["साली","wife's sister","n","f"],["साढ़ू","husband of a wife's sister","n","m"],
    ["भतीजा","nephew (brother's son)","n","m"],["भतीजी","niece (brother's daughter)","n","f"],["भाँजा","nephew (sister's son)","n","m"],["भाँजी","niece (sister's daughter)","n","f"],
    ["बहू","daughter-in-law","n","f"],["दामाद","son-in-law","n","m"],["पोता","grandson (son's son)","n","m"],["पोती","granddaughter (son's daughter)","n","f"],
    ["नाता","grandson (daughter's son)","n","m"],["नातिन","granddaughter (daughter's daughter)","n","f"],
    ["चचेरा","cousin (through the father's brother)","a"],["ममेरा","cousin (through the mother's brother)","a"],["सगा","real, full (brother or sister)","a"],["स्वयं","oneself","p"]
  ].map(([hi, en, c, g]) => Object.assign({hi, en, c}, g ? {g} : {})),
  gloss: {},
  lessons: [
    {id: "father", title: "दादा, ताऊ, चाचा, बुआ", desc: "The father's side", skill: "father", items: father},
    {id: "mother", title: "नाना, मामा, मौसी", desc: "The mother's side", skill: "mother", items: mother},
    {id: "siblings", title: "भाभी, चचेरा भाई", desc: "Brothers, sisters and cousins", skill: "siblings", items: siblings},
    {id: "inlaws", title: "ससुर, सास, साला", desc: "A man's in-laws", skill: "inlaws", items: inlaws},
    {id: "younger", title: "भतीजा, बहू, पोता", desc: "Nephews, nieces, grandchildren", skill: "younger", items: younger},
    {id: "build", title: "Build sentences", desc: "Tap the words in order", skill: "build", items: build},
    {id: "meaning", title: "What does it mean?", desc: "Read a sentence, pick the translation", skill: "meaning", items: mean}
  ],
  test: {vocab: 5, father: 3, mother: 3, siblings: 3, inlaws: 3, younger: 3, build: 2, meaning: 3},
  _grammar: [
    {id: "ax-kinship", title: "Kinship terms (Appendix 4): separate words for the father's and the mother's side (ताऊ, चाचा, बुआ; मामा, मौसी), for in-laws and for children of sons and daughters; चचेरा, ममेरा, सगा agree like -ा adjectives; elders take the honorific plural"}
  ]
};

writeUnit(21, unit, {forms, fake, few: ["mn:5", "sb:2", "sb:3"]});
