// English text of the help and legal pages (help, terms, copyright): the source the other languages are translated
// from. {home} and {privacy} in links become the page's own home page and the privacy policy.
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> with the subject “Copyright report: Offgrid”`;
  return {
  ui: {
    nav: [['help', 'Help'], ['privacy', 'Privacy'], ['terms', 'Terms'], ['copyright', 'Copyright']],
    navLabel: 'Help and legal',
    basedOn: `Based on <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez and contributors`,
    notice: '',
  },
  help: {
    title: 'Help',
    description: 'Help for Offgrid: buying the app, refunds, reporting a bug and getting in touch.',
    h1: 'How the app works.',
    intro: `Short, honest answers about Offgrid. Anything these pages don’t cover: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Buying Offgrid</h2>
  <p>Offgrid costs $3.99 once (or the store’s price in your currency), bought in the App Store or Google Play. There is no
    subscription, no ads and no account to make. The app is yours on every device signed in to the same Apple ID or Google
    account: install it again from the store’s list of your purchases.</p>

  <h2>Refunds</h2>
  <p>The store takes the payment, so the store handles refunds; we never see your card. On iPhone and iPad, ask Apple at
    <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. On Android, ask from your order history in Google
    Play (<a href="https://support.google.com/googleplay/answer/2479637">Google’s refund guide</a>).</p>

  <h2>Downloads, space and how it works offline</h2>
  <p>The home page answers the common questions: how much space a country takes, what works with no connection, and what
    the app does on Android. See the <a href="{home}#faq">FAQ</a>.</p>

  <h2>Official alerts and your data</h2>
  <p>Official alerts are optional. What the alerts server keeps while they’re on, and how turning them off deletes it, is in
    the <a href="{privacy}">privacy policy</a>.</p>

  <h2>Something’s broken</h2>
  <p>Open an issue on <a href="${GITHUB}/issues">GitHub</a> or email <a href="mailto:${EMAIL}">${EMAIL}</a>. Tell us your
    device, its iOS or Android version, the app version (in the app’s settings) and what you did before it went wrong; a
    screenshot helps.</p>`,
  },

  terms: {
    title: 'Terms',
    description: 'Terms and conditions for the Offgrid app and its website.',
    h1: 'Terms &amp; conditions.',
    updated: 'Effective December 19, 2026',
    intro: 'These terms cover the Offgrid app and this website.',
    body: `
  <h2>Acceptance</h2>
  <p>By using the Offgrid app or this site, you agree to these terms. If you do not agree, do not use them. We may update
    these terms over time; the effective date above always reflects the current version.</p>

  <h2>What we offer</h2>
  <p>Offgrid is an app for iPhone, iPad and Android that downloads maps, guides, reference archives and a local AI model
    while you are online, so you can use them with no connection. It costs $3.99 once, bought through the App Store or
    Google Play; the purchase and any refund are governed by that store’s terms. This site is the app’s public site, with
    information about it and its policies.</p>

  <h2>Not an emergency service</h2>
  <div class="card"><p>Offgrid helps when there is no network, but it does not replace the emergency services, a doctor, or
    the alerts your authorities send to your phone. In an emergency, call your local emergency number if you can.</p></div>
  <ul>
    <li>The AI assistant runs on your phone and can be wrong.</li>
    <li>Medical and first-aid information is general guidance, not professional advice.</li>
    <li>Maps, routes and points of interest come from open data and can be incomplete or out of date.</li>
    <li>Offgrid does not issue alerts. Official alerts are relayed from public services and can arrive late or not at all.</li>
  </ul>

  <h2>Open source</h2>
  <p>The app’s source code is free software under the <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public
    License, version 3 or later</a>, published at <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>. It is based on
    <a href="${UPSTREAM}">Nomad Pocket</a> by Fran Linde Blázquez and contributors. Nothing in these terms limits your rights
    under that licence. The licence covers the code, not the Offgrid name, logo and wordmark.</p>

  <h2>Content from others</h2>
  <p>What the app downloads (Wikipedia and the other Kiwix archives, OpenStreetMap maps and routing data, official alerts and
    registers) belongs to its authors and comes under their own licences, such as CC BY-SA and ODbL. The app’s Credits
    screen lists them. We don’t control those sources and are not responsible for their content.</p>

  <h2>Acceptable use</h2>
  <ul>
    <li>Do not attempt to disrupt, overload or exploit this site or the alerts server.</li>
    <li>Do not submit automated or false registrations to the alerts server.</li>
    <li>Do not impersonate Offgrid, or use its name to defame, harass or threaten any person or group.</li>
  </ul>

  <h2>Intellectual property</h2>
  <p>The Offgrid name, logo and wordmark belong to ${OPERATOR}. You may refer to the app by name and link to it. Using the name
    or logo for another app, or in a way that suggests we endorse something, needs written permission.</p>

  <h2>Disclaimers</h2>
  <p>The app and the site are provided as-is and as-available, without warranties of any kind, as the GPL also states. To the
    maximum extent permitted by law, ${OPERATOR} is not liable for any indirect, incidental, special, consequential, or
    punitive damages arising from use of the app or the site.</p>

  <h2>Governing law</h2>
  <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada. Disputes will be resolved
    in the courts of Toronto, Ontario.</p>

  <h2>Contact</h2>
  <p>Questions about these terms: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">These terms are our own writing. Before the app goes on sale, they are reviewed by a lawyer.</p>`,
  },

  copyright: {
    title: 'Copyright',
    description: 'How rights holders can report a copyright or trademark problem in Offgrid.',
    h1: 'Copyright &amp; trademarks.',
    updated: 'Last updated December 19, 2026',
    intro: `This page is for rights holders and anyone acting for them. To report a problem, email ${REPORT}.`,
    body: `
  <h2>What Offgrid is</h2>
  <p>Offgrid is an offline app for iPhone, iPad and Android. It has no accounts and no way for people to upload or share
    anything with each other: what someone saves in the app stays on their phone. What it shows comes from:</p>
  <ul>
    <li>archives listed in the app for download from Kiwix’s mirrors: Wikipedia, Wikivoyage, guides, books and courses;</li>
    <li>map and routing packs built from OpenStreetMap, which we publish on <a href="${GITHUB}">GitHub</a>;</li>
    <li>official alerts and health registers from public services;</li>
    <li>the emergency guide and the texts we write ourselves.</li>
  </ul>

  <h2>What to send</h2>
  <ul>
    <li>Your name, your email address, and the rights holder you act for.</li>
    <li>The work or trademark it is about. For a registered trademark, add the registration number and country.</li>
    <li>Where you saw it: the link to the page or store listing, or the screen in the app with the archive’s name, the device
      and the app version. A screenshot helps.</li>
    <li>A statement that you believe in good faith that the use is not authorized by the rights holder or the law, that your
      report is accurate, and that you are allowed to act for the rights holder.</li>
    <li>Your signature. Your typed full name is fine.</li>
  </ul>

  <h2>What we can do</h2>
  <ul>
    <li>Change or remove what we publish: the app, its store listings, this site, our map and routing packs, and the texts we
      write.</li>
    <li>Stop offering an archive in the app’s catalog. Changes inside the app reach people with the next update from the App
      Store or Google Play.</li>
  </ul>

  <h2>What we can’t do</h2>
  <ul>
    <li>Remove a file from Kiwix, Wikipedia or OpenStreetMap. We don’t run them; their own reporting processes can act on it.</li>
    <li>Erase a copy someone already downloaded to their phone.</li>
  </ul>

  <h2>Where to send it</h2>
  <p>Email ${REPORT}. For anything else, write to the same address.</p>`,
  },
  };
};
