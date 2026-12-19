# French (fr) — strings for a native speaker to check
Register and conventions chosen: metropolitan French, « vous » throughout, calm and plain. Buttons use the infinitive (Appeler, Télécharger, Annuler). iOS terms: « Réglages » everywhere (Android says « Paramètres »), « app », « touchez ».
Weather "warning" is « vigilance » (Météo-France term: « Vigilance orange · Pluie »), "official alert" is « alerte officielle ». Typography: U+202F narrow no-break space before : ; ! ? % and inside « », ’ apostrophe, 50 000 with U+202F, decimal comma (4,5).
Emergency numbers read as « Appeler le {{number}} » / « composez le {{number}} » (article « le » before the number, as in « appeler le 112 »).

| Key | English | French | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | Appeler le {{number}} | Safety-critical, please confirm. The « le » article assumes {{number}} is a bare number (112, 15, 911). |
| home:crisis.callLabel | Call emergency services | Appeler les secours | Safety-critical, please confirm « secours » vs « services d’urgence ». |
| home:crisis.nearby | Emergency services nearby | Secours à proximité | Safety-critical, please confirm. Tile that opens the list of hospitals, police and so on. |
| home:crisis.callPill | Call | Appeler | Safety-critical, please confirm. Short pill label. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | Pas de numéro d’urgence unique ({{country}}) : voici celui des ambulances. | Safety-critical. I put the country in brackets to avoid gender/article agreement (« la France », « le Maroc »). |
| maps:emergency.numberIn | Emergency number in {{country}}. | Numéro d’urgence : {{country}}. | Same agreement workaround. Reads a little terse. |
| maps:call.failedBody | If this device can’t make calls, dial {{number}} from another phone. | Si cet appareil ne peut pas passer d’appels, composez le {{number}} depuis un autre téléphone. | Safety-critical, please confirm. |
| maps:emergency.source | …in an emergency, call {{number}}. | …en cas d’urgence, appelez le {{number}}. | Safety-critical, please confirm. |
| alerts:disclaimer | Offgrid doesn't issue alerts… (cell broadcast) and call {{number}}. | Offgrid n’émet pas d’alertes… (diffusion cellulaire) et appelez le {{number}}. | Safety-critical. « diffusion cellulaire » is the literal term. In France the system is FR-Alert, but I didn't add the name. |
| alerts:warningTitle | {{level}} warning · {{what}} | Vigilance {{level}} · {{what}} | Safety-critical. levelName values are lowercase (jaune/orange/rouge). « Alerte orange » is what the media say. Is « vigilance » right for users in Belgium, Switzerland and Canada too? |
| alerts:hazard.heat / hazard.cold | Heat / Cold | Fortes chaleurs / Grand froid | Close to Météo-France wording (« Canicule », « Grand froid »). « Chaleur »/« Froid » would be more literal. |
| alerts:hazard.coastal | Coastal events | Phénomènes côtiers | Météo-France says « Vagues-submersion ». I kept it generic. |
| alerts:hazard.other | Warning | Autre risque | Shown as {{what}} in « Vigilance orange · … ». I avoided « Vigilance · Vigilance ». |
| alerts:window.fromTo / from / until | from {{from}} to {{to}} | entre {{from}} et {{to}} / dès {{from}} / jusqu’à {{to}} | {{from}} can be « aujourd’hui à 19:00 », so « du … au … » doesn't work. Please check the result reads naturally. |
| alerts:when.today | today {{time}} | aujourd’hui à {{time}} | Added « à ». Used inside detail.issued (« émise aujourd’hui à 14:00 ») and the window strings. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks… | Le séisme a déjà eu lieu. Des répliques sont possibles… | Safety-critical, please confirm. |
| alerts:detail.meteoalarmDelay | Time delays between this website and www.meteoalarm.org… | Des décalages horaires sont possibles… | This is MeteoAlarm's required disclaimer. If MeteoAlarm publishes an official French wording, use that. |
| alerts:settings.quakesBody | Magnitude 4.5 or more… | Magnitude 4,5 ou plus… | Decimal comma used. Number value unchanged. |
| alerts:offer.privacy | …the grid square of about 10 km… | …le carré d’environ 10 km… | « carré » for grid square: is « maille » or « case » clearer? |
| assistant:map.forCallTitle | For {{number}}: where you are | Pour le {{number}} : votre position | Safety-critical, please confirm. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark… | Lisez dans cet ordre : la commune ou le quartier, le repère proche… | Safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position… | Quand vous appelez le {{number}} depuis un mobile, le téléphone envoie généralement votre position… | Safety-critical, please confirm. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}… | Si vous ne pouvez pas revenir sur vos pas en sécurité, restez où vous êtes et appelez le {{number}}… | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | Suivez d’abord les consignes officielles : parfois, le plus sûr est de rester à l’intérieur… | Safety-critical, please confirm. |
| assistant:map.goTitle / nearHere / alongTitle | Nearest {{kinds}} by travel time | {{kinds}} : les plus proches en temps de trajet | {{kinds}} is a comma list of capitalised singular labels (« Pharmacie, Hôpital »), so I put it first. Please check how it reads. |
| assistant:map.missing.noResults / alongNone | I can't find any {{kinds}} near {{query}}… | Je ne trouve aucun résultat ({{kinds}}) près de {{query}}… | Same {{kinds}} problem. I used brackets to avoid agreement. |
| assistant:map.nearestTown | Nearest town: {{name}}, {{distance}} {{dir}} (straight line) | Localité la plus proche : {{name}}, à {{distance}} direction {{dir}} (à vol d’oiseau) | « direction N/E/SO » avoids « au/à l’ » elision with letters. |
| assistant:map.tripNoEmbassy | I can't find {{home}}'s embassy on the map. | Je ne trouve pas l’ambassade ({{home}}) sur la carte. | Brackets avoid « de France / du Maroc » agreement. A bit stiff. |
| assistant:map.routeAlertsUndrawn | {{count}} alert(s) in force have no drawn area… | {{count}} alerte(s) en vigueur n’ont pas de zone tracée… | Not a plural key in English. The verb is always plural. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | Comment faire un massage cardiaque à un adulte ? | Safety-critical. « massage cardiaque » is the everyday term. « RCP » is the official one. |
| assistant:suggestions.bleeding | Someone is bleeding a lot, how do I stop it? | Quelqu’un saigne beaucoup, comment arrêter l’hémorragie ? | Safety-critical, please confirm. |
| assistant:suggestions.call112 | What should I say when I call 112? | Que dire quand j’appelle le 112 ? | Safety-critical, please confirm. |
| assistant:empty.bodyNoModel | Without an AI model I answer vital emergencies with the guide's cards… | Sans modèle d’IA, je réponds aux urgences vitales avec les fiches du guide… | « fiche » for card used everywhere (guide:*). Please confirm the term. |
| common:health.disclaimer | Reference information, not medical advice… | Informations de référence, pas un avis médical. En cas d’urgence, faites appel à un professionnel. | Safety-critical, please confirm. |
| assistant:empty.disclaimer | AI can make mistakes… consult a professional. | L’IA peut se tromper… consultez un professionnel. | Safety-critical, please confirm. |
| guide:intro | …They don't replace a call to the emergency number. | …Ils ne remplacent pas un appel au numéro d’urgence. | Safety-critical, please confirm. |
| guide:ownNotice | This card is not an official text: Nomad Pocket wrote it… because there is no official text that may be reproduced. | Cette fiche n’est pas un texte officiel : Nomad Pocket l’a rédigée… car aucun texte officiel ne peut être reproduit. | Legal-ish meaning: no official text exists that is licensed for reproduction. Please check it isn't read as « reproduction is forbidden ». |
| guide:sections.13 | Coping | Tenir le coup | Psychological coping. « Gérer le stress » or « Soutien psychologique » could be clearer. |
| maps:place.emergencyYes / emergencyNo | Emergency room / No emergency room | Service d’urgences / Pas de service d’urgences | Safety-critical, please confirm. |
| maps:kind.defibrillator | Defibrillator | Défibrillateur | Safety-critical. Should it be « Défibrillateur (DAE) »? |
| maps:kind.assembly_point / shelter | Assembly point / Shelter | Point de rassemblement / Abri | Safety-critical, please confirm. |
| maps:kind.clinic | Health center | Centre de santé | Covers OSM amenity=clinic. Could be « Clinique » or « Dispensaire ». |
| maps:police.* | National Police / Local Police / Regional Police | Police nationale / Police municipale / Police régionale | Spanish police forces. « Police municipale » for Policía Local. « Guardia Civil » kept as a proper name. |
| maps:dir.5–7 | SW / W / NW | SO / O / NO | French compass abbreviations. Some apps keep W. |
| maps:guidance.arrived | You have arrived | Vous êtes arrivé | Masculine default. « Vous êtes arrivé(e) » or « Vous êtes à destination »? |
| maps:carplay.lineTo | Head {{dir}}, as the crow flies | Direction {{dir}}, à vol d’oiseau | Car screen length: please check. |
| maps:voice.unit.*_many | {{value}} metres | {{value}} de mètres | « de » added for the CLDR « many » form, as instructed. It won't really happen in voice guidance. |
| home:onboarding.kit.country / home:ready.map / maps:download.group | Map of {{name}} | Carte : {{name}} | The colon form avoids « de France / du Maroc / des États-Unis ». |
| maps:country.allRegions | All of {{name}} | Tout le territoire : {{name}} | Same agreement problem. Okay? |
| prepare:kit.sources | …as Ready.gov and Spain's Civil Protection advise. | …comme le recommandent Ready.gov et la Protection civile espagnole. | Please confirm. |
| prepare:kit.expires / reminders.body | Expires {{month}} | Expire en {{month}} | {{month}} is a formatted month (« mars 2027 »). « Périme en » is more colloquial. |
| prepare:meeting.secondary | Backup | Secours | Backup meeting point. It could be confused with « secours » = emergency services. Is « De repli » better? |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | Ex. : Ventoline, 2 bouffées en cas de crise | French brand spelling « Ventoline ». |
| prepare:meeting.detailsPlaceholder | …meet there at 6 pm. Wait 1 hour. | …on se retrouve là-bas à 18 h. Attendre 1 heure. | 6 pm becomes 18 h. Casual « on » inside the user's own example note. |
| prepare:plan.numbersFooter | Bank, cards, insurance, building manager… | Banque, cartes, assurance, syndic… | « syndic » is France-specific (Belgium too). Is it okay elsewhere? |
| prepare:kit.items.food.hint | Canned food, canned beans, nuts, crackers | Conserves, légumineuses en boîte, fruits secs, crackers | « fruits secs » = nuts here. In France it can also mean dried fruit. « fruits à coque »? |
| settings:unitsUS | US | US | Kept as is. « Américaines »? |
| settings:aboutName | Offgrid: Offline Survival Kit | Offgrid: Offline Survival Kit | Kept as the product name (no French colon spacing). Should the subtitle be translated? |
| settings:creditsIntro / creditsWarranty | GPL notice | Standard French wording of the GPL notice | Unofficial translation of the GPL text. English stays authoritative. |
| common:tabs.library | Library | Bibliothèque | Longer than the English tab label. Please check it fits. |
| common:actions.done | Done | OK | iOS French uses « OK » for Done. « Terminé » is used for the status. |
| catalog:resources.zimgit-food-preparation_en.title | Food for Preppers | Nourriture pour survivalistes | « prepper » is often left in English in French. |
| catalog:resources.canadian-prepper_en_bugoutroll.title | Canadian Prepper: Bug Out Roll | Canadian Prepper : Bug Out Roll | Video series title kept in English. The others got a French subtitle. Is that consistent enough? |
| catalog:categories.*.tiers.2.name | Comprehensive | Complet | Tier names Essentiel / Standard / Complet. « Complet » also appears in « Complète (sans images) » for Wikipédia. |
| system:ios.NSLocationWhenInUseUsageDescription | Offgrid uses your location… also with the screen locked while you navigate. | Offgrid utilise votre position… y compris écran verrouillé pendant la navigation. | App Store review text. Please confirm. |
