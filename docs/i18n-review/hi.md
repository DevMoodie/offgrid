# Hindi (hi) — strings for a native speaker to check
Register and conventions chosen: everyday spoken Hindi like Android/iOS Hindi UI and NDMA advisories, addressing the user as "आप". Common English loanwords are written in Devanagari (डाउनलोड, मैप, ऐप, सेटिंग, लोकेशन, नेविगेशन, वाई-फ़ाई, सर्वाइवल). Emergency terms use the official words: प्राथमिक उपचार, एम्बुलेंस, आपातकालीन, आश्रय, निकासी. Brand and organisation names stay in Latin script, except विकिपीडिया where it names the content. Foreign place names (US/Canada/Russia regions) are transliterated into Devanagari. Hindi `_one` also covers 0 (CLDR), so every `_one` string uses `{{count}}` instead of a literal "एक", so a count of 0 doesn't read as "one".

| Key | English | Hindi | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | {{number}} पर कॉल करें | Safety-critical, please confirm. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | {{number}} पर कॉल करें (एम्बुलेंस) | Safety-critical, please confirm. |
| home:crisis.callLabelAmbulance | Call an ambulance | एम्बुलेंस बुलाएं | Safety-critical. I used "बुलाएं" (summon) rather than "कॉल करें"; please confirm. |
| home:crisis.callPill | Call | कॉल करें | Longer than English on a pill button; "कॉल" alone may be better if space is tight. |
| home:crisis.title | In an emergency | आपात स्थिति में | Safety-critical, please confirm. |
| maps:controls.emergency | Emergency | आपातकाल | Tab/button label; "इमरजेंसी" may be more recognisable. Please confirm. |
| maps:call.failedBody | If this device can’t make calls, dial {{number}} from another phone. | अगर यह डिवाइस कॉल नहीं कर सकता, तो किसी दूसरे फ़ोन से {{number}} डायल करें। | Safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}} में कोई एक आपातकालीन नंबर नहीं है: यह एम्बुलेंस का नंबर है। | Safety-critical, please confirm. |
| maps:emergency.source | OpenStreetMap data and, in some countries, official health registers. It may be incomplete or out of date: in an emergency, call {{number}}. | OpenStreetMap का डेटा और, कुछ देशों में, आधिकारिक स्वास्थ्य रजिस्टर। यह अधूरा या पुराना हो सकता है: आपात स्थिति में {{number}} पर कॉल करें। | Safety-critical, please confirm. |
| maps:place.emergencyYes | Emergency room | इमरजेंसी विभाग है | Hospital A&E; "इमरजेंसी वार्ड" might be more common. |
| maps:emergency.shareMessage | My position: {{coords}} … at {{time}}. {{url}} | मेरी लोकेशन: {{coords}} … समय {{time}}। {{url}} | Sent by SMS to rescuers/family; please check that it reads naturally. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself… | जब आप मोबाइल से {{number}} पर कॉल करते हैं, तो आमतौर पर फ़ोन आपकी लोकेशन खुद-ब-खुद आपातकालीन केंद्र को भेज देता है… | Safety-critical, please confirm. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | इसे इसी क्रम में पढ़ें: शहर या मोहल्ला, पास की कोई पहचान वाली जगह, और अगर वे पूछें, तो कोऑर्डिनेट। | Safety-critical; read aloud to the emergency operator. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | अगर आप सुरक्षित रूप से वापस उसी रास्ते नहीं जा सकते, तो जहां हैं वहीं रुकें और {{number}} पर कॉल करें: इधर-उधर जाने से आपको ढूंढना मुश्किल हो जाता है। | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | पहले आधिकारिक निर्देशों का पालन करें: कभी-कभी अंदर रहना ही सबसे सुरक्षित होता है… | Safety-critical, please confirm. |
| assistant:map.onDutyNote | OpenStreetMap doesn't know which pharmacies are on duty today… | OpenStreetMap को नहीं पता कि आज कौन-सी दवा की दुकानें रात में/छुट्टी पर खुली हैं… | "On-duty pharmacy" (Spanish farmacia de guardia) has no direct Indian equivalent; I paraphrased as "open at night/on holidays". |
| assistant:map.missing.noSaved | …Next time tell me “save where I am as the car”. | …अगली बार मुझसे कहें “मैं जहां हूं उसे गाड़ी के रूप में सेव करो”। | The quoted command must be something the assistant's intent parser understands in Hindi. Please check with the developer. |
| assistant:map.missing.noRoute | …e.g. “petrol stations on the way to Valencia”. | …जैसे “जयपुर के रास्ते में पेट्रोल पंप”। | I swapped the example city to Jaipur. Same parser concern as above. |
| assistant:suggestions.choking | Someone is choking, what do I do? | किसी का गला रुंध गया है (दम घुट रहा है), क्या करूं? | Safety-critical. Choking has no single everyday word; "गले में कुछ फंस गया है" may be clearer. |
| assistant:suggestions.heatStroke | How do I know if it is heatstroke? | कैसे पता करें कि लू लगी है? | "लू लगना" is the everyday term; please confirm it matches heatstroke rather than milder heat illness. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | किसी बड़े व्यक्ति को CPR कैसे दें? | Safety-critical, please confirm. |
| assistant:suggestions.call112 | What should I say when I call 112? | 112 पर कॉल करके क्या बताना चाहिए? | Safety-critical, please confirm. |
| assistant:empty.bodyNoModel | Without an AI model I answer vital emergencies with the guide's cards… | AI मॉडल के बिना मैं जानलेवा आपात स्थितियों के सवालों का जवाब गाइड के कार्ड से देता हूं… | "Vital" is rendered as "जानलेवा" (life-threatening); please confirm the tone. |
| assistant:empty.disclaimer | AI can make mistakes. Double-check what matters and, for health questions, consult a professional. | AI से गलती हो सकती है। ज़रूरी बातें दोबारा जांचें, और सेहत से जुड़े सवालों के लिए किसी विशेषज्ञ से सलाह लें। | Safety-critical, please confirm. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | यह सिर्फ़ जानकारी है, डॉक्टरी सलाह नहीं। आपात स्थिति में किसी विशेषज्ञ की मदद लें। | Safety-critical, please confirm. |
| guide:intro | …They don't replace a call to the emergency number. | …ये आपातकालीन नंबर पर कॉल करने की जगह नहीं ले सकते। | Safety-critical, please confirm. |
| guide:vital | Vital | ज़रूरी | Badge on life-critical cards; "ज़रूरी" may be too weak. "जीवन-रक्षक" is an alternative. |
| guide:sections.13 | Coping | हालात का सामना | Means psychological coping; please confirm. |
| alerts:disclaimer | Offgrid doesn't issue alerts… always follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | Offgrid खुद अलर्ट जारी नहीं करता… हमेशा अपने फ़ोन पर आने वाले सरकारी अलर्ट (सेल ब्रॉडकास्ट) का पालन करें और {{number}} पर कॉल करें। | Safety-critical, please confirm. |
| alerts:warningTitle / alerts:levelName.* | {{level}} warning · {{what}} (Yellow/Orange/Red) | {{level}} चेतावनी · {{what}} (पीली/नारंगी/लाल) | levelName uses feminine forms to agree with चेतावनी; levelChip uses the plain colour (पीला). Please check that both are right where they appear. |
| alerts:detail.instruction | What to do | क्या करें | Safety-critical, please confirm. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks over the coming hours and days. | भूकंप आ चुका है। अगले कुछ घंटों और दिनों में झटके (आफ़्टरशॉक) आ सकते हैं। | Safety-critical, please confirm. |
| alerts:when.yesterday | yesterday {{time}} | बीते कल {{time}} | Hindi "कल" means both yesterday and tomorrow. I used "बीते कल" to tell them apart; please check whether it sounds natural. |
| alerts:hazard.coastal | Coastal events | तटीय खतरे | Means MeteoAlarm "coastal event" warnings (high waves/surge); please confirm. |
| alerts:hazard.storm | Thunderstorms | आंधी-तूफ़ान | Could be read as windstorm; "गरज के साथ तूफ़ान" is more literal. |
| alerts:offer.privacy | …only gets the grid square of about 10 km you're in… | …सिर्फ़ लगभग 10 km का वह ग्रिड-खाना मिलता है जिसमें आप हैं… | "ग्रिड-खाना" for grid square is my own coinage; please suggest a better term. |
| alerts:settings.level | Notify from | इस स्तर से सूचना दें | Precedes a picker of levels; please check the word order. |
| maps:dir.* | N, NE, E… | उ, उ-पू, पू… | Devanagari compass abbreviations; may not be recognised. They appear in "{{distance}} {{dir}}" and "Head {{dir}}". Full words or Latin letters may be better. |
| maps:carplay.lineTo | Head {{dir}}, as the crow flies | {{dir}} की ओर चलें, सीधी रेखा में | Depends on the dir abbreviation above. |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}} बाद, {{instruction}} | Spoken by TTS; the instruction comes from the router, possibly not in Hindi. |
| maps:police.* | Guardia Civil / National Police… | Guardia Civil / राष्ट्रीय पुलिस… | Spanish police forces; I kept Guardia Civil as a proper name. |
| maps:kind.spring | Spring | झरना/सोता | झरना can mean waterfall; please confirm. |
| maps:kind.townhall | Town hall | नगरपालिका कार्यालय | Please confirm this is the natural word. |
| maps:parts.*.states | California, Washington… | कैलिफ़ोर्निया, वॉशिंगटन… | Transliterated place names; please check spellings. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | जैसे: अस्थमा इनहेलर, दौरा पड़ने पर 2 पफ़ | Replaced the brand with a generic inhaler; "दौरा" for an asthma attack, please confirm. |
| prepare:fields.contact.* placeholders | Ana López / 600 123 456 | अनीता शर्मा / 98765 43210 | Localised example name and Indian phone format. |
| prepare:kit.sources | …as Ready.gov and Spain's Civil Protection advise. | …जैसा Ready.gov और स्पेन की सिविल प्रोटेक्शन सलाह देते हैं। | "Civil Protection" left as a transliteration. |
| prepare:kit.items.stove.hint | Outdoors or with good ventilation only | सिर्फ़ खुले में या अच्छी हवादार जगह पर | Safety-critical (CO poisoning), please confirm. |
| prepare:kit.items.candles.hint | Never leave a candle unattended | जलती मोमबत्ती को कभी अकेला न छोड़ें | Safety-critical, please confirm. |
| prepare:meeting.secondary | Backup | दूसरी | Backup meeting point; "वैकल्पिक" is an alternative. |
| reader:page | Page | बैकग्राउंड | Means page background colour (Spanish "Fondo"), not a page. |
| assistant:dictation.start | Dictate | बोलकर लिखें | Button label, longer than English. |
| settings:about | About | जानकारी | Standard? Android Hindi uses "इसके बारे में". |
| catalog:resources.zimgit-food-preparation_en.title | Food for Preppers | तैयारी करने वालों के लिए भोजन | "Prepper" has no Hindi equivalent. |
| catalog:resources.canadian-prepper_en_bugoutroll.description | Choosing the essential gear for your bug-out bag. | अपने इमरजेंसी बैग (बग-आउट बैग) के लिए ज़रूरी सामान चुनना। | "Bug-out bag" explained in parentheses. |
| catalog:categories.*.tiers.*.name | Essential / Standard / Comprehensive | ज़रूरी / सामान्य / विस्तृत | Level names; please confirm they show the progression clearly. |
| system:ios.NSMicrophoneUsageDescription | Offgrid uses the microphone only when you tap the dictate button… | Offgrid माइक्रोफ़ोन का इस्तेमाल सिर्फ़ तब करता है जब आप … बटन पर टैप करते हैं… | App Store review text; please check the meaning is exact. |
