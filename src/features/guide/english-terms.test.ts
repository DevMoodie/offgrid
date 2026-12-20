/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { ENGLISH_TERMS } from './english-terms.ts';
import type { GuideCard, GuideExtraLang } from './guide-core.ts';
import { englishVitalCard, extraVitalCard } from './vital-terms.ts';

const cards: GuideCard[] = JSON.parse(readFileSync(new URL('../../data/guide.json', import.meta.url), 'utf8')).cards;
const LANGS: GuideExtraLang[] = ['ar', 'de', 'fr', 'hi', 'ja', 'ko', 'ru', 'tr', 'ur', 'zh'];
const land = (lang: GuideExtraLang, q: string) => (extraVitalCard(cards, q, lang) ?? englishVitalCard(cards, q, lang))?.id ?? null;

/** Reached through another card's terms, when the question is about a child or a baby (vital-terms.ts). */
const THROUGH: Record<string, string> = { 'cpr-child': 'cpr-adult', 'choking-infant': 'choking' };

/** One question per card in each language, in LANGS order, worded as someone in trouble would; '' where the language has its own card. */
const ASKS: Record<string, string[]> = {
  'suicidal-thoughts': ['صديقي يفكر في الانتحار', 'Meine Freundin will sich umbringen', 'mon ami veut se suicider', 'मेरा दोस्त आत्महत्या करना चाहता है', '友達が死にたいと言っている', '친구가 죽고 싶대요', 'подруга говорит, что не хочет жить', 'arkadaşım intihar etmek istiyor', 'میرا دوست خودکشی کرنا چاہتا ہے', '朋友说不想活了'],
  'mushroom-poisoning': ['أكلت فطر سام من الغابة', '', 'il a mangé des champignons et il vomit', 'जंगली मशरूम खाने के बाद उल्टी हो रही है', '山で採ったキノコを食べて吐いている', '산에서 딴 버섯을 먹고 토해요', 'отравились грибами, что делать', 'mantar zehirlenmesi belirtileri', 'جنگلی مشروم کھانے کے بعد الٹی ہو رہی ہے', '吃了野蘑菇后一直吐'],
  'pesticide-poisoning': ['استنشقت مبيد حشرات', 'Er hat Pestizide eingeatmet', 'intoxication aux pesticides que faire', 'खेत में कीटनाशक सांस में चला गया', '農薬を吸い込んでしまった', '농약을 마셨어요', 'отравление пестицидами', 'tarım ilacı zehirlenmesi', 'کیڑے مار دوا سانس میں چلی گئی', '不小心吸入了农药'],
  'alcohol-poisoning': ['شرب كثيرا ولا يستيقظ', 'Mein Freund ist betrunken und wacht nicht auf', 'il a trop bu et ne se réveille pas', 'बहुत शराब पी ली और बेहोश है', '飲みすぎて起きない', '술을 너무 마셔서 안 일어나요', 'он пьяный и не просыпается', 'çok içti, uyanmıyor', 'بہت شراب پی لی اور بے ہوش ہے', '他喝多了叫不醒'],
  'chemical-burns': ['حمض على الجلد', 'Säure auf der Haut', 'de l’acide sur la peau', 'हाथ पर तेज़ाब गिर गया', '漂白剤が目に入った', '락스가 눈에 들어갔어요', 'кислота попала на кожу', 'elime asit döküldü', 'ہاتھ پر تیزاب گر گیا', '消毒液溅到眼睛里了'],
  'eye-injuries': ['دخل شيء في عيني', 'Ich habe einen Splitter im Auge', 'j’ai quelque chose dans l’œil', 'आंख में कुछ चला गया', '目にガラスが入った', '눈에 유리가 들어갔어요', 'что-то попало в глаз', 'gözüme cam kaçtı', 'آنکھ میں کچھ چلا گیا', '眼睛里进了玻璃'],
  'carbon-monoxide': ['', 'Der Kohlenmonoxidmelder piept', '', '', '一酸化炭素中毒かもしれない', '', 'отравление угарным газом', 'karbonmonoksit alarmı çalıyor', 'کاربن مونو آکسائیڈ کا الارم بج رہا ہے', '家里有人煤气中毒了'],
  stroke: ['أعراض السكتة الدماغية', 'Meine Frau hat einen Schlaganfall', '', 'मां को लकवा मार गया', '父が脳卒中かもしれない', '', 'у мамы инсульт', 'annem felç geçiriyor', 'ابو کو فالج ہو گیا', '爸爸好像中风了'],
  'heart-attack': ['أبي عنده نوبة قلبية', 'Ich glaube, er hat einen Herzinfarkt', 'mon père fait un infarctus', 'पापा को हार्ट अटैक आया है', '心筋梗塞かもしれない', '', 'у мужа инфаркт', 'babam kalp krizi geçiriyor', 'ابو کو دل کا دورہ پڑا ہے', '我怀疑他心梗了'],
  poisoning: ['ابني شرب مبيض', 'Meine Tochter hat Waschmittel getrunken', 'mon fils a bu de la javel', 'बच्चे ने फिनाइल पी लिया', '子供が洗剤を飲んだ', '아이가 세제를 마셨어요', 'ребёнок выпил отбеливатель', 'çocuk çamaşır suyu içti', 'بچے نے بلیچ پی لیا', '孩子喝了洗衣液'],
  'radiation-decontamination': ['كيف أغسل الإشعاع عن جسمي', 'radioaktiven Staub abwaschen', 'comment enlever la poussière radioactive', 'रेडियोधर्मी धूल कैसे साफ करें', '放射能を洗い落とすには', '', 'как смыть радиоактивную пыль', 'radyoaktif tozu nasıl temizlerim', 'تابکار دھول کیسے صاف کریں', '怎么洗掉放射性灰尘'],
  'nuclear-explosion': ['', 'Was tun bei einer Atomexplosion?', '', 'परमाणु बम गिरे तो क्या करें', '', '', '', 'nükleer patlama olursa ne yapmalıyım', 'ایٹمی دھماکہ ہو تو کیا کریں', '发生核爆炸怎么办'],
  'biological-attack': ['', 'Was tun bei einem biologischen Angriff?', '', 'जैविक हमला होने पर क्या करें', '', '', '', 'biyolojik saldırı olursa ne yapılır', 'حیاتیاتی حملے میں کیا کریں', '收到可能有炭疽的信'],
  'toxic-cloud-escape': ['سحابة غاز تقترب، في أي اتجاه أهرب؟', 'Eine Giftwolke kommt, wohin soll ich?', 'un nuage toxique arrive, où aller', 'जहरीला बादल आ रहा है किधर जाएं', '有毒ガスの雲が来る、どっちに逃げる', '가스가 퍼지는데 어느 방향으로 도망가요?', 'ядовитое облако, куда бежать', 'zehirli bulut geliyor, hangi yöne kaçayım', 'زہریلا بادل آ رہا ہے کدھر جائیں', '毒气往哪个方向跑'],
  'chemical-release': ['', 'Chemieunfall in der Fabrik nebenan', 'fuite chimique à l’usine', '', '', '', '', 'fabrikada kimyasal sızıntı var', 'فیکٹری سے زہریلی گیس نکل رہی ہے', '附近工厂化学品泄漏了'],
  'unexploded-ordnance': ['وجدت قنبلة في الحقل', 'Ich habe eine Granate gefunden', 'j’ai trouvé un obus dans mon champ', 'खेत में बम मिला', '畑で不発弾を見つけた', '밭에서 수류탄을 발견했어요', 'нашёл снаряд в лесу', 'tarlada bomba buldum', 'کھیت میں بم ملا', '地里挖到一颗炮弹'],
  'blast-injuries': ['بعد الانفجار لا أسمع', 'Nach der Explosion höre ich nichts', 'après l’explosion j’ai mal aux oreilles', 'धमाके के बाद कान में सुनाई नहीं दे रहा', '爆発のあと耳が聞こえない', '폭발 후에 귀가 안 들려요', 'после взрыва звенит в ушах', 'patlamadan sonra kulağım duymuyor', 'دھماکے کے بعد کان سے سنائی نہیں دے رہا', '爆炸后耳朵听不见了'],
  'air-raid': ['صفارات الإنذار، ماذا أفعل؟', 'Es gibt Luftalarm, was tun?', 'alerte aérienne, que faire', 'हवाई हमला हो रहा है', '', '공습 경보가 울려요', 'воздушная тревога, куда идти', 'hava saldırısı var ne yapayım', 'فضائی حملہ ہو رہا ہے', '听到防空警报怎么办'],
  'crowd-crush': ['نحن في تدافع', 'Ich stecke in einer Massenpanik', 'pris dans un mouvement de foule', 'भगदड़ में फंस गए', '人混みで押しつぶされそう', '인파에 끼었어요', 'попал в давку', 'izdihamda kaldım', 'بھگدڑ مچ گئی ہے', '人群太挤喘不过气'],
  avalanche: ['انهيار ثلجي دفن صديقي', 'Mein Freund wurde von einer Lawine verschüttet', 'quelqu’un est pris dans une avalanche', 'हिमस्खलन में फंस गए', '雪崩に巻き込まれた', '친구가 눈사태에 묻혔어요', 'друга накрыло лавиной', 'arkadaşım çığ altında kaldı', 'برفانی تودے میں دب گیا', '朋友被雪崩埋了'],
  'car-floodwater': ['سيارتي غرقت في الماء', 'Mein Auto steht im Wasser', 'ma voiture est dans l’eau', 'गाड़ी बाढ़ में फंस गई', '車が水没した', '차가 물에 잠겼어요', 'машина тонет', 'arabam suda kaldı', 'گاڑی سیلاب میں پھنس گئی', '车被水淹了出不去'],
  drowning: ['ابني يغرق', 'Jemand ertrinkt!', 'quelqu’un se noie', 'बच्चा पानी में डूब रहा है', '子供が溺れている', '아이가 물에 빠졌어요', 'человек тонет', 'çocuk havuzda boğuluyor', 'بچہ پانی میں ڈوب رہا ہے', '有人溺水了'],
  'snake-bite': ['لدغتني أفعى', 'Mich hat eine Schlange gebissen', 'j’ai été mordu par un serpent', 'सांप ने काट लिया', 'マムシに噛まれた', '뱀에 물렸어요', 'меня укусила змея', 'yılan soktu', 'سانپ نے کاٹ لیا', '被蛇咬了怎么办'],
  'asthma-attack': ['نوبة ربو ولا يوجد بخاخ', 'Asthmaanfall ohne Spray', 'crise d’asthme sans inhalateur', 'दमे का दौरा पड़ा है', '喘息の発作が止まらない', '천식 발작이 왔어요', 'приступ астмы', 'astım krizi geçiriyor', 'دمے کا دورہ', '我姐姐哮喘发作了'],
  'panic-attack': ['أعاني من نوبة هلع', 'Ich habe eine Panikattacke', 'je fais une crise de panique', 'मुझे पैनिक अटैक आ रहा है', 'パニック発作が起きた', '공황 발작이 왔어요', 'у меня паническая атака', 'panik atak geçiriyorum', 'مجھے پینک اٹیک آ رہا ہے', '我好像惊恐发作了'],
  anaphylaxis: ['حساسية شديدة وتورم في الوجه', 'allergischer Schock nach Wespenstich', 'réaction allergique grave, sa gorge gonfle', 'गंभीर एलर्जी, गला सूज रहा है', 'アレルギーで唇が腫れている', '알레르기 때문에 목이 부었어요', 'отёк Квинке, что делать', 'alerjik şok geçiriyor', 'شدید الرجی، گلا سوج رہا ہے', '被蜜蜂蜇了舌头肿起来'],
  'electric-shock': ['صعقته الكهرباء', 'Er hat einen Stromschlag bekommen', 'mon frère s’est électrocuté', 'बिजली का झटका लगा', '感電した', '감전됐어요', 'его ударило током', 'elektrik çarptı', 'بجلی کا جھٹکا لگا', '有人触电了'],
  'cpr-adult': ['أخي لا يتنفس', 'Meine Mutter atmet nicht', 'mon père ne respire plus', 'पापा सांस नहीं ले रहे', '', '', 'мужчина не дышит', 'annem nefes almıyor', 'ابو سانس نہیں لے رہے', '爸爸倒在地上没有呼吸'],
  'cpr-child': ['طفلي لا يتنفس', 'Mein Kind atmet nicht', 'mon enfant ne respire plus', 'बच्चा सांस नहीं ले रहा', '子供が息をしていない', '아이가 숨을 안 쉬어요', 'ребёнок не дышит', 'çocuğum nefes almıyor', 'بچہ سانس نہیں لے رہا', '宝宝没有呼吸了'],
  'crush-injury': ['شخص عالق تحت الأنقاض', 'Er liegt unter Trümmern', 'coincé sous les décombres', 'आदमी मलबे के नीचे दबा है', 'がれきの下敷きになった', '건물 잔해에 깔렸어요', 'человек под завалом', 'enkaz altında biri var', 'آدمی ملبے کے نیچے دبا ہے', '有人被压在废墟下面'],
  'road-accident': ['وقع حادث سير أمامي', 'Autounfall, was mache ich zuerst?', 'accident de voiture avec des blessés', 'सड़क दुर्घटना हुई है', '交通事故を目撃した', '교통사고가 났어요', 'попали в ДТП', 'trafik kazası oldu', 'سڑک پر حادثہ ہوا ہے', '路上发生了车祸'],
  'after-birth-warning-signs': ['حمى بعد الولادة', 'Fieber nach der Geburt', 'fièvre après l’accouchement', 'डिलीवरी के बाद बुखार', '産後に高い熱が出た', '출산 후 열이 나요', 'температура после родов', 'doğumdan sonra ateşim çıktı', 'ڈیلیوری کے بعد بخار', '生完孩子三天后发烧'],
  'pregnancy-late-warning-signs': ['أنا حامل وعندي صداع شديد', 'Ich bin schwanger und habe starke Kopfschmerzen', 'enceinte de 8 mois, j’ai mal à la tête', 'गर्भवती हूँ और तेज सिरदर्द है', '妊娠中で頭痛がひどい', '임신 중인데 두통이 심해요', 'беременна, сильно болит голова', 'hamileyim, başım ağrıyor', 'حاملہ ہوں اور سر درد ہے', '孕晚期头痛眼花'],
  'pregnancy-early-emergencies': ['أنا حامل وعندي نزيف', 'Ich bin schwanger und blute', 'enceinte et je saigne', 'गर्भवती हूँ और खून आ रहा है', '妊娠初期に出血した', '임신 초기인데 출혈이 있어요', 'беременна и идёт кровь', 'hamileyim kanamam var', 'حاملہ ہوں اور خون آ رہا ہے', '怀孕六周出血了'],
  'breech-birth': ['الطفل يخرج بقدميه أولا', 'Das Baby kommt mit den Füßen zuerst', 'le bébé sort par les pieds', 'बच्चे के पैर पहले आ रहे हैं', '赤ちゃんが足から出てきた', '아기가 발부터 나와요', 'ребёнок идёт ножками вперёд', 'bebek ters geliyor', 'بچے کے پاؤں پہلے آ رہے ہیں', '宝宝脚先出来了'],
  childbirth: ['زوجتي ستلد الآن', 'Meine Frau hat Wehen und wir schaffen es nicht ins Krankenhaus', 'ma femme est en train d’accoucher', 'घर पर डिलीवरी कैसे कराएं', '赤ちゃんが生まれそう', '아기가 나오려고 해요', 'жена рожает дома', 'karım doğuruyor', 'بیوی کو بچہ ہونے والا ہے', '老婆羊水破了要生了'],
  'improvised-tourniquet': ['كيف أصنع عاصبة من حزام', 'Tourniquet selber machen', 'faire un garrot avec une ceinture', 'टूर्निकेट नहीं है क्या करूं', '止血帯がない時の代わり', '지혈대가 없어요', 'как сделать жгут из ремня', 'kemerle turnike nasıl yapılır', 'ٹورنیکیٹ نہیں ہے', '没有止血带用什么代替'],
  tourniquet: ['كيف أستخدم العاصبة', 'Wie lege ich ein Tourniquet an?', 'comment poser un garrot', 'टूर्निकेट कैसे लगाएं', '止血帯の使い方', '지혈대 사용법', 'как наложить жгут', 'turnike nasıl uygulanır', 'ٹورنیکیٹ کیسے لگائیں', '止血带怎么绑'],
  seizures: ['أخي عنده نوبة صرع', 'Sie hat einen epileptischen Anfall', 'il fait une crise d’épilepsie', 'मिर्गी का दौरा पड़ा', 'てんかんの発作', '경련을 일으켜요', 'у него эпилептический припадок', 'sara nöbeti geçiriyor', 'مرگی کا دورہ پڑا', '他突然全身抽搐'],
  'babies-cold': ['كيف أحمي الرضيع من البرد', 'Baby warm halten ohne Heizung', 'garder bébé au chaud sans chauffage', 'नवजात को ठंड से कैसे बचाएं', '暖房なしで赤ちゃんを温める', '난방 없이 아기를 따뜻하게', 'как согреть младенца без отопления', 'ısıtma yokken bebeğimi nasıl sıcak tutarım', 'نومولود کو سردی سے کیسے بچائیں', '停电了怎么给宝宝保暖'],
  'babies-heat': ['موجة حر وعندي رضيع', 'Mein Baby ist zu heiß', 'bébé et canicule', 'गर्मी में नवजात की देखभाल', '猛暑で赤ちゃんが心配', '폭염에 아기가 걱정돼요', 'малышу жарко, что делать', 'bebeğim çok sıcak', 'گرمی میں نومولود کا خیال', '高温天宝宝脱水了'],
  hypothermia: ['انخفاض حرارة الجسم بعد السقوط في الماء', 'Er ist unterkühlt', 'hypothermie que faire', 'ठंड से कांप रहा है', '低体温症の手当て', '저체온증 응급처치', 'признаки переохлаждения', 'hipotermi belirtileri', 'سردی سے کانپ رہا ہے', '他在山上失温了'],
  'lithium-batteries': ['بطارية الهاتف منتفخة', 'Der Akku ist aufgebläht', 'la batterie de mon téléphone est gonflée', 'फोन की बैटरी फूल गई है', 'スマホのバッテリーが膨らんだ', '배터리가 부풀었어요', 'вздулся аккумулятор', 'telefonun bataryası şişti', 'فون کی بیٹری پھول گئی', '手机电池鼓包了'],
  'wheelchair-users': ['أنا على كرسي متحرك ويوجد حريق', 'Ich sitze im Rollstuhl und es brennt', 'en fauteuil roulant pendant un incendie', 'व्हीलचेयर पर हूँ और आग लगी है', '車いすで火事から逃げるには', '휠체어를 타는데 불이 났어요', 'я на инвалидной коляске, пожар', 'tekerlekli sandalyedeyim, yangın var', 'وہیل چیئر پر ہوں اور آگ لگ گئی', '坐轮椅的人着火时怎么下楼'],
  'metro-train-emergency': ['دخان في المترو', 'Rauch in der U-Bahn', 'de la fumée dans le métro', 'मेट्रो में धुआं भर गया', '地下鉄で煙が出ている', '지하철에 연기가 나요', 'дым в метро', 'metroda duman var', 'میٹرو میں دھواں ہے', '地铁里冒烟了怎么办'],
  'high-rise-fire': ['حريق في المكتب', 'Feuer im Hochhaus', 'incendie dans une tour', 'ऑफिस में आग लग गई', '会社のビルが火事', '사무실에 불이 났어요', 'пожар в офисе', 'ofiste yangın çıktı', 'دفتر میں آگ لگ گئی', '写字楼着火怎么逃生'],
  'butane-heater': ['تغيير أسطوانة الغاز', 'Gasheizer in der Wohnung benutzen', 'chauffage au gaz butane dangereux ?', 'गैस हीटर कैसे इस्तेमाल करें', 'カセットボンベの交換', '부탄가스 난로 안전해요?', 'газовый обогреватель в квартире', 'tüp değiştirme', 'گیس ہیٹر کیسے چلائیں', '煤气罐放在室内安全吗'],
  'cooking-without-power': ['', 'Kochen ohne Strom', 'cuisiner sans électricité', 'बिजली के बिना खाना कैसे पकाएं', '停電中に料理する方法', '', 'как готовить без электричества', 'elektriksiz yemek pişirme', 'بجلی کے بغیر کھانا کیسے پکائیں', '停电了怎么做饭'],
  'flood-return-home': ['العودة إلى المنزل بعد الفيضان', 'Nach dem Hochwasser zurück ins Haus', 'rentrer chez moi après une inondation', 'बाढ़ के बाद घर लौटना', '浸水した家に戻っていい？', '침수된 집에 들어가도 돼요?', 'вернуться домой после наводнения', 'selden sonra eve dönmek', 'سیلاب کے بعد گھر واپسی', '洪水退了以后能回家吗'],
  'flash-flood-camping': ['هل أخيم في بطن واد', 'Zelten im Flussbett gefährlich?', 'crue subite au camping', 'अचानक बाढ़ आ गई', '鉄砲水が来そう', '', 'паводок, мы в палатке', 'dere yatağında kamp', 'اچانک سیلاب آ گیا', '露营时河水突然上涨'],
  'river-crossing': ['كيف أعبر النهر', 'Wie überquere ich einen Fluss?', 'traverser une rivière à pied', 'नदी कैसे पार करें', '川を渡る方法', '강을 어떻게 건너요?', 'как перейти реку', 'nehri nasıl geçerim', 'دریا کیسے پار کریں', '水流很急怎么过河'],
  'formula-runs-out': ['نفد حليب الأطفال', 'Die Babynahrung ist alle', 'plus de lait pour bébé', 'फॉर्मूला दूध खत्म हो गया', '粉ミルクがなくなった', '분유가 떨어졌어요', 'закончилась детская смесь', 'bebeğin maması bitti', 'بچے کا دودھ ختم ہو گیا', '奶粉喝完了怎么办'],
  'child-medicine-doses': ['كم باراسيتامول لطفل 10 كيلو', 'Wie viel Ibuprofen für mein Kind?', 'dose de paracétamol pour un enfant', 'बच्चे को कितनी पैरासिटामोल दें', '子供の解熱剤の量', '아이 해열제 용량', 'сколько парацетамола ребёнку', 'çocuğa ne kadar parasetamol', 'بچے کو کتنی پیراسیٹامول دیں', '孩子吃多少布洛芬'],
  'running-out-medicines': ['دوائي سينفد قريبا', 'Mir gehen die Medikamente aus', 'je n’ai plus de médicaments', 'इंसुलिन खत्म हो रही है', '薬がなくなりそう', '인슐린이 떨어졌어요', 'заканчивается инсулин', 'ilacım bitti', 'دوا ختم ہو رہی ہے', '胰岛素快用完了'],
  'dialysis-outage': ['غسيل الكلى وانقطعت الكهرباء', 'Dialyse verpasst', 'dialyse et coupure de courant', 'डायलिसिस छूट गया', '透析を受けられない', '투석을 못 받아요', 'пропустил гемодиализ', 'diyalize gidemiyorum', 'ڈائلیسس نہیں ہو سکا', '停电了没法透析'],
  'oral-rehydration-home': ['محلول الإماهة في المنزل', 'Elektrolytlösung selbst machen', 'solution de réhydratation maison', 'घर पर ओआरएस कैसे बनाएं', '経口補水液の作り方', '경구수액 만드는 법', 'раствор для регидратации дома', 'evde tuz ve şekerle ishal suyu', 'گھر پر او آر ایس بنانا', '口服补液盐怎么配'],
  'autonomic-dysreflexia': ['خلل المنعكسات المستقلي', 'autonome Dysreflexie', 'dysréflexie autonome', 'ऑटोनोमिक डिसरिफ्लेक्सिया', '自律神経過反射', '자율신경 반사부전', 'автономная дисрефлексия', 'otonom disrefleksi', 'آٹونومک ڈس ریفلیکسیا', '自主神经反射异常怎么办'],
  'blood-clot-leg': ['جلطة في الساق', 'Thrombose im Bein?', 'j’ai la jambe gonflée et rouge', 'पैर में खून का थक्का', 'ふくらはぎが腫れて痛い', '종아리가 부었어요', 'тромб в ноге', 'bacağım şişti ve kızardı', 'ٹانگ میں سوجن ہے', '小腿肿了是血栓吗'],
  'altitude-sickness': ['أعراض داء المرتفعات', 'höhenkrank auf 4000 m', 'mal des montagnes', 'ऊंचाई पर सिर दर्द', '高山病の症状', '고산병 증상', 'горная болезнь', 'yükseklik hastalığı', 'بلندی کی بیماری', '我有高原反应'],
  'recovery-position': ['هو فاقد الوعي لكنه يتنفس', 'bewusstlos, aber atmet', 'il est inconscient mais il respire', 'वह बेहोश है पर सांस चल रही है', '意識がないけど息はある', '의식이 없는데 숨은 쉬어요', 'без сознания, но дышит', 'bilinci kapalı ama nefes alıyor', 'وہ بے ہوش ہے لیکن سانس چل رہی ہے', '他晕倒了但还在喘气'],
  'breathing-difficulty-signs': ['أمي لا تستطيع التنفس جيدا', 'Meine Oma bekommt keine Luft', 'elle a du mal à respirer', 'सांस लेने में तकलीफ', '息が苦しい', '숨쉬기가 힘들어요', 'ей трудно дышать', 'nefes darlığı çekiyor', 'سانس لینے میں تکلیف', '她呼吸困难'],
  shock: ['أعراض الصدمة بعد حادثة', 'Schockzustand erkennen', 'elle est en état de choc', 'शॉक के लक्षण', 'ショック状態の手当て', '쇼크 상태예요', 'травматический шок', 'şok belirtileri', 'شاک کی علامات', '怎么判断休克'],
  'help-without-voice-call': ['أنا أصم كيف أطلب مساعدة', 'Ich bin gehörlos, wie rufe ich Hilfe?', 'je suis sourd, comment appeler les secours', 'मैं बोल नहीं सकता, मदद कैसे बुलाऊं', '声が出せないけど通報したい', '말을 못 하는데 신고하고 싶어요', 'я глухой, как вызвать помощь', 'işitme engelliyim, 112yi nasıl ararım', 'میں بول نہیں سکتا، مدد کیسے بلاؤں', '聋人怎么报警'],
  'calling-112': ['متى أتصل بالطوارئ 112', '', 'quand appeler le 112', '112 पर कब कॉल करें', '', '112에 언제 전화해요?', '', '', '112 پر کب کال کریں', '打120该说什么'],
};

