# Turkish (tr) — strings for a native speaker to check
Register and conventions chosen: polite "siz" throughout (sentences use imperatives like "Arayın", "İndirin"); buttons and menu items use the short iOS/Android Turkish forms ("İptal", "Sil", "İndir", "Tekrar dene", "Ayarlar'ı aç"). Library tab = "Kitaplık", software libraries = "kütüphane", emergency kit/bag = "Acil durum çantası", family meeting point = "buluşma noktası", OSM assembly point = "toplanma alanı". Numbers are Turkish-formatted (4,5; 50.000; "%{{pct}}" with the sign before the number). "Wikipedia" kept as the brand name everywhere (not "Vikipedi"). Placeholders never take a suffix; the call button pattern is "Ara: {{number}}" and in sentences "{{number}} numarasını arayın".

| Key | English | Turkish | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | Ara: {{number}} | Safety-critical, please confirm. "112'yi ara" would be more natural but the number varies (112/911/155…), so a suffix can't be attached. The same pattern is used in home:crisis.callAmbulance/callPolice, maps:emergency.call*, maps:place.callNumber, alerts:detail.call |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | Ara: {{number}} (ambulans) | Safety-critical, please confirm |
| home:crisis.callLabel | Call emergency services | Acil servisleri ara | Safety-critical, please confirm. Accessibility label |
| home:crisis.callLabelAmbulance | Call an ambulance | Ambulans çağır | Safety-critical, please confirm |
| home:crisis.nearby | Emergency services nearby | Yakındaki acil servisler | Safety-critical. "Acil servis" can also mean a hospital ER; please confirm it reads as "emergency services" here |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}} için tek bir acil durum numarası yok: bu, ambulans numarasıdır. | Safety-critical, please confirm |
| maps:call.failedBody | If this device can't make calls, dial {{number}} from another phone. | Bu cihaz arama yapamıyorsa {{number}} numarasını başka bir telefondan arayın. | Safety-critical, please confirm |
| maps:emergency.source | …may be incomplete or out of date: in an emergency, call {{number}}. | …Eksik veya güncel olmayabilir: acil durumda {{number}} numarasını arayın. | Safety-critical, please confirm |
| alerts:disclaimer | …follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | …yetkililerin telefonunuza gönderdiği acil durum uyarılarına (hücre yayını) uyun ve {{number}} numarasını arayın. | Safety-critical. "Cell broadcast" has no well-known Turkish name; iOS/Android Turkish call it "Acil Durum Uyarıları" / "Kablosuz acil durum uyarıları". Please confirm "hücre yayını" or suggest the term users know |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself… | Cep telefonundan {{number}} numarasını aradığınızda telefon genellikle konumunuzu acil çağrı merkezine kendiliğinden gönderir… | Safety-critical. Is "acil çağrı merkezi" the right term (112 Acil Çağrı Merkezi)? |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | Şu sırayla okuyun: şehir/ilçe veya mahalle, yakındaki bilinen bir yer ve sorarlarsa koordinatlar. | Safety-critical, please confirm. "Landmark" rendered as "yakındaki bilinen bir yer" |
| assistant:map.landmark | {{distance}} from {{name}} | {{distance}} uzaklıkta: {{name}} | Rephrased to avoid a dative suffix on {{name}}; this is read aloud to the operator, so check it sounds natural |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | Geldiğiniz yoldan güvenle geri dönemiyorsanız olduğunuz yerde kalın ve {{number}} numarasını arayın: hareket ederseniz sizi bulmak zorlaşır. | Safety-critical, please confirm |
| assistant:empty.disclaimer | AI can make mistakes. Double-check what matters and, for health questions, consult a professional. | Yapay zekâ hata yapabilir. Önemli konuları mutlaka doğrulayın; sağlıkla ilgili sorularda bir uzmana danışın. | Safety-critical, please confirm |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | Bilgi amaçlıdır, tıbbi tavsiye değildir. Acil bir durumda profesyonel yardım alın. | Safety-critical, please confirm |
| guide:intro | …They don't replace a call to the emergency number. | …Acil durum numarasını aramanın yerini tutmazlar. | Safety-critical, please confirm |
| assistant:suggestions.cpr | How do I do CPR on an adult? | Bir yetişkine nasıl kalp masajı (KPR) yapılır? | Safety-critical. Is "KPR" or "temel yaşam desteği" more familiar to the public? |
| assistant:suggestions.choking | Someone is choking, what do I do? | Birinin boğazına bir şey kaçtı, ne yapmalıyım? | Safety-critical. Avoided "boğuluyor" because it also means drowning |
| assistant:suggestions.heatStroke | How do I know if it is heatstroke? | Sıcak çarpması olduğunu nasıl anlarım? | Safety-critical, please confirm |
| assistant:suggestions.carbonMonoxide | How do I know if there is carbon monoxide? | Karbonmonoksit olup olmadığını nasıl anlarım? | Safety-critical, please confirm |
| maps:kind.defibrillator | Defibrillator | Defibrilatör (OED) | Safety-critical. Is "OED" (otomatik eksternal defibrilatör) known to the public? |
| maps:kind.assembly_point | Assembly point | Toplanma alanı | Safety-critical. AFAD term ("afet ve acil durum toplanma alanı"); please confirm |
| maps:emergency.category.supplies | Supplies | Malzeme | Short tab label; "İkmal" or "Erzak" are alternatives |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}} uyarı · {{what}} | Safety-critical. Gives "Turuncu uyarı · Rüzgâr", matching MGM's colour-coded warnings; please confirm |
| alerts:quakeTitle | Earthquake M {{mag}} | M {{mag}} deprem | Word order changed; please confirm |
| alerts:hazard.storm | Thunderstorms | Gök gürültülü sağanak | MGM term; could also be "Gök gürültülü fırtına" |
| alerts:hazard.heat / alerts:hazard.cold | Heat / Cold | Aşırı sıcak / Aşırı soğuk | Added "aşırı" so they read as hazards, not plain adjectives |
| alerts:hazard.volcano | Volcano | Yanardağ | Or "Volkan" |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks over the coming hours and days. | Deprem zaten oldu. Önümüzdeki saatlerde ve günlerde artçı sarsıntılar olabilir. | Safety-critical, please confirm |
| alerts:offer.privacy | …only gets the grid square of about 10 km you're in… | …yalnızca bulunduğunuz yaklaşık 10 km'lik ızgara karesini alır… | Is "ızgara karesi" clear for "grid square"? Also used in alerts:settings.positionBody and pushOnBody |
| alerts:window.fromTo | from {{from}} to {{to}} | {{from}} – {{to}} arası | Rephrased to avoid suffixes; check it reads well with dates ("bugün 14:00 – yarın 08:00 arası") |
| alerts:window.from / alerts:window.until | from {{from}} / until {{to}} | {{from}} itibarıyla / bitiş: {{to}} | Rephrased to avoid suffixes |
| alerts:settings.level | Notify from | Bildirim düzeyi | Means "notify from this level up"; please confirm it's clear |
| alerts:settings.trigger.push | Opening an alert | Uyarı açılırken | Short log label; unsure it's clear |
| alerts:detail.meteoalarmDelay | Time delays between this website and www.meteoalarm.org… | Bu web sitesi ile www.meteoalarm.org web sitesi arasında zaman farkları olabilir… | Legal notice MeteoAlarm requires; check whether MeteoAlarm publishes an official Turkish wording |
| assistant:map.onDutyNote | OpenStreetMap doesn't know which pharmacies are on duty today… | OpenStreetMap bugün hangi eczanelerin nöbetçi olduğunu bilmiyor: önce arayın veya en yakın eczanenin kapısındaki nöbetçi listesine bakın. | Adapted to the Turkish "nöbetçi eczane" system; please confirm |
| assistant:map.missing.noRoute | …e.g. "petrol stations on the way to Valencia". | …ör. "Valencia yolundaki benzin istasyonları". | The example query may only work if the offline map parser understands Turkish phrasing; kept Valencia to stay faithful |
| assistant:map.missing.noSaved | …tell me "save where I am as the car". | …bana "bulunduğum yeri araba olarak kaydet" deyin. | Same parser concern: does the no-model intent matcher understand Turkish commands? |
| assistant:map.rangeLast | With {{km}} km of range, the last one before is {{name}}, {{distance}} from the start. | {{km}} km menzille, menziliniz bitmeden önceki sonuncusu: {{name}}, başlangıçtan {{distance}} uzaklıkta. | Meaning of "the last one before" was ambiguous; please check |
| assistant:map.nearPlace | {{kinds}} near {{place}} | {{place}} yakınındaki {{kinds}} | {{kinds}} is a plural noun from another string; check the agreement |
| assistant:map.goTitle | Nearest {{kinds}} by travel time | Varış süresine göre en yakın {{kinds}} | Same {{kinds}} agreement concern |
| assistant:map.missing.noResults | I can't find any {{kinds}} near {{query}} in the installed maps. | Yüklü haritalarda {{query}} yakınında {{kinds}} bulunamadı. | Same {{kinds}} concern |
| assistant:map.goFirst | Take me to {{name}} | Yol tarifi: {{name}} | Rephrased to avoid a dative suffix on {{name}} (also goFirstTime, goPlace) |
| assistant:map.tripNoEmbassy | I can't find {{home}}'s embassy on the map. | Haritada {{home}} büyükelçiliği bulunamadı. | Relies on compound noun "Türkiye büyükelçiliği" without a suffix; check with other country names |
| assistant:map.routeAlertsTitle | Alerts on your route to {{to}} | {{to}} yolunuzdaki uyarılar | Please check |
| assistant:map.sunset / assistant:map.dusk | The sun sets at {{time}} / Usable light until {{time}} (end of civil twilight) | Gün batımı: {{time}} / Gün ışığının sonu: {{time}} (sivil alacakaranlığın bitişi) | Rephrased to avoid suffixes |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}} sonra {{instruction}} | Spoken TTS; {{instruction}} comes from the routing engine, so check it joins naturally |
| maps:markers.defaultName | Pin {{n}} | Raptiye {{n}} | "Raptiye" (Google Maps TR) vs "İğne"/"İşaret" |
| maps:points.footer | …The full list, sorted by distance, is under SOS. | …Uzaklığa göre sıralanmış tam liste SOS bölümünde. | Check that "SOS" matches the actual button label |
| maps:police.nacional / maps:police.autonomica | National Police / Regional Police | Ulusal Polis / Bölgesel Polis | Spanish police forces; Guardia Civil left untranslated |
| maps:kind.town / maps:kind.hamlet | Town / Hamlet | Kasaba / Mezra | No exact match to Turkish administrative units |
| library:starters.fire / library:starters.fever | Fire / Fever | Ateş yakma / Yüksek ateş | "Ateş" means both fire and fever, so both are expanded. These are search starters, so check they still find the right articles |
| guide:sections.13 | Coping | Stresle başa çıkma | Psychological coping; "Psikolojik dayanıklılık" is an alternative |
| guide:noteBy | Nomad Pocket's note | Nomad Pocket notu | Dropped the genitive to avoid "Pocket'ın/'in" |
| prepare:fields.contact.phonePlaceholder | E.g. 600 123 456 | Ör. 0532 123 45 67 | Example phone changed to a Turkish format (also valuePlaceholder "0850 123 45 67", names "Ayşe Yılmaz", "Emre"). Revert if examples should stay literal |
| prepare:meeting.detailsPlaceholder | E.g. If we can't reach each other, meet there at 6 pm. Wait 1 hour. | Ör. Birbirimize ulaşamazsak saat 18.00'de orada buluşalım. 1 saat bekleyelim. | Changed to 24-hour time and kept "we" forms throughout |
| prepare:kit.sources | …4 L (about 1 gallon) of water per person per day, as Ready.gov and Spain's Civil Protection advise. | …Ready.gov ve İspanya Sivil Koruma'nın önerdiği gibi kişi başı günde 4 L (yaklaşık 1 galon) su. | Kept faithful; AFAD gives similar guidance but isn't cited in the source |
| prepare:kit.items.tape.title | Duct tape and trash bags | Tamir bandı ve çöp poşetleri | "Tamir bandı" vs "Amerikan bandı" |
| prepare:kit.items.powerBank.title | Charged power bank | Dolu powerbank | Loanword; "taşınabilir şarj cihazı" is an alternative |
| prepare:reminders.body | {{item}} expires {{month}}. A good time to replace it. | Son kullanma tarihi yaklaşıyor: {{item}} ({{month}}). Yenilemek için iyi bir zaman. | Restructured to avoid suffixes; check the format of {{month}} |
| prepare:plan.addPerson | Add person | Aile üyesi ekle | "Kişi" is already used for contacts, so household members are "aile üyesi" |
| common:downloads.percent | {{pct}}% | %{{pct}} | Turkish puts the percent sign first; same in other *Pct strings |
| common:downloads.wifi.useMobileData | Use cellular data | Hücresel veri kullan | iOS wording; Android says "mobil veri" |
| common:included.openIncluding | Open "{{name}}" | Aç: "{{name}}" | Rephrased to avoid an accusative suffix |
| settings:creditsWarranty | It comes with NO WARRANTY, not even the implied warranty… | HİÇBİR GARANTİ VERİLMEZ; satılabilirlik veya belirli bir amaca uygunluk konusundaki zımni garanti dahi yoktur… | Legal text; check against the usual Turkish GPL wording |
| settings:aboutName | Offgrid: Offline Survival Kit | Offgrid: Offline Survival Kit | Product name left in English; confirm whether the store listing uses a Turkish subtitle |
| system:ios.NSLocationWhenInUseUsageDescription | Offgrid uses your location to show you on the offline maps… | Offgrid, sizi çevrimdışı haritalarda göstermek… için konumunuzu kullanır; navigasyon sırasında ekran kilitliyken de. | iOS permission prompt; please check the wording |
| catalog:resources.zimgit-food-preparation_en.title | Food for Preppers | Hazırlıklılar İçin Gıda | "Prepper" has no settled Turkish term |
| catalog:resources.canadian-prepper_en_bugoutroll.title | Canadian Prepper: Bug Out Roll | Canadian Prepper: Bug Out Roll | Video series names left in English (also Bug Out Concepts); "bug-out bag" translated as "tahliye çantası" in the description |
| catalog:courseSubjects.4.name | General studies | Genel kültür | Could also be "Genel konular" |
