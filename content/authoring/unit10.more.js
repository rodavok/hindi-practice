"use strict";
// Unit 10: extra wrong choices for the multiple-choice items (Standard shows the first three, Hard all five).
// Passed to writeUnit from unit10.js. Strongest choice first.
const m = (w, en, rest) => [w, `${w} means “${en}”.${rest ? " " + rest : ""}`];
const not = (w, why) => [w, `Not a word: ${why}`];
const goes = (w, who, need) => [w, `${w} goes with ${who}. The sentence needs ${need}.`];
const fut = (w, need) => [w, `${w} is the future, a plain statement. The sentence needs the subjunctive, ${need}.`];
const part = (w, need) => [w, `${w} is the imperfective participle and needs an auxiliary. The sentence needs ${need}.`];
const cmd = (w, need) => [w, `${w} is a command. The sentence needs ${need}.`];

const more = {
  "su:0": [goes("बनाएँ", "हम, आप, ये and वे", "बनाऊँ, for मैं"), cmd("बनाओ", "the subjunctive बनाऊँ, “shall I make”"), part("बनाता", "बनाऊँ")],
  "su:1": [goes("आओ", "तुम", "आए, for सीता"), m("जाए", "may go", "The sentence needs “may come”, आए."), part("आती", "आए")],
  "su:2": [m("जाएँ", "should go", "The sentence needs “should come”, आएँ."), goes("आऊँ", "मैं", "आएँ, for आप"), part("आते", "आएँ")],
  "su:3": [goes("दें", "हम, आप, ये and वे", "दूँ, for मैं"), fut("दूँगा", "दूँ"), m("लूँ", "should I take", "The sentence needs “give”, दूँ.")],
  "su:4": [["है", "है is present, a plain statement. After शायद and न, the sentence needs the subjunctive हो."], ["था", "था is past: “he wasn't at home”. The sentence needs the subjunctive हो."], ["होता", "होता makes an unfulfilled condition, “wouldn't have been”. After शायद and न, the sentence needs हो."]],
  "su:5": [fut("बोलेंगे", "बोलें"), goes("बोलो", "तुम", "बोलें, for बच्चे"), part("बोलते", "बोलें")],
  "su:6": [goes("लें", "हम, आप, ये and वे", "लूँ, for मैं"), fut("लूँगा", "लूँ"), m("दूँ", "should I give", "The sentence needs “have, take”, लूँ.")],
  "su:7": [["हम बाज़ार जाएँगे ?", "जाएँगे is the future: “Will we go to the market?”. “Shall we” is the subjunctive, जाएँ."], ["हम बाज़ार जाओ ?", "जाओ goes with तुम. हम takes जाएँ."], ["हम बाज़ार जाते ?", "जाते is the imperfective participle and needs an auxiliary. “Shall we” is जाएँ."]],
  "su:8": [goes("दे", "तू, यह and वह", "दें, for आप"), goes("दूँ", "मैं", "दें, for आप"), ["दीजिए", "दीजिए is the आप command. The subjunctive is दें."]],
  "su:9": [goes("हूँ", "मैं", "हों, for वे"), ["हैं", "हैं is present. The subjunctive of होना with वे is हों."], not("होएँ", "होना is irregular: हो, हों.")],
  "su:10": [goes("कहो", "तुम", "कहे, for पिंकी"), fut("कहेगी", "कहे"), part("कहती", "कहे")],

  "ki:0": [fut("सोएँगे", "सोएँ"), goes("सोओ", "तुम", "सोएँ, for बच्चे"), m("उठें", "should get up", "The sentence needs “go to sleep”, सोएँ.")],
  "ki:1": [goes("पड़ो", "तुम", "पड़े, for पानी"), part("पड़ता", "पड़े"), ["पड़ा", "पड़ा is a past form. संभव है कि takes the subjunctive, पड़े."]],
  "ki:2": [goes("पिऊँ", "मैं", "पिएँ, for आप"), fut("पिएँगे", "पिएँ"), part("पीते", "पिएँ")],
  "ki:3": [goes("बोलूँ", "मैं", "बोले, for मोहन"), part("बोलता", "बोले"), ["बोलना", "बोलना is the infinitive. असंभव है कि takes the subjunctive, बोले."]],
  "ki:4": [part("आता", "the future आएगा"), goes("आऊँगा", "मैं", "आएगा, for राज"), m("जाएगा", "will go", "The sentence needs “will come”, आएगा.")],
  "ki:5": [goes("करूँ", "मैं", "करे, for वह"), fut("करेगा", "करे"), part("करता", "करे")],
  "ki:6": [goes("जाएँ", "आप, हम, ये and वे", "जाओ, for तुम"), part("जाती", "जाओ"), m("आओ", "come", "The sentence needs “go”, जाओ.")],

  "ax:0": [["है", "है states a fact: “he is having his meal”. After शायद, the sentence needs हो."], ["था", "था is past: “he was having his meal”."], ["होगी", "होगी is feminine. Mohan is a man."]],
  "ax:1": [m("सीखती", "learns", "The sentence needs “knows”, जानती."), m("बोलती", "speaks", "The sentence needs “knows”, जानती."), ["जानतीं", "जानतीं is feminine plural. लड़की is singular."]],
  "ax:2": [["राज दफ़्तर में काम कर रहा था ।", "था is past: “was working”."], ["राज दफ़्तर में काम कर रहा होगा ।", "This is the sentence unchanged: “must be working”, an assumption. “May be” is हो."], ["राज दफ़्तर में काम करता हो ।", "करता हो is about a habit: “may work”. “May be working” keeps रहा."]],
  "ax:3": [["थे", "थे is past: “If Father was resting”."], ["थी", "थी is feminine and past. पिता जी is masculine plural."], not("होएँ", "होना is irregular: हो, हों.")],
  "ax:4": [["शायद मेहमान अभी जा रहे हों ।", "जा means “go”. “Come” is आ."], ["शायद मेहमान अभी आ रहा हो ।", "आ रहा हो is singular. मेहमान here is plural, “the guests”."], ["शायद मेहमान कल आ रहे हों ।", "कल means “yesterday” or “tomorrow”. “Now” is अभी."]],

  "ch:0": [part("जाता", "the infinitive जाना"), ["जाऊँ", "जाऊँ is the subjunctive for मैं. When the one who wants also acts, चाहना takes the infinitive: जाना."], m("आना", "to come", "The sentence needs “to go”, जाना.")],
  "ch:1": [["चाहते", "चाहते is masculine plural. The speaker is one woman: चाहती."], ["चाहूँ", "चाहूँ is the subjunctive. With हूँ the sentence needs the participle, चाहती."], ["चाहे", "चाहे is the subjunctive. With हूँ the sentence needs the participle, चाहती."]],
  "ch:2": [fut("पढ़ूँगा", "पढ़ूँ"), goes("पढ़ो", "तुम", "पढ़ूँ, for मैं"), m("लिखूँ", "I should write", "The sentence needs “read”, पढ़ूँ.")],
  "ch:3": [fut("खाएँगे", "खाएँ"), goes("खाओ", "तुम", "खाएँ, for आप"), m("बनाएँ", "should make", "The sentence needs “eat, have”, खाएँ.")],
  "ch:4": [goes("आए", "तू, यह and वह", "आएँ, for हम"), goes("आऊँ", "मैं", "आएँ, for हम"), ["आना", "आना is the infinitive. When someone else is to act, चाहना takes कि and the subjunctive: आएँ."]],
  "ch:5": [["मैं घर जाना चाहती हूँ ।", "चाहती is feminine. The speaker is a man."], ["मैं घर जाना चाहिए ।", "चाहिए means “need, should”, and it takes मुझे. “Want” is चाहता हूँ."], ["मैं घर जाता चाहता हूँ ।", "चाहना takes the infinitive: जाना."]],
  "ch:6": [["माँ चाहती हैं कि तुम कल फिर आएँ ।", "आएँ goes with आप, not तुम. The original sentence uses आप."], ["माँ चाहती हैं कि आप कल फिर आना ।", "आना is the infinitive. After चाहती हैं कि the verb is subjunctive: आएँ."], ["माँ चाहती हैं कि आप कल फिर आए ।", "आए is singular. आप takes आएँ."]],
  "ch:7": [fut("करेंगी", "करें"), goes("करो", "तुम", "करें, for बहिनें"), part("करती", "करें")],

  "co:0": [["भी", "भी means “too”. The second half of an “if” sentence starts with तो."], ["पर", "पर means “but”. The second half of an “if” sentence starts with तो."], ["ही", "ही means “only”. The second half of an “if” sentence starts with तो."]],
  "co:1": [["आए", "आए is singular. आप लोग takes आएँ."], ["आइए", "आइए is a command. An अगर clause needs a statement: आएँ."], m("जाएँ", "go", "The sentence needs “come”, आएँ.")],
  "co:2": [["आऊँ", "आऊँ is the subjunctive: “should I come back?”. The result here is a plain future, आऊँगा."], part("आता", "आऊँगा"), m("जाऊँगा", "I will go", "The sentence needs “I will come back”, वापस आऊँगा.")],
  "co:3": [m("मगर", "but", "“If” is अगर."), m("शायद", "perhaps", "“If” is अगर."), m("और", "and", "“If” is अगर.")],
  "co:4": [["लाइए", "लाइए is the आप command. This is said to तुम, लाओ."], ["लाएगा", "लाएगा is the future for वह. The sentence needs a command to तुम, लाओ."], ["लाएँ", "लाएँ is the subjunctive for आप. The sentence needs a command to तुम, लाओ."]],
  "co:5": [part("मिलती", "मिले"), ["मिला", "मिला is masculine, and बस is feminine. The sentence needs the subjunctive, मिले."], goes("मिलूँ", "मैं", "मिले, for बस")],
  "co:6": [["अगर पिंकी घर पर हो तो वह यह किताब दो ।", "वह is the direct form. “Give her” needs उसे."], ["तो पिंकी घर पर हो अगर उसे यह किताब दो ।", "अगर starts the condition and तो starts the result."], ["पिंकी घर पर हो और उसे यह किताब दो ।", "और means “and”. The result of a condition starts with तो."]],
  "co:7": [["कि", "कि means “that”. “Otherwise” is नहीं तो."], ["ही", "ही means “only”. “Otherwise” is नहीं तो."], ["और", "और means “and”. “Otherwise” is नहीं तो."]],

  "va:0": [["ऊपरवाला", "ऊपरवाला means “the one upstairs”. A milkman is दूधवाला."], m("दूध", "milk", "A milkman is दूधवाला."), ["रिक्शेवाला", "रिक्शेवाला is a rickshaw driver. A milkman is दूधवाला."]],
  "va:1": [["दूधवाले", "दूधवाले is the milkman. The rickshaw driver is रिक्शेवाले."], m("रिक्शे", "rickshaw", "The driver is रिक्शेवाला, and before से it is रिक्शेवाले."), ["रिक्शेवालों", "रिक्शेवालों is plural. There is one driver: रिक्शेवाले."]],
  "va:2": [["ऊपरवाले", "ऊपरवाले means “upstairs”. The sentence needs “downstairs”, नीचेवाले."], ["नीचे", "नीचे alone is an adverb, “down, below”. Before a noun it takes वाला, as in नीचेवाले."], ["नीचेवालों", "नीचेवालों is the oblique plural. कमरे here is singular: नीचेवाले."]],
  "va:3": [["बोलनेवाली", "बोलनेवाली is feminine. A mixed group of speakers is masculine plural: बोलनेवाले."], ["पढ़नेवाले", "पढ़नेवाले means “readers”. The sentence needs “speakers”, बोलनेवाले."], ["सीखनेवाले", "सीखनेवाले means “learners”. The sentence needs “speakers”, बोलनेवाले."]],
  "va:4": [["चलती", "चलती है means “goes”, as a habit. “About to leave” is चलनेवाली है."], ["चलानेवाली", "चलानेवाली means “driver”. The train itself is about to leave: चलनेवाली."], ["रुकनेवाली", "रुकनेवाली है means “is about to stop”."]],
  "va:5": [["खाते", "खाते थे means “used to eat”. “About to eat” is खानेवाले थे."], ["बनानेवाले", "बनानेवाले थे means “were about to make”."], ["खा रहे", "खा रहे थे means “were eating”. “About to eat” is खानेवाले थे."]],
  "va:6": [["पिछले", "पिछले महीने means “last month”."], ["जानेवाले", "जानेवाले means “going” or “about to go”. The coming month is आनेवाले महीने."], part("आते", "आनेवाले")],
  "va:7": [["रहनेवाले", "रहनेवाले is masculine. Sita is a woman: रहनेवाली."], ["रहती", "रहती है means “lives”. “Is from” is रहनेवाली है."], ["जानेवाली", "जानेवाली means “about to go”. “Is from” is रहनेवाली है."]],
  "va:8": [["सुननेवाली", "सुननेवाली means “listener”. The sentence needs “who sings”, गानेवाली."], not("गानावाली", "वाला follows the oblique infinitive: गानेवाली."), ["बजानेवाली", "बजानेवाली means “player” of an instrument. The sentence needs “who sings”, गानेवाली."]],
  "va:10": [["करती", "करती थी means “used to start”. “About to” is करनेवाली थी."], ["होनेवाली", "शुरू होना means the work starts by itself. Pinki starts it: शुरू करनेवाली."], ["करनेवाले", "करनेवाले is masculine plural. Pinki is one woman: करनेवाली."]],
  "va:11": [["करनेवाला", "ख़त्म करना needs someone who finishes it. The work itself finishes: ख़त्म होनेवाला."], ["होता", "होता है means “finishes”, as a habit. “About to” is होनेवाला है."], ["होनेवाले", "होनेवाले is plural. काम is singular: होनेवाला."]],
  "va:9": [["लंदनवाली", "लंदनवाली means “the woman from London”."], ["बनारसवाली", "बनारसवाली means “the woman from Banaras”."], ["दिल्लीवालियाँ", "दिल्लीवालियाँ is plural: “the women from Delhi”."]],

  "mn:0": [["Prakash may not know about this.", "There is no न in the sentence."], ["Prakash knew about this.", "हो is the subjunctive: “may know”."], ["Prakash may like this.", "मालूम means “known”. “Like” is पसंद."]],
  "mn:1": [["I want you to meet my sister.", "भाई means “brother”."], ["I wanted you to meet my brother.", "चाहता हूँ is present: “want”."], ["I want you to help my brother.", "मिलो means “meet”. “Help” is मदद करो."]],
  "mn:2": [["Mohan is very fond of his big sister.", "छोटी means “little” or “younger”."], ["Mohan is very fond of my little sister.", "अपनी means “his own”, the subject's."], ["Mohan wants to see his little sister.", "चाहना with को means “to be fond of”. There is no word for “see”."]],
  "mn:3": [["If Mohan comes back, please give me his address.", "उसे means “to him” and मेरा means “my”."], ["If Mohan goes away, please give him my address.", "वापस आए means “comes back”."], ["When Mohan came back, I gave him my address.", "अगर means “if”, and दीजिए is a polite command."]],
  "mn:4": [["The man washing the car is my brother.", "चलानेवाला means “driving”. Washing is धोनेवाला."], ["The man driving the car is my friend.", "भाई means “brother”."], ["The woman driving the car is my sister.", "आदमी means “man”."]],
  "mn:5": [["Pratap is about to go to Delhi.", "था is past: “was about to”."], ["Pratap was about to come to Delhi.", "जाना means “to go”."], ["Pratap was from Delhi.", "“From Delhi” would be दिल्ली का रहनेवाला. जानेवाला means “about to go”."]],
  "mn:6": [["I didn't know that his house was so near.", "दूर means “far”."], ["He didn't know that my house was so far away.", "मुझे means “to me” and उसका means “his”."], ["I don't know whether his house is far away.", "था is past: “didn't know”."]],

  "us:0": [["Add -ना to the stem", "That makes the infinitive. The subjunctive is the future without -गा, -गी or -गे."], ["Add -ता to the stem", "That makes the imperfective participle. The subjunctive is the future without -गा, -गी or -गे."], ["Add -इए to the stem", "That makes the polite command. The subjunctive is the future without -गा, -गी or -गे."]],
  "us:1": [["The वह form: बोले is the same as बोलो", "बोले and बोलो differ. Only the तुम form matches the command."], ["The हम form: बोलें is the same as बोलो", "बोलें and बोलो differ. Only the तुम form matches the command."], ["None: बोलो is only ever a command", "बोलो is also the तुम subjunctive."]],
  "us:2": [["With कभी", "कभी means “ever” or “sometime”. A subjunctive is made negative with न."], ["With भी", "भी means “too”. A subjunctive is made negative with न."], ["With ही", "ही means “only”. A subjunctive is made negative with न."]],
  "us:3": [["Both अगर and तो", "तो must stay. Only अगर can be left out."], ["कि, which joins the halves", "कि is not used in an “if” sentence. Only अगर can be left out."], ["न", "न makes a subjunctive negative. Only अगर can be left out."]],
  "us:4": [["The command: अगर वह आओ", "A command cannot follow अगर. The subjunctive makes the condition least likely."], ["The infinitive: अगर वह आना", "The infinitive cannot follow अगर like this. The subjunctive makes the condition least likely."], ["The continuous: अगर वह आ रहा है", "The continuous treats it as already happening. The subjunctive makes the condition least likely."]],
  "us:5": [["When the wish is negative", "Negative or not, the plain infinitive is used when the one who wants also acts."], ["When the one who wants is a woman", "Gender does not matter. The plain infinitive is used when the one who wants also acts."], ["When someone else is to act", "Then चाहना takes कि and the subjunctive."]],
  "us:6": [m("तो", "then"), m("परंतु", "but"), m("अवश्य", "certainly")],
  "us:8": [["आनेवाला", "आनेवाला means “about to come”."], ["जा रहा", "जा रहा means “going”, the continuous. “About to go” is जानेवाला."], ["जाना", "जाना is the infinitive, “to go”. “About to go” is जानेवाला."]],
  "us:7": [["“has gone”", "जानेवाला है looks ahead: “is about to go”."], ["“should go”", "That would be the subjunctive, जाए. जानेवाला है means “is about to go”."], ["“goes every day”", "That would be जाता है. जानेवाला है means “is about to go”."]]
};