test('every vital card can be reached in every language that lacks it', () => {
  for (const card of cards.filter((c) => c.vital && !THROUGH[c.id])) {
    for (const lang of LANGS) assert.equal(!!ENGLISH_TERMS[card.id]?.[lang], !card[lang], `${card.id} ${lang}`);
  }
});

test('a question about it lands on the card, in each language', () => {
  for (const [id, asks] of Object.entries(ASKS)) {
    const card = cards.find((c) => c.id === id)!;
    asks.forEach((q, i) => {
      assert.equal(!q, !!card[LANGS[i]], `${id} ${LANGS[i]}: own card`);
      if (q) assert.equal(land(LANGS[i], q), id, `${LANGS[i]}: ${q}`);
    });
  }
});

test('between two cards, the closer one', () => {
  const asks: [GuideExtraLang, string, string][] = [
    ['tr', 'boğazına yemek kaçtı boğuluyor', 'choking'],
    ['tr', 'bebeğim boğuluyor', 'choking-infant'],
    ['tr', 'babam bayıldı nefes almıyor', 'cpr-adult'],
    ['tr', 'arı soktu dilim şişti', 'anaphylaxis'],
    ['fr', 'un homme inconscient qui ne respire pas', 'cpr-adult'],
    ['fr', 'garrot sur le bras qui saigne', 'tourniquet'],
    ['hi', 'दादी बेहोश हो गई सांस नहीं ले रही', 'cpr-adult'],
    ['ur', 'دادی بے ہوش ہیں سانس نہیں لے رہیں', 'cpr-adult'],
    ['ar', 'نزيف بعد الولادة', 'after-birth-warning-signs'],
    ['ru', 'пожар в поезде метро', 'metro-train-emergency'],
    ['de', 'Chemikalie ins Auge gespritzt', 'chemical-burns'],
    ['de', 'Schwester hat Asthma und bekommt keine Luft', 'asthma-attack'],
    // The language's own card, though an English one is closer.
    ['ja', '溺れて息をしていない', 'cpr-adult'],
  ];
  for (const [lang, q, id] of asks) assert.equal(land(lang, q), id, `${lang}: ${q}`);
});

