// German text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> mit dem Betreff „Copyright report: Offgrid“`;
  return {
  ui: {
    nav: [['help', 'Hilfe'], ['privacy', 'Datenschutz'], ['terms', 'Nutzungsbedingungen'], ['copyright', 'Urheberrecht']],
    navLabel: 'Hilfe und Rechtliches',
    basedOn: `Basiert auf <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez und Mitwirkende`,
    notice: 'Diese Seite ist eine Übersetzung; bei Abweichungen von der englischen Fassung ist die englische Fassung maßgeblich.',
  },
  help: {
    title: 'Hilfe',
    description: 'Hilfe zu Offgrid: die App kaufen, Erstattungen, einen Fehler melden und Kontakt aufnehmen.',
    h1: 'So funktioniert die App.',
    intro: `Kurze, ehrliche Antworten zu Offgrid. Alles, was diese Seiten nicht abdecken: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Offgrid kaufen</h2>
  <p>Offgrid kostet einmalig $3.99 (oder den Preis des Stores in deiner Währung) und wird im App Store oder bei Google Play
    gekauft. Es gibt kein Abo, keine Werbung und kein Konto, das du anlegen musst. Die App gehört dir auf jedem Gerät, das mit
    derselben Apple ID oder demselben Google-Konto angemeldet ist: Installiere sie erneut aus der Liste deiner Käufe im Store.</p>

  <h2>Erstattungen</h2>
  <p>Der Store nimmt die Zahlung entgegen, also kümmert sich der Store um Erstattungen; wir sehen deine Karte nie. Auf iPhone
    und iPad wendest du dich an Apple unter <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Auf Android
    beantragst du sie über deinen Bestellverlauf bei Google Play
    (<a href="https://support.google.com/googleplay/answer/2479637">Googles Anleitung zu Erstattungen</a>).</p>

  <h2>Downloads, Speicherplatz und wie es offline funktioniert</h2>
  <p>Die Startseite beantwortet die häufigen Fragen: wie viel Speicher ein Land braucht, was ohne Verbindung funktioniert und
    was die App auf Android kann. Sieh dir die <a href="{home}#faq">FAQ</a> an.</p>

  <h2>Amtliche Warnungen und deine Daten</h2>
  <p>Amtliche Warnungen sind optional. Was der Warnungsserver speichert, solange sie eingeschaltet sind, und wie das Ausschalten
    es löscht, steht in der <a href="{privacy}">Datenschutzerklärung</a>.</p>

  <h2>Etwas funktioniert nicht</h2>
  <p>Eröffne ein Issue auf <a href="${GITHUB}/issues">GitHub</a> oder schreib an <a href="mailto:${EMAIL}">${EMAIL}</a>. Nenne
    uns dein Gerät, seine iOS- oder Android-Version, die App-Version (in den Einstellungen der App) und was du getan hast, bevor
    der Fehler auftrat; ein Screenshot hilft.</p>`,
  },

  terms: {
    title: 'Nutzungsbedingungen',
    description: 'Nutzungsbedingungen für die Offgrid-App und ihre Website.',
    h1: 'Nutzungsbedingungen.',
    updated: 'Gültig ab 19. Dezember 2026',
    intro: 'Diese Bedingungen gelten für die Offgrid-App und diese Website.',
    body: `
  <h2>Annahme</h2>
  <p>Indem du die Offgrid-App oder diese Website nutzt, stimmst du diesen Bedingungen zu. Wenn du nicht zustimmst, nutze sie
    nicht. Wir können diese Bedingungen mit der Zeit aktualisieren; das oben genannte Gültigkeitsdatum gibt immer die aktuelle
    Fassung wieder.</p>

  <h2>Was wir anbieten</h2>
  <p>Offgrid ist eine App für iPhone, iPad und Android, die Karten, Ratgeber, Nachschlagearchive und ein lokales KI-Modell
    herunterlädt, solange du online bist, damit du sie ohne Verbindung nutzen kannst. Sie kostet einmalig $3.99 und wird über
    den App Store oder Google Play gekauft; für den Kauf und jede Erstattung gelten die Bedingungen des jeweiligen Stores.
    Diese Website ist die öffentliche Website der App, mit Informationen über sie und ihre Richtlinien.</p>

  <h2>Kein Notdienst</h2>
  <div class="card"><p>Offgrid hilft, wenn es kein Netz gibt, ersetzt aber weder die Notdienste noch einen Arzt noch die
    Warnungen, die deine Behörden an dein Handy senden. Ruf im Notfall die örtliche Notrufnummer an, wenn du kannst.</p></div>
  <ul>
    <li>Der KI-Assistent läuft auf deinem Handy und kann sich irren.</li>
    <li>Medizinische und Erste-Hilfe-Informationen sind allgemeine Hinweise, keine fachliche Beratung.</li>
    <li>Karten, Routen und Points of Interest stammen aus offenen Daten und können unvollständig oder veraltet sein.</li>
    <li>Offgrid gibt keine Warnungen heraus. Amtliche Warnungen werden von öffentlichen Diensten weitergeleitet und können
      verspätet oder gar nicht ankommen.</li>
  </ul>

  <h2>Open Source</h2>
  <p>Der Quellcode der App ist freie Software unter der <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public
    License, Version 3 oder später</a>, veröffentlicht unter <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>. Er basiert
    auf <a href="${UPSTREAM}">Nomad Pocket</a> von Fran Linde Blázquez und Mitwirkenden. Nichts in diesen Bedingungen
    schränkt deine Rechte aus dieser Lizenz ein. Die Lizenz umfasst den Code, nicht den Namen, das Logo und die Wortmarke
    Offgrid.</p>

  <h2>Inhalte Dritter</h2>
  <p>Was die App herunterlädt (Wikipedia und die anderen Kiwix-Archive, Karten und Routingdaten von OpenStreetMap, amtliche
    Warnungen und Register), gehört seinen Urhebern und unterliegt deren eigenen Lizenzen, etwa CC BY-SA und ODbL. Der
    Bildschirm „Credits“ der App führt sie auf. Wir haben keinen Einfluss auf diese Quellen und sind für ihre Inhalte nicht
    verantwortlich.</p>

  <h2>Zulässige Nutzung</h2>
  <ul>
    <li>Versuche nicht, diese Website oder den Warnungsserver zu stören, zu überlasten oder auszunutzen.</li>
    <li>Sende keine automatisierten oder falschen Registrierungen an den Warnungsserver.</li>
    <li>Gib dich nicht als Offgrid aus und nutze seinen Namen nicht, um eine Person oder Gruppe zu verleumden, zu belästigen
      oder zu bedrohen.</li>
  </ul>

  <h2>Geistiges Eigentum</h2>
  <p>Der Name, das Logo und die Wortmarke Offgrid gehören ${OPERATOR}. Du darfst die App beim Namen nennen und auf sie
    verlinken. Den Namen oder das Logo für eine andere App zu verwenden oder so, dass der Eindruck entsteht, wir würden etwas
    unterstützen, erfordert eine schriftliche Genehmigung.</p>

  <h2>Haftungsausschluss</h2>
  <p>Die App und die Website werden „wie besehen“ und „wie verfügbar“ bereitgestellt, ohne Gewährleistung jeglicher Art, wie
    es auch die GPL festhält. Soweit gesetzlich zulässig, haftet ${OPERATOR} nicht für mittelbare, Neben-, besondere oder
    Folgeschäden oder für Schadensersatz mit Strafcharakter, die aus der Nutzung der App oder der Website entstehen.</p>

  <h2>Anwendbares Recht</h2>
  <p>Diese Bedingungen unterliegen den Gesetzen der Provinz Ontario und den Bundesgesetzen Kanadas. Streitigkeiten werden vor
    den Gerichten in Toronto, Ontario, beigelegt.</p>

  <h2>Kontakt</h2>
  <p>Fragen zu diesen Bedingungen: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">Diese Bedingungen haben wir selbst verfasst. Bevor die App in den Verkauf geht, werden sie von einem Anwalt geprüft.</p>`,
  },

  copyright: {
    title: 'Urheberrecht',
    description: 'Wie Rechteinhaber ein Urheberrechts- oder Markenproblem in Offgrid melden können.',
    h1: 'Urheberrecht und Marken.',
    updated: 'Zuletzt aktualisiert am 19. Dezember 2026',
    intro: `Diese Seite richtet sich an Rechteinhaber und alle, die in ihrem Auftrag handeln. Um ein Problem zu melden, schreib eine E-Mail an ${REPORT}.`,
    body: `
  <h2>Was Offgrid ist</h2>
  <p>Offgrid ist eine Offline-App für iPhone, iPad und Android. Sie hat keine Konten und keine Möglichkeit, dass Menschen etwas
    hochladen oder miteinander teilen: Was jemand in der App speichert, bleibt auf seinem Handy. Was sie anzeigt, stammt aus:</p>
  <ul>
    <li>Archiven, die in der App zum Herunterladen von den Spiegelservern von Kiwix angeboten werden: Wikipedia, Wikivoyage, Ratgeber, Bücher und Kurse;</li>
    <li>Karten- und Routingpaketen, die aus OpenStreetMap erstellt werden und die wir auf <a href="${GITHUB}">GitHub</a> veröffentlichen;</li>
    <li>amtlichen Warnungen und Gesundheitsregistern öffentlicher Dienste;</li>
    <li>dem Notfallratgeber und den Texten, die wir selbst schreiben.</li>
  </ul>

  <h2>Was du schicken solltest</h2>
  <ul>
    <li>Deinen Namen, deine E-Mail-Adresse und den Rechteinhaber, für den du handelst.</li>
    <li>Das Werk oder die Marke, um das bzw. die es geht. Bei einer eingetragenen Marke füge die Registernummer und das Land hinzu.</li>
    <li>Wo du es gesehen hast: den Link zur Seite oder zum Store-Eintrag oder den Bildschirm in der App mit dem Namen des
      Archivs, dem Gerät und der App-Version. Ein Screenshot hilft.</li>
    <li>Eine Erklärung, dass du in gutem Glauben davon ausgehst, dass die Nutzung weder vom Rechteinhaber noch vom Gesetz
      gestattet ist, dass deine Meldung zutreffend ist und dass du berechtigt bist, für den Rechteinhaber zu handeln.</li>
    <li>Deine Unterschrift. Dein getippter vollständiger Name genügt.</li>
  </ul>

  <h2>Was wir tun können</h2>
  <ul>
    <li>Ändern oder entfernen, was wir veröffentlichen: die App, ihre Store-Einträge, diese Website, unsere Karten- und
      Routingpakete und die Texte, die wir schreiben.</li>
    <li>Ein Archiv nicht mehr im Katalog der App anbieten. Änderungen in der App erreichen die Menschen mit dem nächsten Update
      aus dem App Store oder von Google Play.</li>
  </ul>

  <h2>Was wir nicht tun können</h2>
  <ul>
    <li>Eine Datei bei Kiwix, Wikipedia oder OpenStreetMap entfernen. Wir betreiben sie nicht; ihre eigenen Meldeverfahren
      können sich darum kümmern.</li>
    <li>Eine Kopie löschen, die jemand bereits auf sein Handy heruntergeladen hat.</li>
  </ul>

  <h2>Wohin du sie schickst</h2>
  <p>Schreib eine E-Mail an ${REPORT}. Für alles andere schreib an dieselbe Adresse.</p>`,
  },
  };
};
