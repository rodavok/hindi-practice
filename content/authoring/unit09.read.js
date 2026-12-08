"use strict";
// Unit 9: reading passages and their questions, composed from forms taught by the end of Unit 9 (the future, the
// presumptive होगा, ही, the infinitive as a noun, X को + infinitive + आना). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  usha: {title: "Usha goes to Banaras", hi: [
    "अगले महीने उषा बनारस जाएगी ।",
    "वहाँ वह विश्वविद्यालय में इतिहास सीखेगी ।",
    "उसका भतीजा वहीं रहता है ।",
    "पहले कुछ दिन वह अपने भतीजे के साथ रहेगी ।",
    "फिर वह विश्वविद्यालय के पास एक कमरा लेगी ।",
    "उषा को तबला बजाना भी आता है ।",
    "उसकी माँ थोड़ी परेशान हैं, क्योंकि बनारस बहुत दूर है ।",
    "लेकिन उषा हर शनिवार को माँ को फ़ोन करेगी ।"]},
  raj: {title: "Where is Raj?", hi: [
    "रात है, लेकिन राज अभी तक घर पर नहीं है ।",
    "उसकी पत्नी सोच रही है कि वह कहाँ होगा ।",
    "शायद वह अभी दफ़्तर में ही होगा, क्योंकि आजकल उसे बहुत काम है ।",
    "या वह अपने दोस्त मोहन के घर पर गाना सुन रहा होगा ।",
    "राज तो बाज़ार में है, और अपनी पत्नी के लिए एक साड़ी ख़रीद रहा है ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- Usha goes to Banaras
  ask("rd:0", "usha", "What will Usha do in Banaras?", "Study history at the university", [
    ["Teach history at the university", "सीखेगी means “will learn”, not teach."],
    ["Study Hindi at the university", "इतिहास means “history”."],
    ["Study history at a school", "विश्वविद्यालय means “university”."],
    ["Study history at the university next year", "अगले महीने उषा बनारस जाएगी — she goes next month."],
    ["She went there last month", "जाएगी is the future, and अगले महीने means “next month”."]
  ], "जाएगी and सीखेगी are the future with -गी for a woman. अगले महीने means “next month”.",
  ev("usha", [0, 1], "{Next month}[0+1] Usha[2] {will go}[4] to Banaras[3].", "There[0] she[1] {will learn}[5] history[4] at[3] the university[2].")),

  ask("rd:1", "usha", "Where will Usha live in Banaras?", "First with her nephew for a few days, then in a room near the university", [
    ["First in a room near the university, then with her nephew", "पहले comes first and फिर, “then”, second: first the nephew, then the room."],
    ["With her nephew the whole time", "फिर वह … एक कमरा लेगी — after a few days she will take a room."],
    ["In a room near the university from the start", "पहले कुछ दिन, “the first few days”, she will stay with her nephew."],
    ["With her mother", "पहले कुछ दिन … भतीजे के साथ, फिर … एक कमरा — no time with her mother."],
    ["First with her nephew, then in a room at the station", "विश्वविद्यालय के पास means “near the university”."]
  ], "पहले कुछ दिन means “the first few days” and फिर “then”. लेगी is the irregular future of लेना.",
  ev("usha", [3, 4], "{The first}[0] few[1] days[2] she[3] {will stay}[8] with[6+7] her[4] nephew[5].", "Then[0] she[1] {will take}[7] a[5] room[6] near[3+4] the university[2].")),

  ask("rd:2", "usha", "Which of these is true of Usha?", "She can already play the tabla", [
    ["She will learn the tabla in Banaras", "आता है is the present: she already knows how to play. In Banaras she will learn इतिहास."],
    ["She cannot play the tabla", "There is no नहीं — उषा को तबला बजाना भी आता है."],
    ["Her nephew plays the tabla", "उषा को … आता है — it is Usha who knows how."],
    ["She will teach the tabla in Banaras", "The passage only says she can play. In Banaras she will learn, सीखेगी, history."]
  ], "X को + infinitive + आता है means “X knows how to …”: उषा को तबला बजाना आता है is “Usha can play the tabla”. भी means “also”.",
  {...ev("usha", [5], "Usha[0+1] {can}[5+6] also[4] play[3] the tabla[2]."), few: true}),

  ask("rd:3", "usha", "Why is Usha's mother worried, and what will Usha do about it?", "Banaras is far away, so Usha will phone her every Saturday", [
    ["Banaras is far away, so Usha will come home every Saturday", "फ़ोन करेगी means “will phone”, not come home."],
    ["Banaras is far away, so Usha's nephew will phone her", "उषा … माँ को फ़ोन करेगी — Usha herself will phone."],
    ["Usha will be alone, so she will phone every day", "हर शनिवार को means “every Saturday”, not every day."],
    ["Banaras is very expensive, so Usha will phone every Saturday", "दूर means “far”: क्योंकि बनारस बहुत दूर है."],
    ["Banaras is far away, so her mother will phone her every Saturday", "It is उषा who will phone, माँ को, “to her mother”."]
  ], "क्योंकि gives the mother's reason. माँ को फ़ोन करना is “to phone Mother”, and हर शनिवार को “every Saturday”.",
  ev("usha", [6, 7], "Her[0] mother[1] is[4] {a little}[2] worried[3], because[5] Banaras[6] is[9] very[7] far[8].", "But[0] Usha[1] {will phone}[7+8] Mother[5+6] every[2] Saturday[3+4].")),

  // ---- Where is Raj?
  ask("rd:4", "raj", "What does Raj's wife think?", "That he must be at the office, or perhaps listening to music at Mohan's", [
    ["That he is certainly at the office", "शायद, “perhaps”, and होगा, “must be”, show she is only guessing."],
    ["That he must be at the market", "The market is where he really is, but she doesn't guess it: she thinks of दफ़्तर and मोहन के घर."],
    ["That he must be at home asleep", "राज अभी तक घर पर नहीं है — he is not at home."],
    ["That he must be at the office, listening to music with Mohan", "या means “or”: the office and Mohan's house are two different guesses."],
    ["That he must be at Mohan's because he has a lot of work", "The work, बहुत काम, is the reason for her first guess, the office."]
  ], "होगा after a place is the presumptive, “must be”, a guess about now. सुन रहा होगा is “must be listening”. या means “or”.",
  ev("raj", [2, 3], "Perhaps[0] he[1] {must be}[6] at[4] the office[3] even now[2+5], because[7] {these days}[8] he[9] has[12] {a lot of}[10] work[11].", "Or[0] he[1] {must be listening}[9+10+11] to music[8] at[7] the house[6] of[5] his[2] friend[3] Mohan[4].")),

  ask("rd:5", "raj", "Where is Raj really, and what is he doing?", "At the market, buying a sari for his wife", [
    ["At the office, working late", "That is only his wife's guess. तो sets the truth against it: राज तो बाज़ार में है."],
    ["At Mohan's house, listening to music", "That is his wife's second guess. राज तो बाज़ार में है."],
    ["At the market, buying a sari for his mother", "अपनी पत्नी के लिए means “for his wife”."],
    ["At the market, buying a sari for himself", "अपनी पत्नी के लिए means “for his wife”."],
    ["At home, asleep", "राज अभी तक घर पर नहीं है — he is not at home."]
  ], "तो after राज sets what Raj is really doing against the guesses. ख़रीद रहा है is “is buying”, and के लिए means “for”.",
  ev("raj", [4], "Raj[0], though[1], is[4] at[3] the market[2], and[5] {is buying}[12+13+14] a[10] sari[11] for[8+9] his[6] wife[7]."))
];

module.exports = {passages, items, test: 3, forms: {"भतीजे": "bhatīje", "रहेगी": "rahegī", "थोड़ी": "thoṛī", "करेगी": "karegī", "ख़रीद": "kharīd"}, fake: {}, later: {}};
