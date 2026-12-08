"use strict";
// Unit 18: reading passages and their questions, composed from forms taught by the end of Unit 18 (participles
// with हुआ as adjectives, -ते ही, बिना with -े, causatives in -वा-). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  tailor: {title: "The tailor", hi: [
    "मेरी बहिन को अपनी शादी के लिए एक नई सलवार क़मीज़ सिलवानी थी ।",
    "वह दर्ज़ी के पास गई, लेकिन दर्ज़ी की दुकान बंद थी ।",
    "दुकान के बाहर एक बूढ़ा आदमी बैठा हुआ था ।",
    "उसने बताया कि दर्ज़ी बीमार है और एक हफ़्ते से घर पर लेटा हुआ है ।",
    "मेरी बहिन ने बिना सोचे अपनी सहेली के दर्ज़ी से क़मीज़ सिलवाई ।",
    "लेकिन घर पहुँचते ही उसने देखा कि क़मीज़ बहुत ढीली है ।"]},
  river: {title: "By the river", hi: [
    "शाम को मैं नदी के किनारे टहल रहा था ।",
    "मैंने पानी में एक डूबता हुआ बच्चा देखा ।",
    "मैं दौड़कर पानी में गया और मैंने बच्चे को बाहर निकाला ।",
    "बच्चा डरा हुआ था और रो रहा था ।",
    "उसकी माँ किनारे पर खड़ी थी और चिल्ला रही थी ।",
    "बच्चे को देखते ही वह हँसने और रोने लगी ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- The tailor
  ask("rd:0", "tailor", "What did the sister need, and what did she find at the tailor's?", "She needed a new salwar kameez made for her wedding, and the shop was shut", [
    ["She needed to sew a new salwar kameez herself, and the shop was shut", "सिलवानी is a causative in -वा-: she needed to have it sewn, by a tailor."],
    ["She needed a new salwar kameez made for a friend's wedding, and the shop was shut", "अपनी शादी के लिए — for her own wedding."],
    ["She needed a new salwar kameez made for her wedding, and the tailor was too busy", "दर्ज़ी की दुकान बंद थी — the shop was shut."],
    ["She needed her old salwar kameez mended, and the shop was shut", "एक नई सलवार क़मीज़ — a new one."],
    ["She needed a new salwar kameez made for her wedding, and the tailor made it at once", "लेकिन … दुकान बंद थी — the shop was shut."]
  ], "को … सिलवानी थी is “had to have sewn”: the infinitive agrees with क़मीज़, feminine. सिलवानी is from सिलवाना, “to have sewn”.",
  ev("tailor", [0, 1], "My[0] sister[1+2] {had to}[12] have[11] a[7] new[8] {salwar kameez}[9+10] made for[5+6] her[3] wedding[4].", "She[0] went[4] to[2+3] the tailor[1], but[5] the tailor's[6+7] shop[8] was[10] shut[9].")),

  ask("rd:1", "tailor", "What did the old man outside the shop say?", "That the tailor was ill and had been lying in bed at home for a week", [
    ["That he himself was the tailor, and he was ill", "उसने बताया कि दर्ज़ी बीमार है — he spoke about the tailor, someone else."],
    ["That the tailor had gone to another town", "घर पर लेटा हुआ है — the tailor was lying at home."],
    ["That the tailor had been ill for a month", "एक हफ़्ते से means “for a week”."],
    ["That the tailor was at home, but quite well", "दर्ज़ी बीमार है — the tailor was ill."],
    ["That the tailor was ill and was sitting outside the shop", "It was the old man who was बैठा हुआ outside. The tailor was लेटा हुआ at home."]
  ], "बैठा हुआ and लेटा हुआ are participles with हुआ, showing a state: “seated”, “lying down”. एक हफ़्ते से is “for a week”, up to now.",
  ev("tailor", [2, 3], "An[3] old[4] man[5] {was sitting}[6+7+8] outside[1+2] the shop[0].", "He[0] said[1] that[2] the tailor[3] was[5] ill[4] and[6] {had been lying}[12+13+14] at[11] home[10] for[9] a[7] week[8].")),

  ask("rd:2", "tailor", "What did the sister do then?", "Without thinking, she had the kameez made by her friend's tailor", [
    ["After thinking it over carefully, she had the kameez made by her friend's tailor", "बिना सोचे means “without thinking”."],
    ["Without thinking, she sewed the kameez herself", "सिलवाई is causative: she had it sewn, दर्ज़ी से, by a tailor."],
    ["Without thinking, she had the kameez made by her friend", "सहेली के दर्ज़ी से — by her friend's tailor."],
    ["She waited a week for her own tailor", "सहेली के दर्ज़ी से … सिलवाई — she went to another tailor."],
    ["Without thinking, she had the kameez made by the old man", "सहेली के दर्ज़ी से — it was her friend's tailor."]
  ], "बिना with the oblique -े form of the verb stem, बिना सोचे, is “without thinking”. With a causative, the person who does the work takes से — दर्ज़ी से.",
  ev("tailor", [4], "Without[3] thinking[4], my[0] sister[1+2] had[11] the kameez[10] made by[9] her[5] friend's[6+7] tailor[8].")),

  ask("rd:3", "tailor", "What did she find, and when?", "As soon as she got home, she saw that the kameez was very loose", [
    ["As soon as she got home, she saw that the kameez was very tight", "ढीली means “loose”."],
    ["A few days later, she saw that the kameez was very loose", "पहुँचते ही means “as soon as she arrived”."],
    ["While still at the shop, she saw that the kameez was very loose", "घर पहुँचते ही — it was on getting home."],
    ["As soon as she got home, she saw that the kameez fitted well", "लेकिन … बहुत ढीली है — it was very loose."],
    ["As soon as she got home, she saw that the salwar was very loose", "It was the क़मीज़ that was loose."]
  ], "-ते ही is “as soon as”: पहुँचते ही, “as soon as she reached”. ढीली is feminine, agreeing with क़मीज़.",
  ev("tailor", [5], "But[0] {as soon as she reached}[2+3] home[1], she[4] saw[5] that[6] the kameez[7] was[10] very[8] loose[9].")),

  // ---- By the river
  ask("rd:4", "river", "Where was the narrator, and what did he see?", "Strolling by the river in the evening, he saw a child drowning", [
    ["Strolling by the river in the evening, he saw a child swimming happily", "डूबता हुआ बच्चा is a drowning child."],
    ["Strolling by the river in the morning, he saw a child drowning", "शाम को means “in the evening”."],
    ["Swimming in the river in the evening, he saw a child drowning", "टहल रहा था — he was strolling, on the bank, किनारे."],
    ["Strolling by the river in the evening, he saw a child who had already drowned", "डूबता हुआ, with -ता, is still going under, not over and done."],
    ["Strolling by the river in the evening, he saw a woman drowning", "एक डूबता हुआ बच्चा — it was a child."]
  ], "डूबता हुआ is the imperfective participle with हुआ, used as an adjective: “drowning”, still going on. नदी के किनारे is “on the bank of the river”.",
  ev("river", [0, 1], "{In the evening}[0+1] I[2] {was strolling}[6+7+8] {along the bank of}[4+5] the river[3].", "I[0] saw[7] a[3] drowning[4+5] child[6] in[2] the water[1].")),

  ask("rd:5", "river", "What did the narrator do, and how was the child?", "He ran into the water and pulled the child out, and the child was frightened and crying", [
    ["He shouted for help from the bank, and the child was frightened and crying", "मैं दौड़कर पानी में गया — he ran into the water himself."],
    ["He ran into the water and pulled the child out, and the child was laughing", "रो रहा था means “was crying”."],
    ["He ran into the water and pulled the child out, and the child was quite calm", "डरा हुआ था — the child was frightened."],
    ["Someone else pulled the child out, and the child was frightened and crying", "मैंने बच्चे को बाहर निकाला — the narrator did."],
    ["He ran into the water, but couldn't get the child out", "बच्चे को बाहर निकाला — he got the child out."]
  ], "डरा हुआ is the perfective participle with हुआ — “frightened”, a state. निकालना is “to take out”, and it is transitive, so the child takes को.",
  ev("river", [2, 3], "I[0] ran[1+4] into[3] the water[2] and[5] pulled[6+10] the child[7+8] out[9].", "The child[0] was[3] frightened[1+2] and[4] {was crying}[5+6+7].")),

  ask("rd:6", "river", "What did the child's mother do?", "She stood on the bank shouting, and as soon as she saw the child she began to laugh and cry", [
    ["She jumped into the water, and as soon as she saw the child she began to laugh and cry", "किनारे पर खड़ी थी — she was standing on the bank."],
    ["She stood quietly on the bank, and as soon as she saw the child she began to laugh and cry", "चिल्ला रही थी — she was shouting."],
    ["She stood on the bank shouting, and as soon as she saw the child she began to laugh", "हँसने और रोने लगी — both laughing and crying."],
    ["She stood on the bank shouting, and long after she saw the child she began to laugh and cry", "देखते ही means “as soon as she saw”."],
    ["She was at home, and as soon as she saw the child she began to laugh and cry", "किनारे पर खड़ी थी — she was there, on the bank."]
  ], "-ते ही is “as soon as”. लगना after the oblique infinitive, हँसने और रोने लगी, is “began to”.",
  ev("river", [4, 5], "His[0] mother[1] {was standing}[4+5] on[3] the bank[2] and[6] {was shouting}[7+8+9].", "{As soon as}[3] she[4] saw[2] the child[0+1], she began[8] to laugh[5] and[6] cry[7]."))
];

module.exports = {passages, items, test: 3, forms: {"सिलवानी": "silvānī", "सिलवाई": "silvāī", "लेटा": "leṭā", "किनारे": "kināre", "टहल": "ṭahal", "डूबता": "ḍūbtā", "निकाला": "nikālā"}, fake: {}, later: {}};
