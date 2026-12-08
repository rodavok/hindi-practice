"use strict";
// Unit 3: reading passages and their questions, composed from forms taught by the end of Unit 3 (postpositions,
// the oblique, मेरा/तुम्हारा/आपका, “there is”). See unit04.read.js for the conventions.
const {ask, evFor} = require("../../tools/author");

const passages = {
  home: {title: "My home", hi: [
    "मेरा घर छोटा है, लेकिन बहुत हवादार है ।",
    "घर में दो कमरे और एक रसोईघर है ।",
    "बड़े कमरे में मेरा पलंग और एक अलमारी है ।",
    "अलमारी में सिर्फ़ कपड़े हैं ।",
    "छोटे कमरे में एक मेज़ और दो कुरसियाँ हैं ।",
    "मेज़ पर मेरी किताबें और मेरा चश्मा है ।",
    "मेरी पत्नी अभी रसोईघर में है ।"]},
  village: {title: "Far from home", hi: [
    "मेरे पति भारत में हैं, लेकिन मैं लंदन में हूँ ।",
    "वे एक छोटे गाँव में हैं ।",
    "गाँव में सिर्फ़ चार घर हैं, लेकिन वहाँ लोग बहुत ख़ुश हैं ।",
    "लंदन बहुत बड़ा शहर है और यहाँ बहुत-सारे लोग हैं ।",
    "मेरे बच्चे भी यहाँ लंदन में हैं ।"]}
};
const ev = evFor(passages);

const items = [
  // ---- My home
  ask("rd:0", "home", "What is the narrator's home like?", "Small but airy, with two rooms and a kitchen", [
    ["Big and airy, with two rooms and a kitchen", "छोटा means “small”: मेरा घर छोटा है."],
    ["Small and stuffy, with two rooms and a kitchen", "हवादार means “airy”: बहुत हवादार है."],
    ["Small but airy, with three rooms", "दो कमरे is “two rooms”, and the third space is एक रसोईघर, “a kitchen”."],
    ["Small but airy, with two rooms and no kitchen", "घर में … एक रसोईघर है — there is a kitchen."],
    ["Big and stuffy, with one room", "मेरा घर छोटा है, लेकिन बहुत हवादार है, and it has दो कमरे, “two rooms”."]
  ], "घर में … है is “in the house there is …”: the place comes first. With two things the verb agrees with the nearer one, एक रसोईघर, so it is है.",
  ev("home", [0, 1], "My[0] home[1] is[3] small[2], but[4] {it is}[7] very[5] airy[6].", "In[1] the house[0] {there are}[7] two[2] rooms[3] and[4] a[5] kitchen[6].")),

  ask("rd:1", "home", "What is in the cupboard?", "Only clothes", [
    ["Clothes and books", "सिर्फ़ means “only”: अलमारी में सिर्फ़ कपड़े हैं."],
    ["Books and glasses", "अलमारी में सिर्फ़ कपड़े हैं — only clothes are in the cupboard."],
    ["Nothing at all", "कपड़े हैं — there are clothes in it."],
    ["The bed", "पलंग, “bed”, stands beside the cupboard in the big room, not in it. अलमारी में सिर्फ़ कपड़े हैं."],
    ["Clothes and a chair", "सिर्फ़ कपड़े means “only clothes”."]
  ], "अलमारी में means “in the cupboard”, and सिर्फ़ means “only”.",
  ev("home", [3], "In[1] the cupboard[0] {there are}[4] only[2] clothes[3].")),

  ask("rd:2", "home", "Where are the narrator's glasses?", "In the small room, on the table", [
    ["In the big room, on the bed", "The big room has the पलंग, “bed”. चश्मा is मेज़ पर, “on the table”."],
    ["In the big room, on the table", "मेज़, “table”, is in the small room: छोटे कमरे में एक मेज़ … है."],
    ["In the kitchen", "रसोईघर is where his wife is. चश्मा is मेज़ पर, “on the table”."],
    ["In the small room, on a chair", "पर follows मेज़ — मेज़ पर … मेरा चश्मा है, “on the table”."],
    ["In the cupboard", "अलमारी में सिर्फ़ कपड़े हैं — only clothes."]
  ], "Two sentences together give the answer: the glasses are on the table, and the table is in the small room. छोटे is the oblique of छोटा, because कमरे is followed by में.",
  ev("home", [4, 5], "In[2] the small[0] room[1] {there are}[8] a[3] table[4] and[5] two[6] chairs[7].", "On[1] the table[0] {there are}[7] my[2] books[3] and[4] my[5] glasses[6].")),

  // ---- Far from home
  ask("rd:3", "village", "Where is the narrator's husband?", "In a small village in India", [
    ["In London", "लेकिन sets the two apart: मेरे पति भारत में हैं, लेकिन मैं लंदन में हूँ."],
    ["In a big city in India", "छोटे गाँव में means “in a small village”."],
    ["In a small village near London", "मेरे पति भारत में हैं — her husband is in India."],
    ["In India, in a big house", "The sentence after says एक छोटे गाँव में, “in a small village”."],
    ["In a small house in London", "मेरे पति भारत में हैं — he is in India."]
  ], "मेरे agrees with पति, who is spoken of with respect in the plural, so हैं and वे. छोटे is oblique because गाँव is followed by में.",
  ev("village", [0, 1], "My[0] husband[1] is[4] in[3] India[2], but[5] I[6] am[9] in[8] London[7].", "He[0] is[5] in[4] a[1] small[2] village[3].")),

  ask("rd:4", "village", "What is the village like?", "It has only four houses, but the people there are very happy", [
    ["It has a lot of houses, and the people are happy", "सिर्फ़ चार घर means “only four houses”."],
    ["It has only four houses, and the people are unhappy", "There is no नहीं — लोग बहुत ख़ुश हैं, “the people are very happy”."],
    ["It is a very big city", "बहुत बड़ा शहर is London. The village has सिर्फ़ चार घर, “only four houses”."],
    ["It has four houses and a great many people", "बहुत-सारे लोग, “a great many people”, are in London."],
    ["It has four houses, and nobody lives there", "वहाँ लोग बहुत ख़ुश हैं — there are people, and they are very happy."]
  ], "सिर्फ़ means “only”. वहाँ, “there”, is the village.",
  ev("village", [2], "In[1] the village[0] {there are}[5] only[2] four[3] houses[4], but[6] there[7] the people[8] are[11] very[9] happy[10].")),

  ask("rd:5", "village", "Who is in London?", "The narrator and her children", [
    ["Only the narrator", "भी means “too”: मेरे बच्चे भी यहाँ … हैं, “my children are here too”."],
    ["Only the children", "मैं लंदन में हूँ — the narrator is in London as well."],
    ["The narrator, her husband and her children", "मेरे पति भारत में हैं — her husband is in India."],
    ["Her husband and her children", "Her husband is भारत में, “in India”."],
    ["Nobody from her family", "मेरे बच्चे भी यहाँ लंदन में हैं — her children are in London."]
  ], "भी after बच्चे means “the children too”, as well as the narrator. यहाँ, “here”, is where the narrator is.",
  ev("village", [0, 4], "My[0] husband[1] is[4] in[3] India[2], but[5] I[6] am[9] in[8] London[7].", "My[0] children[1] are[6] here[3] in[5] London[4] too[2]."))
];

module.exports = {passages, items, test: 3, forms: {}, fake: {}, later: {}};