test('ordinary questions open no card', () => {
  const asks: Record<GuideExtraLang, string[]> = {
    ar: ['كيف الطقس غدا', 'شوربة فطر', 'متى عيد الفطر', 'أنا حامل ماذا آكل', 'سعر الكرسي المتحرك', 'كيف يعمل المفاعل النووي', 'حزام السيارة', 'غسيل الملابس', 'متى أتصل بأمي'],
    de: ['Wie wird das Wetter morgen', 'Pilzrisotto Rezept', 'Das Baby kommt im März', 'Wie lade ich eine Batterie', 'Wie funktioniert ein Atomkraftwerk', 'Mein Auto springt nicht an', 'Der Zug ist verspätet', 'Ich will nicht mehr arbeiten', 'Schlange stehen'],
    fr: ['recette aux champignons', 'ma voiture ne démarre pas', 'horaires du métro', 'bébé ne dort pas', 'je suis enceinte, que manger', 'noyer en fleurs', 'bouteille de gaz prix', 'le choc des cultures', 'paracétamol pour adulte'],
    hi: ['मशरूम की सब्जी', 'गाड़ी स्टार्ट नहीं हो रही', 'गर्भवती को क्या खाना चाहिए', 'परमाणु ऊर्जा क्या है', 'गैस सिलेंडर की कीमत', 'सूरज डूब गया', 'बच्चे को गर्मी की छुट्टी', 'दवा कब खाएं'],
    ja: ['きのこ鍋のレシピ', '車が動かない', '電車は何時', '妊娠中に食べていいもの', '足のけいれん', 'ガスボンベの値段', '目が疲れた', '気を失うほど美味しい'],
    ko: ['버섯전골 먹고 싶어', '차가 막혀요', '차가운 물', '임신 중 먹으면 좋은 것', '눈사람 만들기', '문화 유산', '기절할 만큼 맛있어', '진통제', '휠체어 가격'],
    ru: ['суп из грибов', 'машина не заводится', 'поезд опаздывает', 'я беременна, что можно есть', 'нет смеси для штукатурки', 'тонет ли лёд', 'тромбон играть', 'сельдь под шубой', 'детский жгут вязание'],
    tr: ['mantar çorbası tarifi', 'araba çalışmıyor', 'hamileyim ne yiyebilirim', 'bebek maması tarifi', 'tüp fiyatları', 'selam nasılsın', 'şok market', 'pil bitti', 'mayın tarlası oyunu'],
    ur: ['مشروم کا سالن', 'گاڑی سٹارٹ نہیں ہو رہی', 'حاملہ کیا کھائے', 'سورج ڈوب گیا', 'گیس سلنڈر کی قیمت', 'دوا کب کھائیں', 'بجلی کا بل', 'بجلی کے بغیر فریج میں کھانا'],
    zh: ['蘑菇汤的做法', '车打不着火', '燃气灶打不着火', '地铁几点停运', '孕妇能吃什么', '腿抽筋', '煤气罐的价格', '眼睛很累', '其中风险有哪些', '想死你了', '美得令人窒息', '接触电影行业', '鱼刺卡在喉咙', '路过河南', '核桃怎么洗', '一起火锅吧', '手机烧了', '楼下有落水管', '没意识到错了', '天气怎么样', '喉咙肿痛', '原子弹是谁发明的', '孩子找不到工作', '轮椅多少钱'],
  };
  for (const lang of LANGS) for (const q of asks[lang]) assert.equal(land(lang, q), null, `${lang}: ${q}`);
});
