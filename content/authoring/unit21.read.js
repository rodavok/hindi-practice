"use strict";
// Appendix C (unit 21): reading passages and their questions, composed from Units 1–5 and the appendix's kinship terms.
// See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  raj: {title: "Raj's uncles", hi: [
    "राज के पिता जी के दो भाई हैं ।",
    "बड़े भाई राज के ताऊ हैं और छोटे भाई उसके चाचा ।",
    "चाचा की एक बेटी है, सीता ।",
    "राज की माँ का एक भाई है, मोहन ।",
    "मोहन राज की माँ से दस साल छोटे हैं ।",
    "राज को मोहन बहुत पसंद हैं ।"]},
  photo: {title: "A family photo", hi: [
    "यह मेरी पत्नी के परिवार की तस्वीर है ।",
    "तस्वीर में मेरी सास और मेरे ससुर हैं ।",
    "उनके दो बच्चे हैं, मेरी पत्नी और उसका भाई ।",
    "मेरी पत्नी का भाई मुझ से छोटा है, लेकिन बहुत होशियार है ।",
    "उसकी पत्नी, कमला, भी तस्वीर में है ।",
    "कमला के बेटे का नाम प्रकाश है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Raj's uncles
  ask("rd:0", "raj", "What is Sita to Raj?", "His cousin, the daughter of his father's younger brother", [
    ["His real sister", "चाचा की एक बेटी है, सीता — her father is the चाचा, not Raj's father."],
    ["His cousin, the daughter of his mother's brother", "Sita's father is the चाचा, the father's brother. The mother's brother is मोहन."],
    ["His cousin, the daughter of his father's elder brother", "The elder brother is the ताऊ. Sita's father is the चाचा, the younger."],
    ["His aunt, his father's sister", "Sita is the daughter of the चाचा, a generation younger."],
    ["His niece, his brother's daughter", "Sita's father is Raj's चाचा, not Raj's brother."]
  ], "Sita is the daughter of Raj's चाचा, his father's younger brother, so she is his चचेरी बहिन.",
  ev("raj", [1, 2], "The elder[0] brother[1] is[5] Raj's[2+3] uncle[4], and[6] the younger[7] brother[8] his[9] uncle[10].", "The uncle[0] has[1+4] a[2] daughter[3], Sita[5].")),

  ask("rd:1", "raj", "Who is Mohan to Raj, and how old is he compared with Raj's mother?", "Raj's मामा, ten years younger than her", [
    ["Raj's चाचा, ten years younger than her", "मोहन is राज की माँ का भाई, the mother's brother, a मामा."],
    ["Raj's मामा, ten years older than her", "छोटे is “younger”."],
    ["Raj's मौसा, ten years younger than her", "मौसा is the husband of the mother's sister. Mohan is the mother's brother."],
    ["Raj's मामा, two years younger than her", "दस is ten."],
    ["Raj's ताऊ, ten years older than her", "The ताऊ is the father's elder brother. Mohan is the mother's brother."]
  ], "Mohan is Raj's mother's brother, his मामा. से marks the one compared with, and छोटे is “younger”.",
  ev("raj", [3, 4], "Raj's[0+1] mother[2] has[3+6] a[4] brother[5], Mohan[7].", "Mohan[0] is[8] ten[5] years[6] younger[7] than[4] Raj's[1+2] mother[3].")),

  ask("rd:2", "raj", "Which of Raj's father's two brothers is the elder?", "ताऊ", [
    ["चाचा", "बड़े भाई राज के ताऊ हैं — the elder is the ताऊ."],
    ["मोहन", "मोहन is the brother of Raj's mother, not his father."]
  ], "बड़े भाई, the elder brother, is Raj's ताऊ, and छोटे भाई, the younger, his चाचा.",
  Object.assign(ev("raj", [1], "The elder[0] brother[1] is[5] Raj's[2+3] uncle[4], and[6] the younger[7] brother[8] his[9] uncle[10]."), {few: true})),

  // ---- A family photo
  ask("rd:3", "photo", "What is the wife's brother to the narrator, and is he older or younger?", "His साला, younger than him", [
    ["His बहनोई, younger than him", "बहनोई is a sister's husband. A wife's brother is साला."],
    ["His साला, older than him", "मुझ से छोटा — he is younger than the narrator."],
    ["His साढ़ू, younger than him", "साढ़ू is the husband of a wife's sister."],
    ["His ससुर, older than him", "The ससुर is the wife's father, also in the photo."],
    ["His भाई, younger than him", "He is the wife's brother, not the narrator's own."]
  ], "A man's wife's brother is his साला. मुझ से छोटा is “younger than me”.",
  ev("photo", [3], "My[0] wife's[1+2] brother[3] is[7] younger[6] than[5] me[4], but[8] he is[11] very[9] clever[10].")),

  ask("rd:4", "photo", "What is Kamla to the narrator?", "His सलहज, his wife's brother's wife", [
    ["His साली, his wife's sister", "उसकी पत्नी, कमला — she is the brother's wife."],
    ["His सास, his wife's mother", "The सास is in the photo too, but Kamla is the brother's wife."],
    ["His भाभी, his own brother's wife", "The brother in the photo is the wife's brother."],
    ["His पत्नी, his wife", "उसकी पत्नी — Kamla is the brother's wife."],
    ["His बहू, his son's wife", "उसकी पत्नी — Kamla is the brother's wife."]
  ], "Kamla is उसकी पत्नी, the wife of the narrator's साला, so she is his सलहज.",
  ev("photo", [3, 4], "My[0] wife's[1+2] brother[3] is[7] younger[6] than[5] me[4], but[8] he is[11] very[9] clever[10].", "His[0] wife[1], Kamla[2], is[6] in[5] the photo[4] too[3].")),

  ask("rd:5", "photo", "What is Prakash to the narrator's wife?", "Her nephew, her brother's son", [
    ["Her son", "Prakash is कमला का बेटा, and Kamla is the brother's wife."],
    ["Her brother", "Her brother is in the photo as उसका भाई. Prakash is Kamla's son."],
    ["Her nephew, her sister's son", "Kamla is the wife of her brother, not her sister."],
    ["Her grandson", "Prakash is the son of her brother's wife, one generation down."],
    ["Her father", "Her father is the ससुर in the photo."]
  ], "Prakash is Kamla's son, and Kamla is the wife of the narrator's wife's brother, so Prakash is her भतीजा.",
  ev("photo", [4, 5], "His[0] wife[1], Kamla[2], is[6] in[5] the photo[4] too[3].", "Kamla's[0+1] son's[2+3] name[4] is[6] Prakash[5]."))
];

module.exports = {passages, items};
