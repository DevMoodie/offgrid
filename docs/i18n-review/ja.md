# Japanese (ja) — strings for a native speaker to check
Register and conventions chosen: です/ます for full sentences; terse noun/verb-stem labels for buttons, tabs and titles (削除, 再試行, 地図に表示). Standard iOS/Android terms (設定, キャンセル, ダウンロード, モバイルデータ通信, Wi‑Fi). Key terms: alerts 公式アラート / weather warning 警報; family plan 家族の防災計画; emergency kit 防災セット, emergency bag 非常用持ち出し袋; routing pack ナビデータ; emergency points 緊急地点; first aid 応急手当; defibrillator AED; shelter 避難所; meeting point 集合場所. Emergency numbers kept as app placeholders (no 119/110 hard-coded).

| Key | English | Japanese | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | {{number}}に電話 | safety-critical, please confirm. Main SOS button. |
| home:crisis.callPill | Call | 電話 | safety-critical, please confirm. Tiny pill; 発信 is an alternative. |
| home:crisis.callLabel | Call emergency services | 緊急通報する | safety-critical, please confirm. Accessibility label. |
| home:crisis.callLabelAmbulance | Call an ambulance | 救急車を呼ぶ | safety-critical, please confirm. |
| home:crisis.callLabelPolice | Call the police | 警察を呼ぶ | safety-critical, please confirm. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | {{number}}に電話（救急車） | safety-critical, please confirm. |
| home:crisis.nearby | Emergency services nearby | 近くの緊急施設 | Covers hospitals, police, water, shelters; unsure 緊急施設 is the most natural label. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}}には共通の緊急通報番号がありません。これは救急車の番号です。 | safety-critical, please confirm. Japan itself is such a country (110/119). |
| maps:emergency.source | OpenStreetMap data and, in some countries, official health registers. It may be incomplete or out of date: in an emergency, call {{number}}. | OpenStreetMapのデータと、一部の国では公的な医療機関の登録情報です。不完全だったり古かったりする場合があります。緊急時は{{number}}に電話してください。 | safety-critical, please confirm. |
| maps:emergency.shareMessage | My position: {{coords}} (UTM {{utm}}), accuracy ± {{accuracy}}, at {{time}}. {{url}} | 現在地：{{coords}}（UTM {{utm}}）、精度 ± {{accuracy}}、{{time}}時点。{{url}} | safety-critical, please confirm. Sent to other people by SMS/share. |
| maps:call.failedBody | If this device can’t make calls, dial {{number}} from another phone. | このデバイスで電話をかけられない場合は、別の電話から{{number}}にかけてください。 | safety-critical, please confirm. |
| maps:place.emergencyYes | Emergency room | 救急外来あり | safety-critical, please confirm. Hospital attribute; 救急指定 might be more familiar. |
| maps:kind.ambulance_station | Ambulance station | 救急隊 | No exact Japanese equivalent (ambulances are based at fire stations); 救急ステーション is an option. |
| maps:kind.defibrillator | Defibrillator | AED | Chose the term used on Japanese signage. |
| maps:police.guardiaCivil | Guardia Civil | Guardia Civil（治安警備隊） | Spanish proper name kept with a gloss; is the gloss right? |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | この順に読み上げてください：市区町村や地区、近くの目印、聞かれたら座標。 | safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself… | 携帯電話から{{number}}に電話すると、通常は電話が自動で位置情報を緊急通報センターに送ります。… | safety-critical, please confirm. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | 安全に来た道を戻れない場合は、その場にとどまり{{number}}に電話してください。動き回ると見つけてもらいにくくなります。 | safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | まず公的機関の指示に従ってください。屋内にとどまるのが最も安全な場合もあります。… | safety-critical, please confirm. |
| assistant:map.missing.noSaved | …Next time tell me “save where I am as the car”. | …次は「現在地を車として保存して」と言ってください。 | The quoted phrase must match what the assistant's intent parser understands in Japanese; may not trigger. |
| assistant:map.missing.noRoute | …e.g. “petrol stations on the way to Valencia”. | …例：「バレンシアまでの途中にあるガソリンスタンド」 | Same: example query must work with the parser. Kept Valencia. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | 大人への心肺蘇生（CPR）のやり方は？ | safety-critical, please confirm. |
| assistant:suggestions.choking | Someone is choking, what do I do? | 人が窒息しています。どうすればいいですか？ | safety-critical, please confirm. 喉に物が詰まった may be more natural. |
| assistant:suggestions.oilFire | The oil in the pan has caught fire | フライパンの油に火がつきました | 天ぷら油火災 is the common Japanese term; kept literal. |
| assistant:suggestions.call112 | What should I say when I call 112? | 112に電話したら何を伝えればいいですか？ | Kept 112 as in English; in Japan this would be 119/110. |
| assistant:empty.disclaimer | AI can make mistakes. Double-check what matters and, for health questions, consult a professional. | AIは間違えることがあります。大切なことは確認し、健康に関する質問は専門家に相談してください。 | safety-critical, please confirm. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | 参考情報であり、医学的な助言ではありません。緊急時は専門家の助けを求めてください。 | safety-critical, please confirm. |
| alerts:disclaimer | Offgrid doesn't issue alerts… follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | Offgridは警報を発表しません。…必ずスマートフォンに届く公的機関の警報（緊急速報）に従い、{{number}}に電話してください。 | safety-critical, please confirm. "cell broadcast" rendered as 緊急速報 (Japanese users know 緊急速報メール/エリアメール). |
| alerts:title | Official alerts | 公式アラート | Feature name; 防災情報 or 公式警報 are alternatives. |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}}警報 · {{what}} | Renders e.g. 黄色警報 · 大雨. In JMA terms yellow ≈ 注意報 level; "黄色警報" may sound odd. |
| alerts:levelName.yellow | Yellow | 黄色 | Used inside warningTitle and as chips; 黄 vs 黄色. |
| alerts:hazard.coastal | Coastal events | 高潮・高波 | Interpretation of a vague MeteoAlarm category. |
| alerts:hazard.heat | Heat | 高温 | Could be 猛暑 / 熱中症. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks over the coming hours and days. | 地震はすでに発生しました。今後数時間から数日の間、余震が起きるおそれがあります。 | safety-critical, please confirm. |
| alerts:detail.meteoalarmDelay | Time delays between this website and the www.meteoalarm.org website are possible… | このウェブサイトと www.meteoalarm.org の間で、時間のずれが生じる場合があります。… | Legally required MeteoAlarm notice; please check fidelity. |
| alerts:offer.privacy | …our server only gets the grid square of about 10 km you're in… | …当社のサーバーが受け取るのは現在地を含む約10 km四方の区画だけです。… | Privacy promise; confirm 約10 km四方 reads correctly. |
| alerts:settings.quakesBody | Magnitude 4.5 or more within 100 km, or 6 or more within 500 km. | 100 km以内でマグニチュード4.5以上、または500 km以内でマグニチュード6以上。 | Japanese users know 震度 more than magnitude; kept magnitude as in English. |
| maps:guidance.straightLine | As the crow flies: it doesn’t follow roads or paths | 直線表示：道路や道に沿っていません | safety-critical, please confirm. Must be clear this is not a route. |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}}先、{{instruction}} | Spoken TTS; instruction text comes from the routing engine. |
| maps:carplay.lineTo | Head {{dir}}, as the crow flies | {{dir}}へ直進（直線） | Shown in CarPlay with a compass direction. |
| maps:controls.recenter | Re-center | 現在地に戻る | Interpreted as re-center on user. |
| prepare:kit.sources | Rough amounts: 4 L (about 1 gallon) of water per person per day, as Ready.gov and Spain's Civil Protection advise. | 目安：Ready.govとスペインの市民保護局の推奨では、水は1人1日4 L（約1ガロン）。 | Japanese guidance is 3 L/day; kept English figure. Is 市民保護局 the right name for Protección Civil? |
| prepare:kit.title | Emergency kit | 防災セット | Kit = home stockpile + bag; 防災セット vs 備蓄品. |
| prepare:home.attention_other | {{count}} expiring soon | {{count}}点がまもなく期限切れ | Counter 点 for kit items. |
| prepare:meeting.primary | Main | 第一 | Short label for the main meeting point; 第一集合場所 may be clearer. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | 例：発作時に吸入薬を2回 | Dropped brand name Ventolin (sold as サルタノール in Japan). |
| prepare:kit.items.stove.hint | Outdoors or with good ventilation only | 屋外か換気の良い場所でのみ使用 | safety-critical, please confirm (CO risk). |
| guide:vital | Vital | 命に関わる | Badge on life-critical guide cards; may be long for a chip. |
| guide:sections.13 | Coping | 心のケア | Interpretation (psychological coping). |
| common:tabs.assistant | Assistant | アシスタント | 6 characters, may be long for a tab. |
| settings:unitsUS | US | ヤード・ポンド法 | Longer than English; 米国式 is shorter. |
| maps:kind.college | College | 専門学校 | "College" is ambiguous (短大/専門学校/カレッジ). |
