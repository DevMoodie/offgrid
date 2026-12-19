// French text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> avec l’objet « Copyright report: Offgrid »`;
  return {
  ui: {
    nav: [['help', 'Aide'], ['privacy', 'Confidentialité'], ['terms', 'Conditions'], ['copyright', 'Droits d’auteur']],
    navLabel: 'Aide et informations juridiques',
    basedOn: `Basé sur <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez et ses contributeurs`,
    notice: 'Cette page est une traduction ; en cas de divergence avec la version anglaise, c’est la version anglaise qui prévaut.',
  },
  help: {
    title: 'Aide',
    description: 'Aide pour Offgrid : acheter l’appli, remboursements, signaler un bug et nous contacter.',
    h1: 'Comment fonctionne l’appli.',
    intro: `Des réponses courtes et honnêtes sur Offgrid. Pour tout ce que ces pages ne couvrent pas : <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Acheter Offgrid</h2>
  <p>Offgrid coûte $3.99 une seule fois (ou le prix du store dans votre devise), à acheter sur l’App Store ou Google Play. Il
    n’y a ni abonnement, ni publicité, ni compte à créer. L’appli vous appartient sur tous les appareils connectés au même
    Apple ID ou au même compte Google : réinstallez-la depuis la liste de vos achats dans le store.</p>

  <h2>Remboursements</h2>
  <p>C’est le store qui encaisse le paiement, c’est donc lui qui gère les remboursements ; nous ne voyons jamais votre carte.
    Sur iPhone et iPad, adressez votre demande à Apple sur <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
    Sur Android, faites la demande depuis votre historique de commandes Google Play
    (<a href="https://support.google.com/googleplay/answer/2479637">guide de remboursement de Google</a>).</p>

  <h2>Téléchargements, espace et fonctionnement hors ligne</h2>
  <p>La page d’accueil répond aux questions courantes : l’espace que prend un pays, ce qui fonctionne sans connexion et ce
    que fait l’appli sur Android. Consultez la <a href="{home}#faq">FAQ</a>.</p>

  <h2>Alertes officielles et vos données</h2>
  <p>Les alertes officielles sont facultatives. Ce que le serveur d’alertes conserve tant qu’elles sont activées, et comment
    leur désactivation le supprime, est expliqué dans la <a href="{privacy}">politique de confidentialité</a>.</p>

  <h2>Quelque chose ne marche pas</h2>
  <p>Ouvrez une issue sur <a href="${GITHUB}/issues">GitHub</a> ou écrivez à <a href="mailto:${EMAIL}">${EMAIL}</a>. Indiquez
    votre appareil, sa version d’iOS ou d’Android, la version de l’appli (dans les réglages de l’appli) et ce que vous avez fait
    avant le problème ; une capture d’écran aide.</p>`,
  },

  terms: {
    title: 'Conditions',
    description: 'Conditions générales de l’appli Offgrid et de son site web.',
    h1: 'Conditions générales.',
    updated: 'En vigueur à compter du 19 décembre 2026',
    intro: 'Les présentes conditions s’appliquent à l’appli Offgrid et à ce site web.',
    body: `
  <h2>Acceptation</h2>
  <p>En utilisant l’appli Offgrid ou ce site, vous acceptez les présentes conditions. Si vous ne les acceptez pas, ne les
    utilisez pas. Nous pouvons mettre à jour ces conditions au fil du temps ; la date d’entrée en vigueur indiquée ci-dessus
    correspond toujours à la version en vigueur.</p>

  <h2>Ce que nous proposons</h2>
  <p>Offgrid est une appli pour iPhone, iPad et Android qui télécharge des cartes, des guides, des archives de référence et un
    modèle d’IA local pendant que vous êtes connecté, afin que vous puissiez les utiliser sans connexion. Elle coûte $3.99 une
    seule fois, achetée via l’App Store ou Google Play ; l’achat et tout remboursement sont régis par les conditions de ce
    store. Ce site est le site public de l’appli, avec des informations sur celle-ci et sur ses politiques.</p>

  <h2>Pas un service d’urgence</h2>
  <div class="card"><p>Offgrid aide quand il n’y a pas de réseau, mais ne remplace ni les services d’urgence, ni un médecin, ni
    les alertes que vos autorités envoient sur votre téléphone. En cas d’urgence, appelez votre numéro d’urgence local si vous
    le pouvez.</p></div>
  <ul>
    <li>L’assistant IA fonctionne sur votre téléphone et peut se tromper.</li>
    <li>Les informations médicales et de premiers secours sont des indications générales, pas un avis professionnel.</li>
    <li>Les cartes, itinéraires et points d’intérêt proviennent de données ouvertes et peuvent être incomplets ou obsolètes.</li>
    <li>Offgrid n’émet pas d’alertes. Les alertes officielles sont relayées depuis des services publics et peuvent arriver en
      retard ou pas du tout.</li>
  </ul>

  <h2>Open source</h2>
  <p>Le code source de l’appli est un logiciel libre distribué sous la <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU
    General Public License, version 3 ou ultérieure</a>, publié sur <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>. Il
    est basé sur <a href="${UPSTREAM}">Nomad Pocket</a> de Fran Linde Blázquez et ses contributeurs. Rien dans les présentes
    conditions ne limite les droits que vous confère cette licence. La licence couvre le code, pas le nom, le logo ni la marque
    verbale Offgrid.</p>

  <h2>Contenus de tiers</h2>
  <p>Ce que l’appli télécharge (Wikipedia et les autres archives Kiwix, les cartes et données d’itinéraires OpenStreetMap, les
    alertes et registres officiels) appartient à ses auteurs et relève de leurs propres licences, comme CC BY-SA et ODbL.
    L’écran Crédits de l’appli les énumère. Nous ne contrôlons pas ces sources et ne sommes pas responsables de leur contenu.</p>

  <h2>Utilisation acceptable</h2>
  <ul>
    <li>N’essayez pas de perturber, de surcharger ou d’exploiter ce site ou le serveur d’alertes.</li>
    <li>N’envoyez pas d’inscriptions automatisées ou fausses au serveur d’alertes.</li>
    <li>Ne vous faites pas passer pour Offgrid et n’utilisez pas son nom pour diffamer, harceler ou menacer une personne ou un
      groupe.</li>
  </ul>

  <h2>Propriété intellectuelle</h2>
  <p>Le nom, le logo et la marque verbale Offgrid appartiennent à ${OPERATOR}. Vous pouvez désigner l’appli par son nom et
    créer un lien vers elle. Utiliser le nom ou le logo pour une autre appli, ou d’une manière qui laisse entendre que nous
    cautionnons quelque chose, nécessite une autorisation écrite.</p>

  <h2>Exclusions de garantie</h2>
  <p>L’appli et le site sont fournis « en l’état » et « selon disponibilité », sans garantie d’aucune sorte, comme l’indique
    également la GPL. Dans toute la mesure permise par la loi, ${OPERATOR} ne saurait être tenu responsable de dommages
    indirects, accessoires, spéciaux, consécutifs ou punitifs découlant de l’utilisation de l’appli ou du site.</p>

  <h2>Droit applicable</h2>
  <p>Les présentes conditions sont régies par les lois de la province de l’Ontario et les lois fédérales du Canada. Les litiges
    seront tranchés par les tribunaux de Toronto, en Ontario.</p>

  <h2>Contact</h2>
  <p>Questions sur ces conditions : <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">Ces conditions sont rédigées par nous-mêmes. Avant la mise en vente de l’appli, elles sont relues par un avocat.</p>`,
  },

  copyright: {
    title: 'Droits d’auteur',
    description: 'Comment les titulaires de droits peuvent signaler un problème de droit d’auteur ou de marque dans Offgrid.',
    h1: 'Droits d’auteur et marques.',
    updated: 'Dernière mise à jour : 19 décembre 2026',
    intro: `Cette page s’adresse aux titulaires de droits et à toute personne agissant en leur nom. Pour signaler un problème, écrivez à ${REPORT}.`,
    body: `
  <h2>Ce qu’est Offgrid</h2>
  <p>Offgrid est une appli hors ligne pour iPhone, iPad et Android. Elle n’a pas de comptes et ne permet pas aux personnes de
    téléverser ou de partager quoi que ce soit entre elles : ce que quelqu’un enregistre dans l’appli reste sur son téléphone.
    Ce qu’elle affiche provient :</p>
  <ul>
    <li>d’archives proposées au téléchargement dans l’appli depuis les miroirs de Kiwix : Wikipedia, Wikivoyage, guides, livres et cours ;</li>
    <li>de paquets de cartes et d’itinéraires construits à partir d’OpenStreetMap, que nous publions sur <a href="${GITHUB}">GitHub</a> ;</li>
    <li>d’alertes officielles et de registres de santé provenant de services publics ;</li>
    <li>du guide d’urgence et des textes que nous rédigeons nous-mêmes.</li>
  </ul>

  <h2>Ce qu’il faut envoyer</h2>
  <ul>
    <li>Votre nom, votre adresse e-mail et le titulaire de droits pour lequel vous agissez.</li>
    <li>L’œuvre ou la marque concernée. Pour une marque déposée, ajoutez le numéro d’enregistrement et le pays.</li>
    <li>L’endroit où vous l’avez vu : le lien vers la page ou la fiche du store, ou l’écran de l’appli avec le nom de l’archive,
      l’appareil et la version de l’appli. Une capture d’écran aide.</li>
    <li>Une déclaration indiquant que vous estimez de bonne foi que l’utilisation n’est autorisée ni par le titulaire des droits
      ni par la loi, que votre signalement est exact et que vous êtes habilité à agir pour le compte du titulaire des droits.</li>
    <li>Votre signature. Votre nom complet tapé suffit.</li>
  </ul>

  <h2>Ce que nous pouvons faire</h2>
  <ul>
    <li>Modifier ou retirer ce que nous publions : l’appli, ses fiches dans les stores, ce site, nos paquets de cartes et
      d’itinéraires, et les textes que nous rédigeons.</li>
    <li>Cesser de proposer une archive dans le catalogue de l’appli. Les changements dans l’appli parviennent aux personnes avec
      la prochaine mise à jour de l’App Store ou de Google Play.</li>
  </ul>

  <h2>Ce que nous ne pouvons pas faire</h2>
  <ul>
    <li>Retirer un fichier de Kiwix, de Wikipedia ou d’OpenStreetMap. Nous ne les gérons pas ; leurs propres procédures de
      signalement peuvent intervenir.</li>
    <li>Effacer une copie que quelqu’un a déjà téléchargée sur son téléphone.</li>
  </ul>

  <h2>Où l’envoyer</h2>
  <p>Écrivez à ${REPORT}. Pour toute autre question, écrivez à la même adresse.</p>`,
  },
  };
};
