# Korean (ko) — strings for a native speaker to check
Register and conventions chosen: polite 해요체 in all sentences (calm, friendly, like Toss/Kakao); bare nouns or noun phrases for buttons, tabs, titles (다운로드, 취소, 삭제, 설정). "Call {{number}}" = "{{number}}에 전화". Particles after placeholders use invariant ones (에, 의, 에서, 까지) or the bracket form 을(를) / 이(가) / (으)로.
Key terms: 응급처치 (first aid), 구급차, 자동심장충격기(AED), 대피소 (shelter), 집결지 (assembly point), 가족 비상 계획 (family plan), 비상용품 (emergency kit) / 비상 가방 (emergency bag), 경보 (warning/alert), 황색/주황색/적색 (alert levels), 재난문자 (cell broadcast), 긴급 지점 (emergency points), 경로 팩 (routing pack).

| Key | English | Korean | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | {{number}}에 전화 | Safety-critical, please confirm. "전화" vs "전화하기" vs "신고" for an emergency button. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | {{number}}에 전화(구급차) | Safety-critical, please confirm. |
| home:crisis.callPolice | Call {{number}} (police) | {{number}}에 전화(경찰) | Safety-critical, please confirm. |
| home:crisis.callLabel | Call emergency services | 긴급 서비스에 전화 | Safety-critical, please confirm. "긴급 서비스" is a literal rendering; Koreans may say "긴급 신고" or "119/112 신고". |
| home:crisis.callLabelAmbulance | Call an ambulance | 구급차 부르기 | Safety-critical, please confirm. Different form from the police label (경찰에 전화); OK or make parallel? |
| home:crisis.callPill | Call | 전화 | Safety-critical, please confirm. Tiny pill button. |
| home:crisis.nearby | Emergency services nearby | 주변 긴급 서비스 | Safety-critical, please confirm. |
| home:crisis.title | In an emergency | 긴급 상황 | Safety-critical, please confirm. |
| maps:emergency.call | Call {{number}} | {{number}}에 전화 | Safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}}에는 통합 긴급 전화번호가 없어요. 이 번호는 구급차 번호예요. | Safety-critical, please confirm. "통합 긴급 전화번호" for "single emergency number". |
| maps:emergency.source | OpenStreetMap data and, in some countries, official health registers. It may be incomplete or out of date: in an emergency, call {{number}}. | OpenStreetMap 데이터와 일부 국가의 공식 보건 등록 정보예요. 불완전하거나 최신이 아닐 수 있어요. 긴급 상황에서는 {{number}}에 전화하세요. | Safety-critical, please confirm. |
| maps:emergency.shareMessage | My position: {{coords}} (UTM {{utm}}), accuracy ± {{accuracy}}, at {{time}}. {{url}} | 내 위치: {{coords}} (UTM {{utm}}), 정확도 ± {{accuracy}}, {{time}} 기준. {{url}} | Safety-critical, please confirm. Sent by SMS to others. |
| maps:emergency.category.security | Safety | 치안·소방 | Category covers police, fire stations and military; "안전" felt too vague. |
| maps:call.failedBody | If this device can’t make calls, dial {{number}} from another phone. | 이 기기로 전화를 걸 수 없다면 다른 전화로 {{number}}에 거세요. | Safety-critical, please confirm. |
| maps:kind.clinic | Health center | 보건소 | In Korea 보건소 is a public health centre; OSM "clinic" is broader (의원/클리닉). |
| maps:kind.defibrillator | Defibrillator | 자동심장충격기(AED) | Official Korean term; confirm length fits map labels. |
| maps:kind.ambulance_station | Ambulance station | 구급대 | Or 119안전센터? Kept generic since the app is not Korea-specific. |
| maps:kind.townhall | Town hall | 시청·구청 | Covers all municipal halls; maybe 관공서 or 시·군·구청. |
| maps:kind.community_centre | Community center | 주민센터 | Korean 주민센터 is a specific administrative office; maybe 커뮤니티 센터. |
| maps:police.* | Guardia Civil / National Police / Local Police / Regional Police | Guardia Civil(치안경비대) / 국가경찰 / 지역경찰 / 자치주 경찰 | Spanish police forces; confirm usual Korean renderings. |
| alerts:levelName.* / alerts:levelChip.* | Yellow / Orange / Red | 황색 / 주황색 / 적색 | Safety-critical, please confirm. Korea's KMA uses 주의보/경보, not colour levels; colour names chosen to match MeteoAlarm. |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}} 경보 · {{what}} | Safety-critical, please confirm. Yields e.g. "주황색 경보 · 강풍". |
| alerts:disclaimer | Offgrid doesn't issue alerts: … follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | Offgrid는 경보를 발령하지 않아요. … 휴대폰으로 오는 당국의 재난문자(셀 브로드캐스트)를 따르고 {{number}}에 전화하세요. | Safety-critical, please confirm. "재난문자" for cell broadcast. |
| alerts:detail.instruction | What to do | 행동 요령 | Safety-critical, please confirm. Standard Korean disaster term. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks … | 지진은 이미 발생했어요. 앞으로 몇 시간에서 며칠 동안 여진이 있을 수 있어요. | Safety-critical, please confirm. |
| alerts:hazard.tsunami | Tsunami | 지진해일 | KMA official term; "쓰나미" is more common colloquially. |
| alerts:hazard.dust | Dust | 황사·먼지 | Added 황사 (yellow dust); confirm it's not misleading for non-Asian dust events. |
| alerts:hazard.coastal | Coastal events | 해안 현상 | Literal; maybe 해안 위험 or 풍랑·너울. |
| alerts:offer.privacy | … the grid square of about 10 km you're in … | … 약 10km 크기의 격자 칸만 받아요 … | Technical privacy wording; check clarity. |
| alerts:quakeTitle | Earthquake M {{mag}} | 규모 {{mag}} 지진 | Dropped the "M"; Korean news uses "규모 5.0 지진". |
| assistant:map.forCallTitle | For {{number}}: where you are | {{number}} 신고용: 현재 위치 | Safety-critical, please confirm. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | 이 순서대로 읽으세요: 시·동네, 근처의 눈에 띄는 장소, 그리고 물어보면 좌표. | Safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself. … | 휴대폰으로 {{number}}에 전화하면 보통 휴대폰이 자동으로 위치를 긴급 상황실에 보내요. … | Safety-critical, please confirm. "긴급 상황실" for emergency centre (Korea: 119종합상황실). |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | 온 길을 안전하게 되돌아갈 수 없다면 그 자리에 머물고 {{number}}에 전화하세요. 움직이면 찾기 더 어려워져요. | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside. … | 먼저 공식 지시를 따르세요. 실내에 머무는 것이 가장 안전할 때도 있어요. … | Safety-critical, please confirm. |
| assistant:map.onDutyNote | OpenStreetMap doesn't know which pharmacies are on duty today … | OpenStreetMap은 오늘 문을 연 당번 약국을 알지 못해요 … | "당번 약국" is understood in Korea (휴일지킴이약국 is the official name); confirm. |
| assistant:map.dusk | Usable light until {{time}} (end of civil twilight) | {{time}}까지 밝음(시민 박명 종료) | "시민 박명" is the technical term; maybe too technical. |
| assistant:map.missing.noSaved | … Next time tell me “save where I am as the car”. | … 다음에는 “지금 위치를 자동차로 저장해 줘”라고 말해 주세요. | Functional: the assistant's map-intent parser only understands Spanish/English phrases, so this Korean command may not work. |
| assistant:map.missing.noRoute | … e.g. “petrol stations on the way to Valencia”. | … 예: “발렌시아 가는 길에 있는 주유소”. | Same parser limitation; kept Valencia as in English. |
| assistant:suggestions.* | (23 suggested questions) | (translated) | Functional: suggestions are matched to guide cards by search in Spanish/English only; Korean text may not land on the card. Please confirm natural phrasing too. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | 성인 심폐소생술은 어떻게 하나요? | Safety-critical, please confirm. |
| assistant:suggestions.choking | Someone is choking, what do I do? | 누가 목에 뭐가 걸렸어요. 어떻게 하죠? | Safety-critical, please confirm. Colloquial; maybe "기도가 막혔어요". |
| assistant:suggestions.waterBleach | How do I disinfect water with bleach? | 락스로 물을 소독하려면 어떻게 하나요? | "락스" is a brand-become-generic for bleach; maybe "표백제". |
| assistant:suggestions.call112 | What should I say when I call 112? | 112에 전화하면 뭐라고 말해야 하나요? | In Korea 112 is police only (119 is fire/ambulance); the suggestion is shown only where 112 is the emergency number, but Korean readers may read it as "police". |
| assistant:empty.disclaimer | AI can make mistakes. Double-check what matters and, for health questions, consult a professional. | AI는 실수할 수 있어요. 중요한 내용은 다시 확인하고, 건강 관련 질문은 전문가와 상담하세요. | Safety-critical, please confirm. |
| assistant:empty.bodyNoModel | Without an AI model I answer vital emergencies with the guide's cards … | AI 모델이 없으면 생명이 걸린 긴급 상황은 가이드 카드로 … 답해요 … | "vital emergencies" = "생명이 걸린 긴급 상황"; check. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | 참고용 정보이며 의학적 조언이 아니에요. 응급 상황에서는 전문가의 도움을 받으세요. | Safety-critical, please confirm. |
| guide:intro | Short emergency texts, from official sources or written from them, always available offline. They don't replace a call to the emergency number. | 공식 출처의 글이나 이를 바탕으로 쓴 짧은 긴급 안내문으로, 언제든 오프라인으로 볼 수 있어요. 긴급 전화를 대신하지는 않아요. | Safety-critical, please confirm. |
| guide:vital | Vital | 필수 | Badge for life-critical cards; maybe "생명" or "긴급" is clearer. |
| guide:sections.13 | Coping | 마음 돌보기 | Psychological coping; confirm tone. |
| guide:sections.1 | First aid | 응급처치 | Safety-critical, please confirm. |
| common:tabs.assistant | Assistant | 어시스턴트 | Tab length (5 syllables); alternative "도우미" is shorter. |
| common:tabs.courses | Courses | 강좌 | Or "코스"/"학습". |
| prepare:title | Preparedness | 재난 대비 | Section title; "대비" alone might be enough. |
| prepare:kit.title | Emergency kit | 비상용품 | Distinguished from home:ready.kit "Emergency bag" = 비상 가방; confirm both. |
| prepare:meeting.primary / secondary | Main / Backup | 1차 / 2차 | Meeting points; maybe 기본 / 예비. |
| prepare:plan.numbersFooter | Bank, cards, insurance, building manager… Never store passwords or PINs. | 은행, 카드, 보험, 관리사무소… 비밀번호나 PIN은 절대 저장하지 마세요. | Security warning; confirm. |
| prepare:fields.contact.phonePlaceholder | E.g. 600 123 456 | 예: 600 123 456 | Kept the Spanish-format example number; maybe use 010-1234-5678. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | 예: 벤토린, 발작 시 2회 흡입 | Health example; confirm 발작 for asthma attack. |
| prepare:kit.sources | Rough amounts: 4 L (about 1 gallon) of water per person per day, as Ready.gov and Spain's Civil Protection advise. | 대략적인 양: Ready.gov와 스페인 시민보호청 권고에 따라 1인당 하루 물 4L(약 1갤런). | "스페인 시민보호청" for Protección Civil; confirm. |
| prepare:kit.items.stove.hint | Outdoors or with good ventilation only | 실외나 환기가 잘 되는 곳에서만 사용 | Safety-critical (CO risk), please confirm. |
| prepare:kit.items.candles.hint | Never leave a candle unattended | 켜 둔 양초를 절대 혼자 두지 마세요 | Safety-critical (fire risk), please confirm. |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}} 앞에서 {{instruction}} | Voice guidance; the turn instruction comes from the routing engine and may not be in Korean. |
| maps:guidance.straightLine | As the crow flies: it doesn’t follow roads or paths | 직선 방향: 도로나 길을 따르지 않아요 | Idiom replaced by 직선; confirm. |
| maps:carplay.lineTo | Head {{dir}}, as the crow flies | {{dir}}쪽으로 직선 이동 | {{dir}} is 북/북동/…; check "북동쪽으로". |
| maps:points.footer | … The full list, sorted by distance, is under SOS. | … 거리순 전체 목록은 SOS에 있어요. | Depends on what the SOS button is labelled in the UI. |
| home:ready.label | ready | 준비됨 | Small overline after "3/6"; confirm. |
| home:onboarding.pointMaps | Your country's map, with routes, hospitals, pharmacies and drinking water | 경로, 병원, 약국, 식수 정보가 담긴 우리나라 지도 | "우리나라" reads as "Korea" to many Koreans; maybe "내 나라" or "거주 국가". |
| settings:aboutPrice | One-time purchase. No ads, no subscriptions, no tracking. | 한 번 구매로 끝. 광고, 구독, 추적 없음. | Marketing tone; maybe "1회 구매". |
| settings:creditsIntro | Offgrid is free software: … GNU General Public License, version 3 or (at your option) any later version. | … GNU 일반 공중 사용 허가서 버전 3 또는 (선택에 따라) 그 이후 버전 … | Legal text; "GNU 일반 공중 사용 허가서" is the common Korean name. |
| system:ios.NSLocationWhenInUseUsageDescription | Offgrid uses your location to show you on the offline maps … also with the screen locked while you navigate. | Offgrid는 오프라인 지도에 내 위치를 표시하고 … 내비게이션 중에는 화면이 잠겨 있어도 사용해요. | App Store review-relevant; confirm. |
| catalog:resources.zimgit-food-preparation_en.title | Food for Preppers | 프레퍼를 위한 식량 | "프레퍼" (prepper) is a loanword not everyone knows. |
| catalog:resources.canadian-prepper_en_bugoutroll.title | Canadian Prepper: Bug Out Roll | Canadian Prepper: 대피용 롤 | "Bug out roll" has no Korean equivalent. |
| catalog:resources.zimgit-knots_en.description | Illustrated guides to knots, lashings, ladders and sutures. | 매듭, 결속, 사다리, 봉합에 관한 그림 가이드. | "ladders" (rope ladders) and "sutures" literal. |
| catalog:categories.4.tiers.2.description | Self-sufficiency: homesteading videos and classic agricultural texts. | 자급자족: 자급 농가 생활 영상과 고전 농업 문헌. | "homesteading" approximated. |
| catalog:resources.cd3wdproject.org_en_all.title | CD3WD: Appropriate Technology | CD3WD: 적정 기술 | 적정 기술 is the standard term; confirm. |
