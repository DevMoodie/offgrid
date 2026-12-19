// Turkish text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `“Copyright report: Offgrid” konu satırıyla <a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> adresine`;
  return {
  ui: {
    nav: [['help', 'Yardım'], ['privacy', 'Gizlilik'], ['terms', 'Koşullar'], ['copyright', 'Telif hakkı']],
    navLabel: 'Yardım ve yasal bilgiler',
    basedOn: `<a href="${UPSTREAM}">Nomad Pocket</a> temel alınmıştır, © 2026 Fran Linde Blázquez ve katkıda bulunanlar`,
    notice: 'Bu sayfa bir çeviridir; İngilizce sürümle arasında farklılık olması hâlinde İngilizce sürüm geçerlidir.',
  },
  help: {
    title: 'Yardım',
    description: 'Offgrid için yardım: uygulamayı satın alma, iadeler, hata bildirme ve bize ulaşma.',
    h1: 'Uygulama nasıl çalışır.',
    intro: `Offgrid hakkında kısa ve dürüst yanıtlar. Bu sayfalarda yer almayan her şey için: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Offgrid’i satın alma</h2>
  <p>Offgrid tek seferlik $3.99’dur (ya da mağazanın senin para birimindeki fiyatı) ve App Store veya Google Play’den satın alınır.
    Abonelik yok, reklam yok, açman gereken bir hesap da yok. Uygulama, aynı Apple ID veya Google hesabıyla oturum açılmış her
    cihazda senindir: mağazadaki satın aldıklarının listesinden yeniden yükleyebilirsin.</p>

  <h2>İadeler</h2>
  <p>Ödemeyi mağaza alır, bu yüzden iadeleri de mağaza yürütür; kartını asla görmeyiz. iPhone ve iPad’de iadeyi Apple’dan
    <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a> adresinden iste. Android’de Google Play’deki sipariş
    geçmişinden iste (<a href="https://support.google.com/googleplay/answer/2479637">Google’ın iade rehberi</a>).</p>

  <h2>İndirmeler, alan ve çevrimdışı nasıl çalıştığı</h2>
  <p>Ana sayfa sık sorulan soruları yanıtlar: bir ülkenin ne kadar yer kapladığı, bağlantı olmadan neyin çalıştığı ve uygulamanın
    Android’de ne yaptığı. <a href="{home}#faq">SSS</a> bölümüne bak.</p>

  <h2>Resmî uyarılar ve verilerin</h2>
  <p>Resmî uyarılar isteğe bağlıdır. Uyarılar açıkken uyarı sunucusunun ne sakladığı ve uyarıları kapatmanın bunu nasıl sildiği
    <a href="{privacy}">gizlilik politikasında</a> açıklanır.</p>

  <h2>Bir şey bozuk</h2>
  <p><a href="${GITHUB}/issues">GitHub</a>’da bir issue aç ya da <a href="mailto:${EMAIL}">${EMAIL}</a> adresine e-posta gönder.
    Bize cihazını, cihazın iOS veya Android sürümünü, uygulama sürümünü (uygulamanın ayarlarında) ve sorun çıkmadan önce ne yaptığını
    yaz; bir ekran görüntüsü işe yarar.</p>`,
  },

  terms: {
    title: 'Koşullar',
    description: 'Offgrid uygulaması ve web sitesi için şartlar ve koşullar.',
    h1: 'Şartlar ve koşullar.',
    updated: 'Yürürlük tarihi: 19 Aralık 2026',
    intro: 'Bu koşullar Offgrid uygulamasını ve bu web sitesini kapsar.',
    body: `
  <h2>Kabul</h2>
  <p>Offgrid uygulamasını ya da bu siteyi kullanarak bu koşulları kabul etmiş olursun. Kabul etmiyorsan bunları kullanma. Bu koşulları
    zaman içinde güncelleyebiliriz; yukarıdaki yürürlük tarihi her zaman güncel sürümü gösterir.</p>

  <h2>Ne sunuyoruz</h2>
  <p>Offgrid, iPhone, iPad ve Android için bir uygulamadır: sen çevrimiçiyken haritaları, rehberleri, başvuru arşivlerini ve yerel bir
    yapay zekâ modelini indirir, böylece bunları bağlantı olmadan kullanabilirsin. Tek seferlik $3.99’dur ve App Store veya
    Google Play üzerinden satın alınır; satın alma ve her türlü iade o mağazanın koşullarına tabidir. Bu site, uygulamanın kendisi ve
    politikaları hakkında bilgi içeren, herkese açık sitesidir.</p>

  <h2>Bir acil durum hizmeti değildir</h2>
  <div class="card"><p>Offgrid şebeke olmadığında yardımcı olur, ancak acil servislerin, bir doktorun ya da yetkililerin telefonuna
    gönderdiği uyarıların yerini tutmaz. Acil durumda, yapabiliyorsan yerel acil durum numarasını ara.</p></div>
  <ul>
    <li>Yapay zekâ asistanı telefonunda çalışır ve yanılabilir.</li>
    <li>Tıbbi bilgiler ve ilk yardım bilgileri genel yönlendirmedir, profesyonel tavsiye değildir.</li>
    <li>Haritalar, rotalar ve ilgi çekici noktalar açık verilerden gelir ve eksik ya da güncelliğini yitirmiş olabilir.</li>
    <li>Offgrid uyarı yayımlamaz. Resmî uyarılar kamu kurumlarından aktarılır ve geç ulaşabilir ya da hiç ulaşmayabilir.</li>
  </ul>

  <h2>Açık kaynak</h2>
  <p>Uygulamanın kaynak kodu, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public License, sürüm 3 veya sonraki
    herhangi bir sürüm</a> kapsamında özgür yazılımdır ve <a href="${GITHUB}">github.com/DevMoodie/offgrid</a> adresinde yayımlanmıştır.
    Fran Linde Blázquez ve katkıda bulunanların <a href="${UPSTREAM}">Nomad Pocket</a> projesine dayanır. Bu koşullardaki hiçbir hüküm,
    o lisans kapsamındaki haklarını sınırlamaz. Lisans kodu kapsar; Offgrid adını, logosunu ve kelime markasını kapsamaz.</p>

  <h2>Başkalarına ait içerik</h2>
  <p>Uygulamanın indirdikleri (Wikipedia ve diğer Kiwix arşivleri, OpenStreetMap haritaları ve rota verileri, resmî uyarılar ve
    kayıtlar) yazarlarına aittir ve CC BY-SA ve ODbL gibi kendi lisanslarına tabidir. Uygulamanın Emeği Geçenler ekranı bunları
    listeler. Bu kaynakları kontrol etmiyoruz ve içeriklerinden sorumlu değiliz.</p>

  <h2>Kabul edilebilir kullanım</h2>
  <ul>
    <li>Bu siteyi veya uyarı sunucusunu aksatmaya, aşırı yüklemeye ya da açıklarından yararlanmaya çalışma.</li>
    <li>Uyarı sunucusuna otomatik veya sahte kayıtlar gönderme.</li>
    <li>Offgrid’in kimliğine bürünme ve adını herhangi bir kişiyi veya grubu karalamak, taciz etmek ya da tehdit etmek için kullanma.</li>
  </ul>

  <h2>Fikrî mülkiyet</h2>
  <p>Offgrid adı, logosu ve kelime markası ${OPERATOR}’a aittir. Uygulamadan adıyla söz edebilir ve uygulamaya bağlantı verebilirsin.
    Adı veya logoyu başka bir uygulama için ya da bir şeyi onayladığımızı düşündürecek şekilde kullanmak yazılı izin gerektirir.</p>

  <h2>Sorumluluk reddi</h2>
  <p>Uygulama ve site, GPL’de de belirtildiği gibi, hiçbir türde garanti verilmeksizin “olduğu gibi” ve “mevcut olduğu şekliyle” sunulur.
    Yasaların izin verdiği azami ölçüde ${OPERATOR}, uygulamanın veya sitenin kullanımından doğan hiçbir dolaylı, arızi, özel, sonuç
    olarak ortaya çıkan veya cezai zarardan sorumlu değildir.</p>

  <h2>Uygulanacak hukuk</h2>
  <p>Bu koşullar Ontario Eyaleti yasalarına ve Kanada federal yasalarına tabidir. Uyuşmazlıklar Toronto, Ontario mahkemelerinde
    çözülecektir.</p>

  <h2>İletişim</h2>
  <p>Bu koşullarla ilgili sorular: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">Bu koşulları kendimiz yazdık. Uygulama satışa çıkmadan önce bir avukat tarafından incelenir.</p>`,
  },

  copyright: {
    title: 'Telif hakkı',
    description: 'Hak sahiplerinin Offgrid’deki bir telif hakkı veya marka sorununu nasıl bildirebileceği.',
    h1: 'Telif hakkı ve markalar.',
    updated: 'Son güncelleme: 19 Aralık 2026',
    intro: `Bu sayfa hak sahipleri ve onlar adına hareket eden herkes içindir. Bir sorunu bildirmek için ${REPORT} e-posta gönder.`,
    body: `
  <h2>Offgrid nedir</h2>
  <p>Offgrid, iPhone, iPad ve Android için çevrimdışı bir uygulamadır. Hesap yoktur ve kişilerin bir şey yüklemesi ya da birbiriyle
    paylaşması için hiçbir yol yoktur: birinin uygulamada kaydettiği şey kendi telefonunda kalır. Uygulamanın gösterdiği içerik şu
    kaynaklardan gelir:</p>
  <ul>
    <li>uygulamada Kiwix yansılarından indirilmek üzere listelenen arşivler: Wikipedia, Wikivoyage, rehberler, kitaplar ve kurslar;</li>
    <li>OpenStreetMap’ten oluşturulan ve <a href="${GITHUB}">GitHub</a>’da yayımladığımız harita ve rota paketleri;</li>
    <li>kamu kurumlarından gelen resmî uyarılar ve sağlık kayıtları;</li>
    <li>acil durum rehberi ve kendi yazdığımız metinler.</li>
  </ul>

  <h2>Ne göndermelisin</h2>
  <ul>
    <li>Adın, e-posta adresin ve adına hareket ettiğin hak sahibi.</li>
    <li>Söz konusu eser veya marka. Tescilli bir marka için tescil numarasını ve ülkeyi ekle.</li>
    <li>Nerede gördüğün: sayfanın veya mağaza sayfasının bağlantısı ya da uygulamadaki ekran, arşivin adı, cihaz ve uygulama sürümüyle
      birlikte. Bir ekran görüntüsü işe yarar.</li>
    <li>Kullanıma hak sahibi veya yasa tarafından izin verilmediğine iyi niyetle inandığına, bildiriminin doğru olduğuna ve hak sahibi
      adına hareket etmeye yetkili olduğuna dair bir beyan.</li>
    <li>İmzan. Klavyeyle yazılmış tam adın yeterlidir.</li>
  </ul>

  <h2>Neler yapabiliriz</h2>
  <ul>
    <li>Yayımladıklarımızı değiştirmek veya kaldırmak: uygulama, mağaza sayfaları, bu site, harita ve rota paketlerimiz ve yazdığımız
      metinler.</li>
    <li>Bir arşivi uygulamanın kataloğunda sunmayı bırakmak. Uygulama içindeki değişiklikler, App Store veya Google Play’den gelecek bir
      sonraki güncellemeyle kişilere ulaşır.</li>
  </ul>

  <h2>Neler yapamayız</h2>
  <ul>
    <li>Kiwix, Wikipedia veya OpenStreetMap’ten bir dosyayı kaldırmak. Onları biz yönetmiyoruz; kendi bildirim süreçleri bu konuda işlem yapabilir.</li>
    <li>Birinin telefonuna zaten indirdiği bir kopyayı silmek.</li>
  </ul>

  <h2>Nereye gönderilir</h2>
  <p>${REPORT} e-posta gönder. Diğer her konu için aynı adrese yaz.</p>`,
  },
  };
};
