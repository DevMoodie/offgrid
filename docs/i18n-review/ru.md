# Russian (ru) — strings for a native speaker to check
Register and conventions chosen: the user is «вы» (lowercase). Buttons use the infinitive, as iOS/Android Russian UI does («Загрузить», «Удалить», «Позвонить»); instructions in body text use the imperative вы-form («Загрузите…», «Повторите…»). "Download" is always «загрузить/загрузка», never «скачать». "Emergency kit/bag" is always «тревожный чемоданчик», "offline" is «офлайн», ё is used throughout. Names of places, archives and contacts are quoted «…» or put after a colon so they never need to be declined (e.g. «Карта: {{name}}», «{{from}} → {{to}}»).

| Key | English | Russian | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | Позвонить {{number}} | Safety-critical, please confirm. I chose this over «Позвонить в 112» / «Позвонить по номеру 112», which are more natural but longer. Also used in maps:emergency.call, maps:place.callNumber, alerts:detail.call. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | Позвонить {{number}} (скорая) | Safety-critical, please confirm. Is «скорая» clear enough, or should it be «скорая помощь»? Same text in maps:emergency.callAmbulance. |
| home:crisis.callPolice | Call {{number}} (police) | Позвонить {{number}} (полиция) | Safety-critical, please confirm. Same text in maps:emergency.callPolice. |
| home:crisis.callLabel | Call emergency services | Позвонить в экстренные службы | Safety-critical, please confirm. |
| home:crisis.callLabelAmbulance | Call an ambulance | Вызвать скорую помощь | Safety-critical, please confirm. |
| home:crisis.callPill | Call | Позвонить | Small pill button: is «Позвонить» too long? «Вызов» is the shorter option. |
| home:crisis.nearby | Emergency services nearby | Экстренные службы рядом | Safety-critical, please confirm. |
| maps:emergency.title | Emergency | Экстренная помощь | Also used for maps:controls.emergency. The English footer (maps:points.footer) says the list is "under SOS", so I kept «SOS» there. Should the screen title be «SOS» too, so the two match? |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}}: единого номера экстренных служб нет, это номер скорой помощи. | Safety-critical, please confirm. |
| maps:emergency.source | …in an emergency, call {{number}}. | …в экстренной ситуации звоните {{number}}. | Safety-critical, please confirm. |
| maps:call.failedBody | If this device can't make calls, dial {{number}} from another phone. | Если с этого устройства нельзя звонить, наберите {{number}} с другого телефона. | Safety-critical, please confirm. |
| maps:place.emergencyYes | Emergency room | Есть приёмное отделение | Safety-critical, please confirm. Is «приёмное отделение» the right term for a hospital emergency department, or is «экстренное отделение» / «травмпункт» more expected? |
| maps:kind.defibrillator | Defibrillator | Дефибриллятор | Safety-critical. I chose the full word over «АНД». Is that right? |
| maps:kind.shelter | Shelter | Укрытие | Safety-critical. The OSM tag covers both shelters and emergency refuges. Would «Пункт временного размещения» be better? It is the official term, but much longer. |
| maps:kind.assembly_point | Assembly point | Пункт сбора | Safety-critical, please confirm. Is this the official term (vs «сборный эвакуационный пункт»)? |
| maps:kind.clinic | Health center | Поликлиника | Is this OK for clinics outside Russia? |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}} уровень · {{what}} | Safety-critical. Gives «Оранжевый уровень · Ветер». Is «уровень опасности» needed for clarity? levelName/levelChip are masculine so that they agree with «уровень». |
| alerts:disclaimer | …follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | …следуйте оповещениям властей на телефоне (Cell Broadcast) и звоните {{number}}. | Safety-critical, please confirm. Is «Cell Broadcast» understood, or should it be «экстренные оповещения»? |
| alerts:window.from / window.until | from {{from}} / until {{to}} | начало: {{from}} / окончание: {{to}} | {{from}}/{{to}} are phrases such as «сегодня в 14:00», and «с сегодня в 14:00» is ungrammatical, so I used labels. Please check. |
| alerts:quakeNote | The earthquake has already happened. There may be aftershocks… | Землетрясение уже произошло. В ближайшие часы и дни возможны повторные толчки. | Safety-critical, please confirm. |
| alerts:offer.privacy | …only gets the grid square of about 10 km… | …получает только квадрат сетки размером около 10 км… | Privacy wording: please confirm that it is accurate and clear. |
| assistant:map.forCallTitle | For {{number}}: where you are | Для звонка в {{number}}: где вы находитесь | Safety-critical, please confirm. |
| assistant:map.forCallIntro | Read it in this order: … | Читайте в таком порядке: город или район, ближайший ориентир и, если спросят, координаты. | Safety-critical, please confirm. |
| assistant:map.landmark | {{distance}} from {{name}} | {{distance}} от ориентира: {{name}} | This is read aloud to a dispatcher. Is it natural enough? |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position… | Когда вы звоните в {{number}} с мобильного, телефон обычно сам передаёт ваше местоположение в экстренную службу… | Safety-critical, please confirm. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}… | Если вы не можете безопасно вернуться по своим следам, оставайтесь на месте и звоните {{number}}… | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | Сначала следуйте официальным указаниям: иногда безопаснее всего оставаться в помещении… | Safety-critical, please confirm. |
| assistant:map.nearPlace / alongTitle / routeAlertsTitle | {{kinds}} near {{place}} / … on the way to {{to}} | {{kinds}} рядом с «{{place}}» / … по пути к «{{to}}» | I left the place names in quotes and did not decline them, so the case does not agree. Acceptable? {{kinds}} is a comma-separated list of singular labels, e.g. «Аптека, Больница». |
| assistant:map.missing.noSaved / missing.noRoute | …tell me "save where I am as the car" / e.g. "petrol stations on the way to Valencia" | …скажите: «сохрани, где я, как машину» / например: «заправки по пути в Валенсию» | These are example commands. I don't know whether the assistant's intent parser understands Russian phrasing, and the first phrase sounds awkward. |
| assistant:empty.bodyNoModel | Without an AI model I answer vital emergencies… | Без модели ИИ я отвечаю на вопросы о жизненно опасных ситуациях… | "vital emergencies" is paraphrased. Please check. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | Как сделать СЛР взрослому? | Safety-critical. Is «СЛР» widely understood, or is «сердечно-лёгочную реанимацию» better? |
| assistant:suggestions.waterBleach | How do I disinfect water with bleach? | Как обеззаразить воду хлорным отбеливателем? | Safety-critical: is «хлорный отбеливатель» (vs «хлорка», «Белизна») the right term? |
| assistant:suggestions.call112 | What should I say when I call 112? | Что говорить, когда звонишь в 112? | Uses «ты»-style generic phrasing because it is the user's own question. Please confirm this is OK. |
| common:health.disclaimer | Reference information, not medical advice… | Справочная информация, а не медицинская консультация. В экстренной ситуации обратитесь за профессиональной помощью. | Safety-critical, please confirm. |
| guide:title | Emergency guide | Экстренный справочник | Is «Справочник на случай ЧС» better? |
| guide:vital | Vital | Жизненно важно | A badge: may be too long. |
| guide:sections.13 | Coping | Психологическая поддержка | I interpreted "coping" as psychological coping. Please confirm. |
| guide:sections.14 | Home and personal safety | Безопасность дома и личная безопасность | Long for a section heading. |
| common:tabs.library | Library | Библиотека | Tab label: may be too long. «Книги» is shorter and matches the reader's wording ("your books"). |
| common:tabs.assistant | Assistant | Помощник | Tab label: may be tight. |
| common:tabs.home | Home | Главная | Please confirm. |
| common:downloads.missing_one | A download is missing from this device… | {{count}} загрузка пропала с устройства… | Russian _one also covers 21, 31…, so I added {{count}}. The same applies to updates:homeTitle_one, downloadsRow_one, blocked_one and library:searchScope_one. |
| library:redundant.title_one / body_one | You no longer need "{{name}}" | Архив «{{name}}» больше не нужен | This form uses the name, not the count. It would read oddly at 21 or 31 redundant archives, which is unlikely. |
| common:downloads.wifi.useMobileData / useMobileDataAll | Use cellular data / … for all | Через мобильный интернет / Всё через мобильный интернет | Button labels: may be too long, and the phrasing has no verb. |
| common:included.label | Included | Включено | Badge: please check that the meaning comes across (the content is already inside another archive). |
| home:ready.complete | Complete | Дополнить | A button that opens onboarding to download what's missing. |
| home:onboarding.welcomeTitle | Your kit for when the internet is gone | Ваш набор на случай, когда пропадёт интернет | Is «набор» right here? |
| home:ready.kit / prepare:kit.title | Emergency bag / Emergency kit | Тревожный чемоданчик | The kit is a home supply for 72 h to 2 weeks, not only a grab bag. Would «Запас на случай ЧС» be better? |
| prepare:fields.*Placeholder | E.g. Ana López / Lucas / Ventolin / 6 pm | Например, Анна Иванова / Миша / Вентолин / 18:00 | I localized the example names and used the 24-hour clock. I kept the Spanish-format phone numbers (600 123 456) unchanged. |
| prepare:item.reminder | We'll remind you at the start of {{month}}… | Мы напомним вам в начале месяца ({{month}}), чтобы вы успели заменить его. | {{month}} comes from Intl in the nominative case, so I avoided declining it. «его» assumes a masculine item. |
| prepare:kit.quantity.food | {{days}} days · {{kcal}} kcal | {{days}} дн. · {{kcal}} ккал | Abbreviated because {{days}} is not pluralized. |
| prepare:home.expired_* | {{count}} expired | {{count}} просрочен / просрочены / просрочено | There is no noun, so I had to guess the gender. |
| updates:deleteFirstBody | You can't use it until… | Вы не сможете пользоваться им… | «им» assumes a masculine or neuter {{title}}. |
| maps:voice.in | In {{distance}}, {{instruction}} | Через {{distance}} {{instruction}} | Spoken guidance. This depends on the case and capitalization of the engine's {{instruction}} text. |
| maps:carplay.go | Go | Поехали | CarPlay button. «Старт» is the shorter option. |
| maps:controls.recenter | Re-center | Вернуться к себе | Accessibility/button label. Please check. |
| maps:police.guardiaCivil | Guardia Civil | Guardia Civil | Left untranslated as a proper name. |
| settings:creditsWarranty | It comes with NO WARRANTY… | Она распространяется БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ… | Legal wording: I used the standard unofficial Russian GPL phrasing. |
| system:NSLocationWhenInUseUsageDescription | Offgrid uses your location… | Offgrid использует вашу геопозицию… | iOS permission prompt: please confirm. |
| catalog:categories.*.tiers.*.name | Essential / Standard / Comprehensive / Basic | Основное / Стандарт / Полное / Базовое | Level names. The neuter form assumes «содержание/собрание». |
| catalog:resources.wikibooks_en_all_nopic.title (and other Wiki* projects) | Wikibooks, Wikivoyage, Wiktionary… | Викиучебник, Викигид, Викисловарь, Викитека, Викицитатник, Викиверситет | I used the official Russian project names. Is that preferred over the Latin brand names? |