const fake = {"होएँ": "hoẽ", "गानावाली": "gānāvālī"};
const later = {"बोलेंगे": "bolẽge", "पिएँगे": "piẽge", "जानतीं": "jāntī̃", "कहो": "kaho", "कहेगी": "kahegī", "कहती": "kahtī", "सोएँगे": "soẽge", "सोओ": "soo", "उठें": "uṭhẽ", "पड़ो": "paṛo",
  "पड़ता": "paṛtā", "पड़ा": "paṛā", "पिऊँ": "piū̃", "करूँ": "karū̃", "चाहूँ": "cāhū̃", "पढ़ूँगा": "paṛhū̃gā", "बनाएँ": "banāẽ",
  "करेंगी": "karẽgī", "लाइए": "lāie", "लाएगा": "lāegā", "लाएँ": "lāẽ", "मिलती": "miltī", "मिलेगी": "milegī", "मिलूँ": "milū̃",
  "रिक्शेवालों": "rikśevālõ", "नीचेवालों": "nīcevālõ", "पढ़नेवाले": "paṛhnevāle", "सीखनेवाले": "sīkhnevāle", "बोलनेवाली": "bolnevālī",
  "चलती": "caltī", "चलानेवाली": "calānevālī", "रुकनेवाली": "ruknevālī", "बनानेवाले": "banānevāle", "जानेवाले": "jānevāle",
  "जानेवाली": "jānevālī", "सुननेवाली": "sunnevālī", "बजानेवाली": "bajānevālī", "करनेवाले": "karnevāle", "होनेवाले": "honevāle",
  "लंदनवाली": "landanvālī", "बनारसवाली": "banārasvālī", "दिल्लीवालियाँ": "dillīvāliyā̃", "धोनेवाला": "dhonevālā"};

module.exports = {more, fake, later, few: []};
