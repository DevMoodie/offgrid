# Simplified Chinese (zh) — strings for a native speaker to check
Register and conventions chosen: mainland usage, 你 in the interface (the guide's cards keep their source's own 您 or 你), verb buttons of two to four characters (删除, 重试, 在地图上显示), full sentences with Chinese punctuation, a space between Chinese and Latin letters or digits. Standard iOS/Android terms (设置, 取消, 下载, 移动数据, Wi‑Fi for 无线局域网). Key terms: alerts 官方预警; family plan 家庭应急计划; emergency kit (home stockpile) 应急物资, emergency bag 应急包; routing pack 导航数据; emergency points 应急点; first aid 急救; defibrillator 除颤器; shelter 避难所; meeting point 集合地点, assembly point 紧急集合点. "Country" is 国家或地区. Phones set to Traditional Chinese get these strings too: they are written for the mainland, not for Taiwan or Hong Kong.

| Key | English | Chinese | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | 拨打 {{number}} | safety-critical, please confirm. Main SOS button. 120 in mainland China. |
| home:crisis.callPill | Call | 拨打 | safety-critical, please confirm. Tiny pill; 呼叫 is an alternative. |
| home:crisis.callLabel | Call emergency services | 拨打紧急电话 | safety-critical, please confirm. Accessibility label. |
| home:crisis.callLabelAmbulance | Call an ambulance | 呼叫救护车 | safety-critical, please confirm. |
| home:crisis.callLabelPolice | Call the police | 报警 | safety-critical, please confirm. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | 拨打 {{number}}（急救） | safety-critical, please confirm. Shown in mainland China, where 120 only sends ambulances. |
| home:crisis.callPolice | Call {{number}} (police) | 拨打 {{number}}（报警） | safety-critical, please confirm. 报警 is calling the police (110). |
| home:crisis.nearby | Emergency services nearby | 附近的应急服务 | Covers hospitals, police, water and shelters. |
| home:ready.complete | Complete | 去完成 | A button that opens the setup, not "completed": 去完成 or 继续设置? |
| alerts:title | Official alerts | 官方预警 | 预警 is the mainland term for weather warnings. |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}}预警 · {{what}} | Renders as 橙色预警 · 大风. China also has a blue level, which these sources don't use. |
| alerts:quakeTitle | Earthquake M {{mag}} | {{mag}} 级地震 | Renders as 5.2 级地震. |
| alerts:hazard.coastal | Coastal events | 沿海大浪 | A vague MeteoAlarm category (waves, surge). |
| alerts:disclaimer | Offgrid doesn't issue alerts: it shows those published by official services, and they may be late or not arrive. In an emergency, always follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | Offgrid 不发布预警，只显示官方机构发布的预警，这些预警可能延迟或无法送达。遇到紧急情况，请始终以手机收到的政府预警信息（小区广播）为准，并拨打 {{number}}。 | safety-critical, please confirm. "Cell broadcast" has no settled Chinese name. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks over the coming hours and days. | 地震已经发生。未来几小时到几天内可能发生余震。 | safety-critical, please confirm. |
| alerts:detail.instruction | What to do | 应对措施 | safety-critical, please confirm. |
| alerts:detail.meteoalarmDelay | Time delays between this website and the www.meteoalarm.org website are possible. For the most up-to-date awareness information as published by the participating National Meteorological and Hydrological Services, please refer to www.meteoalarm.org. | 本网站与 www.meteoalarm.org 网站之间可能存在时间延迟。如需参与的各国气象和水文部门发布的最新预警信息，请访问 www.meteoalarm.org。 | Legally required MeteoAlarm notice; please check fidelity. |
| alerts:offer.privacy | Your position stays on your phone. To alert you at once, our server only gets the grid square of about 10 km you're in; in the US, the NWS gets your area rounded to about 5 km. | 你的位置只保存在手机上。为了及时提醒你，我们的服务器只会收到你所在的约 10 公里见方的网格；在美国，NWS 会收到取整到约 5 公里的所在区域。 | Privacy promise; confirm the 10 km square reads correctly. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | 怎么给成人做心肺复苏？ | safety-critical, please confirm. |
| assistant:suggestions.choking | Someone is choking, what do I do? | 有人被噎住了，怎么办？ | safety-critical, please confirm. |
| assistant:suggestions.call112 | What should I say when I call 112? | 拨打急救电话时该说什么？ | safety-critical, please confirm. The English says 112; the Chinese says "the emergency number for first aid", as no single number fits every reader. |
| assistant:empty.disclaimer | AI can make mistakes. Double-check what matters and, for health questions, consult a professional. | AI 可能出错。重要信息请再次核实；健康问题请咨询专业人士。 | safety-critical, please confirm. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | 仅供参考，不是医疗建议。遇到紧急情况，请寻求专业救助。 | safety-critical, please confirm. |
| guide:vital | Vital | 救命要点 | Badge on life-critical cards: "what saves lives". 重要 or 保命 are shorter. |
| guide:ownNotice | This card is not an official text: Nomad Pocket wrote it following the guidelines it cites, because there is no official text that may be reproduced. | 这张卡片不是官方文本：因为没有可以转载的官方文本，由 Nomad Pocket 依据所引用的指南编写。 | Says the card isn't an official text; must keep the upstream author's name. |
| guide:sections.13 | Coping | 心理调适 | Interpretation (psychological coping). |
| settings:unitsUS | US | 美制 | US units. |
| maps:emergency.numberIn | Emergency number in {{country}}. | {{country}} 的紧急电话。 | safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}} 没有统一的紧急电话：这是急救（救护车）电话。 | safety-critical, please confirm. Mainland China is such a country (110/119/120). |
| maps:emergency.numberInPolice | {{country}} has no single emergency number: this is the police's. | {{country}} 没有统一的紧急电话：这是报警电话。 | safety-critical, please confirm. |
| maps:emergency.source | OpenStreetMap data and, in some countries, official health registers. It may be incomplete or out of date: in an emergency, call {{number}}. | 数据来自 OpenStreetMap，部分国家或地区还来自官方医疗机构名录。信息可能不完整或已过时：遇到紧急情况，请拨打 {{number}}。 | safety-critical, please confirm. |
| maps:emergency.shareMessage | My position: {{coords}} (UTM {{utm}}), accuracy ± {{accuracy}}, at {{time}}. {{url}} | 我的位置：{{coords}}（UTM {{utm}}），精度 ± {{accuracy}}，时间 {{time}}。{{url}} | safety-critical, please confirm. Sent to other people by SMS/share. |
| maps:call.failedBody | If this device can’t make calls, dial {{number}} from another phone. | 如果这台设备不能打电话，请用其他电话拨打 {{number}}。 | safety-critical, please confirm. |
| maps:place.emergencyYes | Emergency room | 有急诊 | safety-critical, please confirm. Hospital attribute. |
| maps:guidance.straightLine | As the crow flies: it doesn’t follow roads or paths | 直线指引：不沿道路或小径 | safety-critical, please confirm. Must be clear this is not a route. |
| maps:kind.ambulance_station | Ambulance station | 急救站 | 急救站 or 急救中心? |
| maps:kind.assembly_point | Assembly point | 紧急集合点 | safety-critical, please confirm. Where people gather after leaving a building; must not be mistaken for a shelter. |
| maps:carplay.lineTo | Head {{dir}}, as the crow flies | 朝{{dir}}方向前进（直线） | Shown in CarPlay with a compass direction. |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}}后，{{instruction}} | Spoken; the instruction after it is ours (see below). |
| maps:police.guardiaCivil | Guardia Civil | 西班牙国民警卫队（Guardia Civil） | Spanish proper name with a gloss. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | 请按这个顺序念：城镇或街区、附近的标志物；对方问起时，再念坐标。 | safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position to the emergency centre by itself. This is for when they ask, or someone else calls. | 用手机拨打 {{number}} 时，手机通常会自动把你的位置发送给急救中心。这里的信息供对方询问时使用，或由他人代为拨打时使用。 | safety-critical, please confirm. Says the phone "usually" sends the position by itself. Not known to be true for 120 or 110 in mainland China: check the note isn't misleading there. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | 如果无法安全地原路返回，请留在原地并拨打 {{number}}：四处走动会让人更难找到你。 | safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside. These are the nearest places outside the alert area. | 请先遵循官方指示：有时留在室内最安全。以下是预警区域外最近的地点。 | safety-critical, please confirm. |
| assistant:map.missing.noSaved | I don't have where you left the car saved. Next time tell me “save where I am as the car”. | 我没有保存你停车的位置。下次请告诉我“把我现在的位置保存为车”。 | The quoted phrase only works in Spanish and English today. |
| assistant:map.missing.noRoute | There's no route on the map. Tell me where you're going, e.g. “petrol stations on the way to Valencia”. | 地图上没有路线。请告诉我你要去哪里，例如“去巴伦西亚路上的加油站”。 | Same. |
| prepare:kit.items.stove.hint | Outdoors or with good ventilation only | 只能在室外或通风良好处使用 | safety-critical, please confirm. Carbon monoxide risk. |
| prepare:kit.sources | Rough amounts: 4 L (about 1 gallon) of water per person per day, as Ready.gov and Spain's Civil Protection advise. | 大致用量：每人每天 4 升（约 1 加仑）水，这是 Ready.gov 和西班牙民防部门的建议。 | "Spain's Civil Protection" rendered 西班牙民防部门. |
| prepare:meeting.primary | Main | 首选 | Short label for the main meeting point. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | 例如：万托林，发作时吸 2 喷 | Dose example; 万托林 is the mainland brand name. |

## Not in a JSON file

- **iOS permission prompts**: `locales/zh.json` (four strings), used for both Simplified and Traditional phones.
- **Catalog**: 281 `zh` texts in `src/data/catalog.json`. The Wikimedia projects keep their official Chinese names
  (维基教科书, 维基学院, 维基导游…); YouTube channels and sites without one keep theirs in Latin letters.
- **Route directions, shown and spoken**: `src/features/maps/directions-zh.ts`. Valhalla has no Chinese, so these
  sentences are ours: **safety-critical, please confirm**, above all 向右前方行驶 / 靠右行驶 (bear right / keep right),
  从右侧 12B 号出口驶出 (motorway exit), 进入环岛，从第 3 个出口驶出 (roundabout) and 汇入主路 (merge).
- **Numbers on the guide's cards**: `src/features/guide/guide-core.ts`. In mainland China a card that isn't about health
  says 119（火警）、120（急救）或 110（报警） where its source says 911, 999 or Taiwan's 119: **safety-critical, please confirm**.
- **What people type for each vital card**: `src/features/guide/vital-terms.ts` and `english-terms.ts` (`zh`), with the
  Traditional characters they're also recognised in. Check that the colloquial ways to ask are covered.
