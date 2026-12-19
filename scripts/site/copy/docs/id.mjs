// Indonesian text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> dengan subjek “Copyright report: Offgrid”`;
  return {
  ui: {
    nav: [['help', 'Bantuan'], ['privacy', 'Privasi'], ['terms', 'Ketentuan'], ['copyright', 'Hak cipta']],
    navLabel: 'Bantuan dan informasi hukum',
    basedOn: `Berbasis <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez dan para kontributor`,
    notice: 'Halaman ini adalah terjemahan; jika terdapat perbedaan dengan versi bahasa Inggris, versi bahasa Inggris yang berlaku.',
  },
  help: {
    title: 'Bantuan',
    description: 'Bantuan untuk Offgrid: membeli aplikasi, pengembalian dana, melaporkan bug, dan menghubungi kami.',
    h1: 'Cara kerja aplikasi.',
    intro: `Jawaban singkat dan jujur tentang Offgrid. Untuk hal apa pun yang tidak dibahas di halaman ini: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Membeli Offgrid</h2>
  <p>Offgrid seharga $3.99 sekali bayar (atau harga toko dalam mata uang Anda), dibeli di App Store atau Google Play. Tidak ada
    langganan, tidak ada iklan, dan tidak perlu membuat akun. Aplikasi ini menjadi milik Anda di setiap perangkat yang masuk
    dengan Apple ID atau akun Google yang sama: instal ulang dari daftar pembelian Anda di toko.</p>

  <h2>Pengembalian dana</h2>
  <p>Toko yang menerima pembayaran, jadi toko pula yang menangani pengembalian dana; kami tidak pernah melihat kartu Anda. Di
    iPhone dan iPad, ajukan ke Apple di <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Di Android,
    ajukan dari riwayat pesanan Anda di Google Play (<a href="https://support.google.com/googleplay/answer/2479637">panduan
    pengembalian dana Google</a>).</p>

  <h2>Unduhan, ruang penyimpanan, dan cara kerja offline</h2>
  <p>Halaman utama menjawab pertanyaan umum: berapa banyak ruang yang dipakai satu negara, apa yang berfungsi tanpa koneksi,
    dan apa yang dilakukan aplikasi di Android. Lihat <a href="{home}#faq">FAQ</a>.</p>

  <h2>Peringatan resmi dan data Anda</h2>
  <p>Peringatan resmi bersifat opsional. Apa yang disimpan server peringatan selama fitur ini menyala, dan bagaimana
    mematikannya akan menghapus data tersebut, dijelaskan di <a href="{privacy}">kebijakan privasi</a>.</p>

  <h2>Ada yang rusak</h2>
  <p>Buka issue di <a href="${GITHUB}/issues">GitHub</a> atau kirim email ke <a href="mailto:${EMAIL}">${EMAIL}</a>. Beri
    tahu kami perangkat Anda, versi iOS atau Android-nya, versi aplikasi (di pengaturan aplikasi), dan apa yang Anda lakukan
    sebelum masalah terjadi; tangkapan layar akan membantu.</p>`,
  },

  terms: {
    title: 'Ketentuan',
    description: 'Syarat dan ketentuan untuk aplikasi Offgrid dan situs webnya.',
    h1: 'Syarat &amp; ketentuan.',
    updated: 'Berlaku sejak 19 Desember 2026',
    intro: 'Ketentuan ini mencakup aplikasi Offgrid dan situs web ini.',
    body: `
  <h2>Penerimaan</h2>
  <p>Dengan menggunakan aplikasi Offgrid atau situs ini, Anda menyetujui ketentuan ini. Jika Anda tidak setuju, jangan gunakan
    keduanya. Kami dapat memperbarui ketentuan ini dari waktu ke waktu; tanggal berlaku di atas selalu mencerminkan versi
    terkini.</p>

  <h2>Yang kami tawarkan</h2>
  <p>Offgrid adalah aplikasi untuk iPhone, iPad, dan Android yang mengunduh peta, panduan, arsip referensi, dan model AI lokal
    selagi Anda online, sehingga Anda dapat menggunakannya tanpa koneksi. Harganya $3.99 sekali bayar, dibeli melalui App Store
    atau Google Play; pembelian dan setiap pengembalian dana tunduk pada ketentuan toko tersebut. Situs ini adalah situs publik
    aplikasi, berisi informasi tentang aplikasi dan kebijakannya.</p>

  <h2>Bukan layanan darurat</h2>
  <div class="card"><p>Offgrid membantu saat tidak ada jaringan, tetapi tidak menggantikan layanan darurat, dokter, atau
    peringatan yang dikirim pihak berwenang ke ponsel Anda. Dalam keadaan darurat, hubungi nomor darurat setempat jika Anda
    bisa.</p></div>
  <ul>
    <li>Asisten AI berjalan di ponsel Anda dan bisa keliru.</li>
    <li>Informasi medis dan pertolongan pertama adalah panduan umum, bukan nasihat profesional.</li>
    <li>Peta, rute, dan tempat menarik berasal dari data terbuka dan bisa tidak lengkap atau usang.</li>
    <li>Offgrid tidak mengeluarkan peringatan. Peringatan resmi diteruskan dari layanan publik dan bisa datang terlambat atau
      tidak datang sama sekali.</li>
  </ul>

  <h2>Open source</h2>
  <p>Kode sumber aplikasi adalah perangkat lunak bebas di bawah <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General
    Public License, versi 3 atau yang lebih baru</a>, yang dipublikasikan di <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>.
    Aplikasi ini berbasis <a href="${UPSTREAM}">Nomad Pocket</a> karya Fran Linde Blázquez dan para kontributor. Tidak ada
    satu pun dalam ketentuan ini yang membatasi hak Anda berdasarkan lisensi tersebut. Lisensi ini mencakup kodenya, bukan
    nama, logo, dan wordmark Offgrid.</p>

  <h2>Konten dari pihak lain</h2>
  <p>Apa yang diunduh aplikasi (Wikipedia dan arsip Kiwix lainnya, peta dan data rute OpenStreetMap, peringatan dan daftar
    resmi) adalah milik para penulisnya dan tunduk pada lisensi masing-masing, seperti CC BY-SA dan ODbL. Layar Credits di
    aplikasi mencantumkannya. Kami tidak mengendalikan sumber-sumber tersebut dan tidak bertanggung jawab atas kontennya.</p>

  <h2>Penggunaan yang diperbolehkan</h2>
  <ul>
    <li>Jangan mencoba mengganggu, membebani secara berlebihan, atau mengeksploitasi situs ini atau server peringatan.</li>
    <li>Jangan mengirimkan pendaftaran otomatis atau palsu ke server peringatan.</li>
    <li>Jangan menyamar sebagai Offgrid, atau menggunakan namanya untuk mencemarkan nama baik, melecehkan, atau mengancam
      orang atau kelompok mana pun.</li>
  </ul>

  <h2>Kekayaan intelektual</h2>
  <p>Nama, logo, dan wordmark Offgrid adalah milik ${OPERATOR}. Anda boleh menyebut aplikasi ini dengan namanya dan
    menautkannya. Penggunaan nama atau logo untuk aplikasi lain, atau dengan cara yang menyiratkan bahwa kami mendukung
    sesuatu, memerlukan izin tertulis.</p>

  <h2>Penafian</h2>
  <p>Aplikasi dan situs disediakan “sebagaimana adanya” dan “sebagaimana tersedia”, tanpa jaminan apa pun, sebagaimana juga
    dinyatakan dalam GPL. Sejauh maksimum yang diizinkan oleh hukum, ${OPERATOR} tidak bertanggung jawab atas kerugian tidak
    langsung, insidental, khusus, konsekuensial, atau punitif apa pun yang timbul dari penggunaan aplikasi atau situs.</p>

  <h2>Hukum yang berlaku</h2>
  <p>Ketentuan ini diatur oleh hukum Provinsi Ontario dan hukum federal Kanada. Sengketa akan diselesaikan di pengadilan
    Toronto, Ontario.</p>

  <h2>Kontak</h2>
  <p>Pertanyaan tentang ketentuan ini: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">Ketentuan ini kami tulis sendiri. Sebelum aplikasi mulai dijual, ketentuan ini ditinjau oleh pengacara.</p>`,
  },

  copyright: {
    title: 'Hak cipta',
    description: 'Cara pemegang hak melaporkan masalah hak cipta atau merek dagang di Offgrid.',
    h1: 'Hak cipta &amp; merek dagang.',
    updated: 'Terakhir diperbarui 19 Desember 2026',
    intro: `Halaman ini ditujukan bagi pemegang hak dan siapa pun yang bertindak atas nama mereka. Untuk melaporkan masalah, kirim email ke ${REPORT}.`,
    body: `
  <h2>Apa itu Offgrid</h2>
  <p>Offgrid adalah aplikasi offline untuk iPhone, iPad, dan Android. Aplikasi ini tidak memiliki akun dan tidak menyediakan
    cara bagi orang untuk mengunggah atau membagikan apa pun satu sama lain: apa yang disimpan seseorang di aplikasi tetap
    berada di ponselnya. Apa yang ditampilkannya berasal dari:</p>
  <ul>
    <li>arsip yang tercantum di aplikasi untuk diunduh dari mirror Kiwix: Wikipedia, Wikivoyage, panduan, buku, dan kursus;</li>
    <li>paket peta dan rute yang dibuat dari OpenStreetMap, yang kami publikasikan di <a href="${GITHUB}">GitHub</a>;</li>
    <li>peringatan resmi dan daftar kesehatan dari layanan publik;</li>
    <li>panduan darurat dan teks yang kami tulis sendiri.</li>
  </ul>

  <h2>Apa yang perlu dikirim</h2>
  <ul>
    <li>Nama Anda, alamat email Anda, dan pemegang hak yang Anda wakili.</li>
    <li>Karya atau merek dagang yang dimaksud. Untuk merek dagang terdaftar, sertakan nomor pendaftaran dan negaranya.</li>
    <li>Di mana Anda melihatnya: tautan ke halaman atau listing toko, atau layar di aplikasi beserta nama arsip, perangkat, dan
      versi aplikasinya. Tangkapan layar akan membantu.</li>
    <li>Pernyataan bahwa Anda dengan itikad baik meyakini bahwa penggunaan tersebut tidak diizinkan oleh pemegang hak atau oleh
      hukum, bahwa laporan Anda akurat, dan bahwa Anda berwenang bertindak atas nama pemegang hak.</li>
    <li>Tanda tangan Anda. Nama lengkap Anda yang diketik sudah cukup.</li>
  </ul>

  <h2>Yang dapat kami lakukan</h2>
  <ul>
    <li>Mengubah atau menghapus apa yang kami publikasikan: aplikasi, listing tokonya, situs ini, paket peta dan rute kami,
      serta teks yang kami tulis.</li>
    <li>Berhenti menawarkan suatu arsip di katalog aplikasi. Perubahan di dalam aplikasi sampai ke pengguna melalui pembaruan
      berikutnya dari App Store atau Google Play.</li>
  </ul>

  <h2>Yang tidak dapat kami lakukan</h2>
  <ul>
    <li>Menghapus file dari Kiwix, Wikipedia, atau OpenStreetMap. Kami tidak mengelolanya; proses pelaporan mereka sendiri
      dapat menindaklanjutinya.</li>
    <li>Menghapus salinan yang sudah diunduh seseorang ke ponselnya.</li>
  </ul>

  <h2>Ke mana mengirimkannya</h2>
  <p>Kirim email ke ${REPORT}. Untuk hal lainnya, tulis ke alamat yang sama.</p>`,
  },
  };
};
