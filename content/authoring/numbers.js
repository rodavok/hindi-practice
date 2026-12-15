"use strict";
// Cardinal numbers 0–100 as the book's Appendix 1 (book p. 257) spells them, with romanisation in the book's style.
// Shared by the appendix units (unit19.js numbers, unit20.js dates and times).
const NUM = [
  ["शून्य","śūny"],["एक","ek"],["दो","do"],["तीन","tīn"],["चार","cār"],["पाँच","pā̃c"],["छह","chah"],["सात","sāt"],["आठ","āṭh"],["नौ","nau"],["दस","das"],
  ["ग्यारह","gyārah"],["बारह","bārah"],["तेरह","terah"],["चौदह","caudah"],["पंद्रह","pandrah"],["सोलह","solah"],["सत्रह","satrah"],["अठारह","aṭhārah"],["उन्नीस","unnīs"],["बीस","bīs"],
  ["इक्कीस","ikkīs"],["बाईस","bāīs"],["तेईस","teīs"],["चौबीस","caubīs"],["पच्चीस","paccīs"],["छब्बीस","chabbīs"],["सत्ताईस","sattāīs"],["अट्ठाईस","aṭṭhāīs"],["उनतीस","untīs"],["तीस","tīs"],
  ["इकत्तीस","ikattīs"],["बत्तीस","battīs"],["तैंतीस","taĩtīs"],["चौंतीस","caũtīs"],["पैंतीस","paĩtīs"],["छत्तीस","chattīs"],["सैंतीस","saĩtīs"],["अड़तीस","aṛtīs"],["उनतालीस","untālīs"],["चालीस","cālīs"],
  ["इकतालीस","iktālīs"],["बयालीस","bayālīs"],["तैंतालीस","taĩtālīs"],["चवालीस","cavālīs"],["पैंतालीस","paĩtālīs"],["छियालीस","chiyālīs"],["सैंतालीस","saĩtālīs"],["अड़तालीस","aṛtālīs"],["उनचास","uncās"],["पचास","pacās"],
  ["इक्यावन","ikyāvan"],["बावन","bāvan"],["तिरपन","tirpan"],["चौवन","cauvan"],["पचपन","pacpan"],["छप्पन","chappan"],["सत्तावन","sattāvan"],["अट्ठावन","aṭṭhāvan"],["उनसठ","unsaṭh"],["साठ","sāṭh"],
  ["इकसठ","iksaṭh"],["बासठ","bāsaṭh"],["तिरसठ","tirsaṭh"],["चौंसठ","caũsaṭh"],["पैंसठ","paĩsaṭh"],["छियासठ","chiyāsaṭh"],["सरसठ","sarsaṭh"],["अड़सठ","aṛsaṭh"],["उनहत्तर","unhattar"],["सत्तर","sattar"],
  ["इकहत्तर","ikhattar"],["बहत्तर","bahattar"],["तिहत्तर","tihattar"],["चौहत्तर","cauhattar"],["पचहत्तर","pachattar"],["छिहत्तर","chihattar"],["सतहत्तर","sathattar"],["अठहत्तर","aṭhhattar"],["उन्यासी","unyāsī"],["अस्सी","assī"],
  ["इक्यासी","ikyāsī"],["बयासी","bayāsī"],["तिरासी","tirāsī"],["चौरासी","caurāsī"],["पचासी","pacāsī"],["छियासी","chiyāsī"],["सत्तासी","sattāsī"],["अट्ठासी","aṭṭhāsī"],["नवासी","navāsī"],["नब्बे","nabbe"],
  ["इक्यानवे","ikyānve"],["बानवे","bānve"],["तिरानवे","tirānve"],["चौरानवे","caurānve"],["पचानवे","pacānve"],["छियानवे","chiyānve"],["सत्तानवे","sattānve"],["अट्ठानवे","aṭṭhānve"],["निन्यानवे","ninyānve"],["सौ","sau"]
];
const hiOf = n => NUM[n][0];
const numForms = () => Object.fromEntries(NUM);
// English words for the vocabulary list
const ONES = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const enOf = n => n === 100 ? "a hundred" : n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
module.exports = {NUM, hiOf, numForms, enOf};
