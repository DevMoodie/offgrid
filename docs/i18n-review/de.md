# German (de) — strings for a native speaker to check
Register and conventions chosen: informal "du" (lowercase except at sentence start), like Apple's German UI. Buttons use the infinitive or a short noun ("Anrufen", "Laden", "Abbrechen", "Löschen"). Standard iOS terms: Einstellungen, Mitteilungen, WLAN, mobile Daten. German typographic quotes „…“, "…" with a space before it, "%" with a space before it ("50 %").
Key terms: download "Laden" (short form; "Herunterladen" is too long for buttons); alerts "Amtliche Warnungen", warning levels "Warnstufe Gelb/Orange/Rot"; emergency number "Notruf"; ambulance "Rettungsdienst"; shelter "Notunterkunft"; meeting point "Treffpunkt"; emergency kit "Notfallset", emergency bag "Notfallrucksack"; guide card "Eintrag" (not "Karte", which already means map); routing pack "Routenpaket"; straight line "Luftlinie".

| Key | English | German | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | {{number}} anrufen | safety-critical, please confirm. Main SOS button. |
| home:crisis.callPill | Call | Anrufen | safety-critical, please confirm. Small pill: is it short enough? |
| home:crisis.callLabel | Call emergency services | Notruf anrufen | safety-critical, please confirm. Accessibility label. "Notruf wählen" is an alternative. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | {{number}} anrufen (Rettungsdienst) | safety-critical, please confirm. "Rettungsdienst" is the official term but it is long; "Krankenwagen" is more colloquial. |
| home:crisis.callLabelAmbulance | Call an ambulance | Rettungsdienst anrufen | safety-critical, please confirm. |
| home:crisis.callPolice | Call {{number}} (police) | {{number}} anrufen (Polizei) | safety-critical, please confirm. |
| home:crisis.nearby | Emergency services nearby | Notfalldienste in der Nähe | Covers hospitals, police, water and shelters. Is there a more natural label? |
| home:crisis.title | In an emergency | Im Notfall | safety-critical, please confirm. |
| maps:emergency.call | Call {{number}} | {{number}} anrufen | safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}} hat keine einheitliche Notrufnummer: Das ist die des Rettungsdienstes. | safety-critical, please confirm. Also, {{country}} needs no article for most countries but needs one for some (die Schweiz, die USA). |
| maps:emergency.source | …in an emergency, call {{number}}. | …Ruf im Notfall {{number}} an. | safety-critical, please confirm. |
| maps:call.failedBody | If this device can't make calls, dial {{number}} from another phone. | Wenn dieses Gerät nicht telefonieren kann, wähle {{number}} von einem anderen Telefon. | safety-critical, please confirm. |
| maps:emergency.category.official | Institutions | Behörden | Covers town halls and embassies. "Einrichtungen" would be broader. |
| maps:kind.shelter | Shelter | Notunterkunft | safety-critical, please confirm. The OSM "shelter" tag also covers simple huts and bus shelters, so "Schutzhütte" might fit those better. |
| maps:kind.clinic | Health center | Gesundheitszentrum | Germany has no exact equivalent. "Ärztehaus" or "Klinik"? |
| maps:kind.ambulance_station | Ambulance station | Rettungswache | safety-critical, please confirm. |
| maps:kind.assembly_point | Assembly point | Sammelplatz | safety-critical, please confirm. |
| maps:police.nacional / local / autonomica | National / Local / Regional Police | Nationalpolizei / Ortspolizei / Regionalpolizei | Spanish police forces. Should these keep their Spanish names (Policía Nacional…), the way Guardia Civil does? |
| maps:voice.in | In {{distance}}, {{instruction}} | In {{distance}} {{instruction}} | Spoken text. The code lowercases the first letter of the instruction, which is wrong if it starts with a noun. Unit plurals use the dative ("200 Metern"). Please check with a real German routing instruction. |
| maps:dir.* | N, NE, E, SE… | N, NO, O, SO… | German compass abbreviations. Please confirm that O (Ost) is preferred over E. |
| maps:markers.takeMeThere | Take me there | Hinführen | A short button label. "Route starten" or "Dorthin" are alternatives. |
| maps:carplay.go | Go | Los | CarPlay button. Check against Apple Maps German. |
| alerts:warningTitle | {{level}} warning · {{what}} | Warnstufe {{level}} · {{what}} | safety-critical, please confirm. The title reads like "Warnstufe Rot · Regen", using DWD/MeteoAlarm-style color levels. |
| alerts:title | Official alerts | Amtliche Warnungen | safety-critical, please confirm. "Offizielle Warnungen" is an alternative. |
| alerts:disclaimer | …follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | …Befolge im Notfall immer die Warnungen der Behörden auf deinem Telefon (Cell Broadcast) und ruf {{number}} an. | safety-critical, please confirm. In Germany cell broadcast is called "Cell Broadcast" / DE-Alert. Should DE-Alert be named? |
| alerts:detail.instruction | What to do | Was zu tun ist | safety-critical, please confirm. Heading over the official instructions. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks… | Das Erdbeben ist bereits vorbei. In den nächsten Stunden und Tagen kann es Nachbeben geben. | safety-critical, please confirm. |
| alerts:hazard.coastal | Coastal events | Küstenereignisse | A literal MeteoAlarm category. DWD uses "Sturmflut" and similar. Is there a better umbrella term? |
| alerts:hazard.flood | Floods | Hochwasser | "Überschwemmungen" is the alternative. |
| alerts:list.emptyBody | Checking {{names}}. Yellow warnings show here… | Geprüft wird {{names}}. Gelbe Warnungen erscheinen hier… | The verb is singular even when {{names}} lists several sources. Rephrasing as "Quellen: {{names}}" would avoid that. |
| alerts:meteoalarmDelay | Time delays between this website… | Zwischen dieser Website und www.meteoalarm.org sind zeitliche Verzögerungen möglich… | Possibly a required legal notice from MeteoAlarm. Does it have an official German wording? |
| assistant:suggestions.cpr | How do I do CPR on an adult? | Wie mache ich eine Herzdruckmassage bei einem Erwachsenen? | safety-critical, please confirm. "Wiederbelebung" (resuscitation) is broader than "Herzdruckmassage" (chest compressions). |
| assistant:suggestions.choking | Someone is choking, what do I do? | Jemand erstickt, was soll ich tun? | safety-critical, please confirm. "Jemand verschluckt sich und bekommt keine Luft" is more precise but long. |
| assistant:suggestions.call112 | What should I say when I call 112? | Was sage ich, wenn ich die 112 anrufe? | safety-critical, please confirm. |
| assistant:suggestions.waterBleach | How do I disinfect water with bleach? | Wie desinfiziere ich Wasser mit Chlorbleiche? | Chlorine bleach is not common in German households. Should the term be "Chlorbleiche" or "Javelwasser"? |
| assistant:map.forCallTitle | For {{number}}: where you are | Für den Notruf {{number}}: wo du bist | safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself… | …sendet das Telefon deine Position meist automatisch an die Leitstelle… | safety-critical, please confirm. "Leitstelle" is the German term for the emergency dispatch centre. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}… | Wenn du deinen Weg nicht sicher zurückgehen kannst, bleib, wo du bist, und ruf {{number}} an… | safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | Befolge zuerst die amtlichen Anweisungen: Manchmal ist es am sichersten, drinnen zu bleiben… | safety-critical, please confirm. |
| assistant:map.goTitle | Nearest {{kinds}} by travel time | Nächstgelegen nach Fahrzeit: {{kinds}} | {{kinds}} holds singular labels of mixed gender ("Apotheke, Krankenhaus"), so a fronted adjective can't agree. Rephrased to avoid it. Same for map.missing.noResults and map.alongNone ("nichts für „{{kinds}}“"). |
| assistant:map.rangeLast | …the last one before is {{name}}… | …ist die letzte davor {{name}}… | "die letzte" assumes a petrol station (Tankstelle). Wrong if other kinds use this string. |
| assistant:map.missing.noSaved / noRoute | Next time tell me "save where I am as the car" / e.g. "petrol stations on the way to Valencia" | „speichere meinen Standort als Auto“ / „Tankstellen auf dem Weg nach Valencia“ | Example voice commands, translated. Only useful if the assistant's intent parser understands German phrasing. Please check against the parser. |
| assistant:map.routeAlertsUndrawn | {{count}} alert(s) in force have no drawn area… | {{count}} gültige Warnung(en) haben kein eingezeichnetes Gebiet… | English has no plural key here, so "(en)" is used. The verb "haben" is wrong for 1. |
| assistant:empty.disclaimer | AI can make mistakes… for health questions, consult a professional. | KI kann Fehler machen. Prüfe Wichtiges nach und wende dich bei Gesundheitsfragen an Fachleute. | safety-critical, please confirm. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | Informationen zum Nachschlagen, keine medizinische Beratung. Hol dir im Notfall professionelle Hilfe. | safety-critical, please confirm. |
| guide:intro | …They don't replace a call to the emergency number. | …Sie ersetzen keinen Anruf beim Notruf. | safety-critical, please confirm. |
| guide:title | Emergency guide | Notfallratgeber | "Notfallleitfaden" or "Notfall-Ratgeber" are alternatives. |
| guide:sections.13 | Coping | Mit der Lage umgehen | Means coping psychologically (Spanish: "Afrontar la situación"). "Psychische Belastung" or "Seelisch stark bleiben" are alternatives. |
| guide:vital | Vital | Lebenswichtig | A badge. Is it too long? |
| guide:empty / related / ownNotice / untranslated | card(s) | Eintrag / Einträge | Called "Eintrag" rather than "Karte" to avoid confusion with maps. Please confirm the word works. |
| prepare:kit.title / hub.kitTitle | Emergency kit | Notfallset | The official BBK terms are "Notvorrat" (home supplies) and "Notgepäck" (bag). The English uses both "kit" and "bag" (home:ready.kit uses "Notfallrucksack"). Should these be unified? |
| prepare:kit.sources | …as Ready.gov and Spain's Civil Protection advise. | …wie von Ready.gov und dem spanischen Zivilschutz empfohlen. | Faithful to the English. The German BBK also recommends about 2 L of drinking water plus cooking water per day. Kept as written. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | Z. B. Ventolin, 2 Hübe bei einem Anfall | Ventolin is sold as "Sultanol" in Germany, or by the generic name "Salbutamol". Should the example change? |
| prepare:fields.contact.phonePlaceholder / number.valuePlaceholder / namePlaceholder | E.g. 600 123 456 / Ana López / Lucas | unchanged | Spanish-style example numbers and names were left as they are. They could be localized (e.g. 0151 2345678, Anna Schmidt). |
| prepare:meeting.primary / secondary | Main / Backup | Haupttreffpunkt / Ersatztreffpunkt | Longer than the English. Check that they fit the segmented control. |
| prepare:item.have | I have it | Hab ich | Colloquial checkbox label. "Vorhanden" is the neutral alternative. |
| prepare:kit.expires / reminders.body | Expires {{month}} | Läuft im {{month}} ab | {{month}} is rendered as "März 2027" (Intl long month + year). "im März 2027" reads fine. Please confirm. |
| common:actions.download | Download | Laden | Shortened from "Herunterladen". Is it clear enough on its own? |
| common:actions.retry | Retry | Erneut versuchen | Long for a button. "Wiederholen" is shorter. |
| common:status.queued | Queued | In Warteschlange | Long status chip. "Wartet" is shorter. |
| common:tabs.home | Home | Start | Tab label. "Übersicht" is an alternative. |
| common:tabs.assistant | Assistant | Assistent | Tab label. Probably fits, but please confirm. |
| home:onboarding.welcomeTitle | Your kit for when the internet is gone | Dein Kit für die Zeit ohne Internet | Is "Kit" natural German here? |
| home:ready.kitAttention_one | {{count}} item expires soon | {{count}} Artikel läuft bald ab | "Artikel" for kit items. "Gegenstand" is the alternative. |
| updates:blocked_one | One update doesn't fit unless the version you have is deleted first… | Ein Update passt nur, wenn du vorher deine aktuelle Version löschst… | A meaning-preserving rephrase. Please check that it reads clearly. |
| library:starters.shelter | Shelter | Unterschlupf | A search starter for survival content, so "Unterschlupf" rather than "Notunterkunft". |
| settings:creditsWarranty | It comes with NO WARRANTY… | Sie wird OHNE JEDE GEWÄHRLEISTUNG bereitgestellt… | Follows the common unofficial German GPL wording. Please check the legal phrasing. |
| settings:about | About | Über | A row title. "Info" is the iOS-style alternative. |
| catalog:resources.canadian-prepper_en_* | Canadian Prepper: Winter Prepping / Bug Out Roll / … | Canadian Prepper: Wintervorsorge / Bug Out Roll / … | Video series titles. Some are translated, some kept in English (Bug Out Roll/Concepts). Translate all or none? |
| catalog:resources.*.stackexchange.com_*.title | Woodworking Q&A, etc. | Holzbearbeitung – Fragen & Antworten | Stack Exchange site names, translated descriptively. "The Great Outdoors" is kept as a proper name. |
| catalog:categories.*.tiers.0.name | Essential | Basis | "Grundausstattung" or "Wesentlich" are alternatives. |
| system:ios.NSLocationWhenInUseUsageDescription | Offgrid uses your location to show you on the offline maps… | Offgrid nutzt deinen Standort, um dich auf den Offline-Karten anzuzeigen… | An App Store review–facing permission text. Please confirm the wording. |
