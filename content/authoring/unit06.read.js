"use strict";
// Unit 6: reading passages and their questions. Every sentence is composed for the app from forms taught by the end of
// Unit 6. Questions ask about the people and the situation, mostly by putting two lines together; every wrong choice is
// contradicted by a line its explanation names. `say` is the one or two passage lines that answer the question: they are
// highlighted, read aloud and aligned after the answer. A passage's first three questions stand alone (the unit test may
// take just those), and no explanation gives away a later answer.
const {ask} = require("../../tools/author");

const passages = {
  munna: {title: "Pinki and Munna", hi: [
    "पिंकी मुन्ना की बड़ी बहिन है ।",
    "पिंकी बारह साल की है और मुन्ना सात साल का ।",
    "पिंकी सुबह छह बजे उठती है, लेकिन मुन्ना आठ बजे तक सोता है ।",
    "मुन्ना को स्कूल बिलकुल पसंद नहीं है ।",
    "वह बहुत शरारत करता है, लेकिन पिंकी उस से कभी नाराज़ नहीं होती ।",
    "स्कूल के बाद मुन्ना अपने कुत्ते के साथ खेलता है ।",
    "रात को मुन्ना पिंकी के साथ हिन्दी पढ़ता है ।",
    "फिर दोनों जल्दी सोते हैं ।"]},
  suhas: {title: "Suhas and Asha", hi: [
    "सुहास और आशा लखनऊ में रहते हैं ।",
    "सुहास एक छोटे स्कूल में अध्यापक है और आशा डाकघर में काम करती है ।",
    "सुहास का स्कूल घर के पास है ।",
    "वह हमेशा अपनी साइकिल पर स्कूल जाता है ।",
    "डाकघर स्टेशन के सामने है और आशा अपनी गाड़ी से वहाँ जाती है ।",
    "आशा को अपना काम बहुत पसंद है ।",
    "सुहास को अपना काम पसंद नहीं है, क्योंकि उसके विद्यार्थी बहुत शरारत करते हैं ।",
    "शुक्रवार को वे अक्सर अपने दोस्तों के साथ गपशप करते हैं ।"]}
};
// the evidence: one passage line, or two joined in passage order
const ev = (p, lines, en) => ({say: lines.map(i => passages[p].hi[i]).join(" "), en});

const items = [
  // ---- Pinki and Munna
  ask("rd:0", "munna", "Who is older, and by how many years?", "Pinki, by five years", [
    ["Munna, by five years", "पिंकी मुन्ना की बड़ी बहिन है means Pinki is Munna's elder sister."],
    ["Pinki, by seven years", "सात, “seven”, is Munna's age. Pinki is बारह, “twelve”."],
    ["Pinki, by twelve years", "बारह, “twelve”, is Pinki's own age. Munna is सात, “seven”."],
    ["Munna, by seven years", "Munna is the younger: Pinki is his बड़ी बहिन, “elder sister”."],
    ["They are the same age", "पिंकी बारह साल की है और मुन्ना सात साल का gives two different ages."]
  ], "X साल का means “X years old”, with का agreeing with the person: की for Pinki, का for Munna. Twelve less seven is five.",
  ev("munna", [0, 1], "Pinki[0] is[5] Munna's[1+2] elder[3] sister[4]. Pinki[6] is[10] twelve[7] {years old}[8+9] and[11] Munna[12] seven[13] {years old}[14+15].")),

  ask("rd:1", "munna", "What happens in the mornings?", "Pinki gets up at six, but Munna sleeps until eight", [
    ["Munna gets up at six, but Pinki sleeps until eight", "Each name comes before its own verb: पिंकी … उठती है, मुन्ना … सोता है."],
    ["Both get up at six", "लेकिन turns to Munna, who आठ बजे तक सोता है, “sleeps until eight o'clock”."],
    ["Both sleep until eight", "पिंकी सुबह छह बजे उठती है — Pinki is up at six."],
    ["Pinki gets up at six and Munna at seven", "सात, “seven”, is Munna's age. He sleeps आठ बजे तक, “until eight o'clock”."],
    ["Pinki gets up at eight, and Munna at six", "छह बजे goes with Pinki and आठ बजे with Munna."]
  ], "उठती है is “gets up”, with -ती for Pinki. तक means “until”, so आठ बजे तक सोता है is “sleeps until eight o'clock”.",
  ev("munna", [2], "Pinki[0] {gets up}[4+5] {in the morning}[1] at six[2] o'clock[3], but[6] Munna[7] sleeps[11+12] until[10] eight[8] o'clock[9].")),

  ask("rd:2", "munna", "Which of these is true?", "Munna is very naughty, but Pinki never gets angry with him", [
    ["Munna is very naughty, and Pinki is often angry with him", "कभी with नहीं means “never”: कभी नाराज़ नहीं होती."],
    ["Munna is very naughty, and Pinki is sometimes angry with him", "कभी on its own can be “sometimes”, but with नहीं it means “never”."],
    ["Pinki is very naughty, but Munna never gets angry with her", "वह follows a sentence about Munna, and करता has the masculine -ता, so the naughty one is Munna."],
    ["Munna is quiet, and Pinki is never angry with him", "बहुत शरारत करता है means “gets up to a lot of mischief”."],
    ["Pinki is very naughty, and Munna is often angry with her", "करता has the masculine -ता, so the naughty one is Munna, and कभी … नहीं means “never”."]
  ], "शरारत करना means “to get up to mischief”, and करता is masculine, so वह is Munna. कभी … नहीं means “never”. Pinki is the one who never gets angry, and होती has the feminine -ती.",
  ev("munna", [4], "He[0] {gets up to}[3+4] {a lot of}[1] mischief[2], but[5] Pinki[6] never[9+11] gets[12] angry[10] with[8] him[7].")),

  ask("rd:3", "munna", "Who does Munna spend time with after school, and at night?", "His dog after school, and Pinki at night", [
    ["Pinki after school, and his dog at night", "स्कूल के बाद he plays with अपने कुत्ते, “his dog”. रात को, “at night”, he is with Pinki."],
    ["His dog after school, and at night as well", "रात को मुन्ना पिंकी के साथ हिन्दी पढ़ता है — at night he studies with Pinki."],
    ["Pinki after school, and at night as well", "स्कूल के बाद he plays with अपने कुत्ते, “his own dog”."],
    ["His friends after school, and Pinki at night", "The sentence says अपने कुत्ते के साथ, “with his own dog”."],
    ["His dog after school, and his mother at night", "रात को he is with पिंकी, “Pinki”."]
  ], "के बाद means “after” and के साथ “with”. The noun before them is oblique, so कुत्ता becomes कुत्ते, and अपने agrees with it.",
  ev("munna", [5, 6], "After[1+2] school[0] Munna[3] plays[8+9] with[6+7] his[4] dog[5]. {At night}[10+11] Munna[12] studies[17+18] Hindi[16] with[14+15] Pinki[13].")),

  // ---- Suhas and Asha
  ask("rd:4", "suhas", "What do Suhas and Asha do?", "He is a teacher, and she works at the post office", [
    ["She is a teacher, and he works at the post office", "Each name comes first in its half: सुहास … अध्यापक है, आशा डाकघर में काम करती है."],
    ["Both are teachers", "आशा डाकघर में काम करती है — Asha works at the post office."],
    ["Both work at the post office", "सुहास … अध्यापक है — Suhas is a teacher."],
    ["He is a student at a small school, and she works at the post office", "अध्यापक means “teacher”, not विद्यार्थी, “student”."],
    ["He is a teacher, and she works at the station", "आशा डाकघर में काम करती है — she works at the post office."]
  ], "अध्यापक means “teacher”. काम करती है is “works”, with -ती for Asha. छोटे is the oblique of छोटा, because स्कूल is followed by में.",
  ev("suhas", [0, 1], "Suhas[0] and[1] Asha[2] live[5+6] in[4] Lucknow[3]. Suhas[7] is[13] a[8] teacher[12] in[11] a small[9] school[10] and[14] Asha[15] works[18+19+20] at[17] {the post office}[16].")),

  ask("rd:5", "suhas", "How do they get to work?", "He goes by bicycle, and she goes by car", [
    ["He goes by car, and she goes by bicycle", "वह हमेशा अपनी साइकिल पर स्कूल जाता है is Suhas: जाता is masculine, and his work is the school."],
    ["Both go by bicycle", "आशा अपनी गाड़ी से वहाँ जाती है — Asha goes by car."],
    ["Both go by car", "Suhas हमेशा, “always”, goes अपनी साइकिल पर, “on his bicycle”."],
    ["He walks, because his school is near home", "His school is near home, but हमेशा अपनी साइकिल पर स्कूल जाता है — he always cycles."],
    ["He goes by bicycle, and she walks to the station", "आशा अपनी गाड़ी से वहाँ जाती है — she goes there by car."]
  ], "साइकिल पर means “on a bicycle” and गाड़ी से “by car”. अपनी agrees with साइकिल and गाड़ी, which are feminine.",
  ev("suhas", [3, 4], "He[0] always[1] goes[6+7] {to school}[5] on[4] his[2] bicycle[3]. {The post office}[8] is[12] opposite[10+11] the station[9] and[13] Asha[14] goes[19+20] there[18] by[17] her[15] car[16].")),

  ask("rd:6", "suhas", "How do they feel about their work?", "Asha likes hers very much, but Suhas doesn't like his", [
    ["Suhas likes his very much, but Asha doesn't like hers", "It is the other way round: आशा को अपना काम बहुत पसंद है, and सुहास को … पसंद नहीं है."],
    ["They both like their work", "सुहास को अपना काम पसंद नहीं है — Suhas does not."],
    ["Neither of them likes their work", "आशा को अपना काम बहुत पसंद है — Asha likes hers very much."],
    ["Asha doesn't like hers, because people at the post office are naughty", "The naughty ones are उसके विद्यार्थी, Suhas's students. Asha likes her work बहुत, “very much”."],
    ["Suhas likes his, because his students are clever", "नहीं makes it negative: सुहास को अपना काम पसंद नहीं है, and his students बहुत शरारत करते हैं."]
  ], "With पसंद the person takes को, and अपना means the person's own. क्योंकि gives Suhas's reason: his students get up to a lot of mischief.",
  ev("suhas", [5, 6], "Asha[0+1] likes[5+6] her[2] work[3] {very much}[4]. Suhas[7+8] {does not like}[11+12+13] his[9] work[10], because[14] his[15] students[16] {get up to}[19+20] {a lot of}[17] mischief[18].")),

  ask("rd:7", "suhas", "What do Suhas and Asha often do on Fridays?", "Chat with their friends", [
    ["Chat with Suhas's students", "The sentence says अपने दोस्तों के साथ, “with their own friends”."],
    ["Stay at home on their own", "के साथ means “with”: they are with अपने दोस्तों, “their friends”."],
    ["Chat with their friends, but only rarely", "अक्सर means “often”, not “rarely”."],
    ["Never see their friends", "There is no नहीं — अक्सर … गपशप करते हैं, “often chat”."]
  ], "शुक्रवार को means “on Friday”. गपशप करते हैं is “chat”, with the plural -ते for the two of them.",
  {...ev("suhas", [7], "{On Fridays}[0+1] they[2] often[3] chat[8+9+10] with[6+7] their[4] friends[5]."), few: true})
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
