// Spanish text of the help and legal pages (same keys as en.mjs).
export default ({ GITHUB, UPSTREAM, OPERATOR, EMAIL }) => {
  const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> con el asunto «Copyright report: Offgrid»`;
  return {
  ui: {
    nav: [['help', 'Ayuda'], ['privacy', 'Privacidad'], ['terms', 'Términos'], ['copyright', 'Copyright']],
    navLabel: 'Ayuda e información legal',
    basedOn: `Basado en <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez y colaboradores`,
    notice: 'Esta página es una traducción; si difiere de la versión en inglés, prevalece la versión en inglés.',
  },
  help: {
    title: 'Ayuda',
    description: 'Ayuda de Offgrid: comprar la app, reembolsos, informar de un error y ponerte en contacto.',
    h1: 'Cómo funciona la app.',
    intro: `Respuestas breves y sinceras sobre Offgrid. Para todo lo que no cubran estas páginas: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    body: `
  <h2>Comprar Offgrid</h2>
  <p>Offgrid cuesta 3,99 $ una sola vez (o el precio de la tienda en tu moneda) y se compra en el App Store o en Google Play.
    No hay suscripción, ni anuncios, ni cuenta que crear. La app es tuya en todos los dispositivos con el mismo Apple ID o la
    misma cuenta de Google: vuelve a instalarla desde la lista de tus compras en la tienda.</p>

  <h2>Reembolsos</h2>
  <p>El pago lo cobra la tienda, así que los reembolsos los gestiona la tienda; nosotros nunca vemos tu tarjeta. En iPhone y
    iPad, pídeselo a Apple en <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. En Android, pídelo desde
    tu historial de pedidos de Google Play (<a href="https://support.google.com/googleplay/answer/2479637">guía de reembolsos de Google</a>).</p>

  <h2>Descargas, espacio y cómo funciona sin conexión</h2>
  <p>La página de inicio responde a las preguntas habituales: cuánto espacio ocupa un país, qué funciona sin conexión y qué
    hace la app en Android. Consulta las <a href="{home}#faq">preguntas frecuentes</a>.</p>

  <h2>Avisos oficiales y tus datos</h2>
  <p>Los avisos oficiales son opcionales. Qué guarda el servidor de avisos mientras están activados, y cómo se borra al
    desactivarlos, se explica en la <a href="{privacy}">política de privacidad</a>.</p>

  <h2>Algo no funciona</h2>
  <p>Abre una incidencia en <a href="${GITHUB}/issues">GitHub</a> o escribe a <a href="mailto:${EMAIL}">${EMAIL}</a>. Dinos tu
    dispositivo, su versión de iOS o Android, la versión de la app (en los ajustes de la app) y qué hiciste antes de que
    fallara; una captura de pantalla ayuda.</p>`,
  },

  terms: {
    title: 'Términos',
    description: 'Términos y condiciones de la app Offgrid y de su sitio web.',
    h1: 'Términos y condiciones.',
    updated: 'En vigor desde el 19 de diciembre de 2026',
    intro: 'Estos términos se aplican a la app Offgrid y a este sitio web.',
    body: `
  <h2>Aceptación</h2>
  <p>Al usar la app Offgrid o este sitio, aceptas estos términos. Si no los aceptas, no los uses. Podemos actualizar estos
    términos con el tiempo; la fecha de entrada en vigor indicada arriba siempre corresponde a la versión vigente.</p>

  <h2>Qué ofrecemos</h2>
  <p>Offgrid es una app para iPhone, iPad y Android que descarga mapas, guías, archivos de consulta y un modelo de IA local
    mientras tienes conexión, para que puedas usarlos sin ella. Cuesta 3,99 $ una sola vez y se compra a través del App Store
    o de Google Play; la compra y cualquier reembolso se rigen por los términos de esa tienda. Este sitio es el sitio público
    de la app, con información sobre ella y sus políticas.</p>

  <h2>No es un servicio de emergencias</h2>
  <div class="card"><p>Offgrid ayuda cuando no hay red, pero no sustituye a los servicios de emergencia, a un médico ni a las
    alertas que tus autoridades envían a tu móvil. En una emergencia, llama a tu número de emergencias local si puedes.</p></div>
  <ul>
    <li>El asistente de IA funciona en tu teléfono y puede equivocarse.</li>
    <li>La información médica y de primeros auxilios es orientación general, no asesoramiento profesional.</li>
    <li>Los mapas, las rutas y los puntos de interés proceden de datos abiertos y pueden estar incompletos o desactualizados.</li>
    <li>Offgrid no emite avisos. Los avisos oficiales se retransmiten desde servicios públicos y pueden llegar tarde o no llegar.</li>
  </ul>

  <h2>Código abierto</h2>
  <p>El código fuente de la app es software libre bajo la <a href="https://www.gnu.org/licenses/gpl-3.0.html">GNU General Public
    License, versión 3 o posterior</a>, publicado en <a href="${GITHUB}">github.com/DevMoodie/offgrid</a>. Está basado en
    <a href="${UPSTREAM}">Nomad Pocket</a>, de Fran Linde Blázquez y colaboradores. Nada de lo dispuesto en estos términos limita
    los derechos que te otorga esa licencia. La licencia cubre el código, no el nombre, el logotipo ni la marca denominativa de
    Offgrid.</p>

  <h2>Contenido de terceros</h2>
  <p>Lo que descarga la app (Wikipedia y los demás archivos de Kiwix, los mapas y datos de rutas de OpenStreetMap, los avisos
    y registros oficiales) pertenece a sus autores y está sujeto a sus propias licencias, como CC BY-SA y ODbL. La pantalla de
    Créditos de la app las enumera. No controlamos esas fuentes y no somos responsables de su contenido.</p>

  <h2>Uso aceptable</h2>
  <ul>
    <li>No intentes interrumpir, sobrecargar ni explotar este sitio o el servidor de avisos.</li>
    <li>No envíes registros automatizados o falsos al servidor de avisos.</li>
    <li>No te hagas pasar por Offgrid ni uses su nombre para difamar, acosar o amenazar a ninguna persona o grupo.</li>
  </ul>

  <h2>Propiedad intelectual</h2>
  <p>El nombre, el logotipo y la marca denominativa de Offgrid pertenecen a ${OPERATOR}. Puedes referirte a la app por su nombre
    y enlazarla. Usar el nombre o el logotipo para otra app, o de un modo que sugiera que respaldamos algo, requiere permiso por
    escrito.</p>

  <h2>Exención de responsabilidad</h2>
  <p>La app y el sitio se ofrecen «tal cual» y «según disponibilidad», sin garantías de ningún tipo, como también establece la
    GPL. En la máxima medida permitida por la ley, ${OPERATOR} no será responsable de ningún daño indirecto, incidental,
    especial, consecuente o punitivo derivado del uso de la app o del sitio.</p>

  <h2>Ley aplicable</h2>
  <p>Estos términos se rigen por las leyes de la provincia de Ontario y las leyes federales de Canadá. Las controversias se
    resolverán ante los tribunales de Toronto, Ontario.</p>

  <h2>Contacto</h2>
  <p>Preguntas sobre estos términos: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <p class="muted">Estos términos los hemos redactado nosotros. Antes de que la app se ponga a la venta, los revisa un abogado.</p>`,
  },

  copyright: {
    title: 'Copyright',
    description: 'Cómo pueden los titulares de derechos notificar un problema de derechos de autor o de marca en Offgrid.',
    h1: 'Derechos de autor y marcas.',
    updated: 'Última actualización: 19 de diciembre de 2026',
    intro: `Esta página es para los titulares de derechos y para quien actúe en su nombre. Para notificar un problema, escribe a ${REPORT}.`,
    body: `
  <h2>Qué es Offgrid</h2>
  <p>Offgrid es una app sin conexión para iPhone, iPad y Android. No tiene cuentas ni ninguna forma de que las personas suban
    o compartan nada entre sí: lo que alguien guarda en la app se queda en su teléfono. Lo que muestra procede de:</p>
  <ul>
    <li>archivos que la app ofrece para descargar desde los servidores espejo de Kiwix: Wikipedia, Wikivoyage, guías, libros y cursos;</li>
    <li>paquetes de mapas y rutas elaborados a partir de OpenStreetMap, que publicamos en <a href="${GITHUB}">GitHub</a>;</li>
    <li>avisos oficiales y registros sanitarios de servicios públicos;</li>
    <li>la guía de emergencia y los textos que redactamos nosotros.</li>
  </ul>

  <h2>Qué enviar</h2>
  <ul>
    <li>Tu nombre, tu dirección de correo electrónico y el titular de derechos en cuyo nombre actúas.</li>
    <li>La obra o la marca a la que se refiere. Si es una marca registrada, añade el número de registro y el país.</li>
    <li>Dónde lo viste: el enlace a la página o a la ficha de la tienda, o la pantalla de la app con el nombre del archivo, el
      dispositivo y la versión de la app. Una captura de pantalla ayuda.</li>
    <li>Una declaración de que crees de buena fe que el uso no está autorizado por el titular de derechos ni por la ley, de que
      tu notificación es exacta y de que estás autorizado para actuar en nombre del titular de derechos.</li>
    <li>Tu firma. Basta con tu nombre completo escrito.</li>
  </ul>

  <h2>Qué podemos hacer</h2>
  <ul>
    <li>Modificar o retirar lo que publicamos: la app, sus fichas en las tiendas, este sitio, nuestros paquetes de mapas y rutas,
      y los textos que redactamos.</li>
    <li>Dejar de ofrecer un archivo en el catálogo de la app. Los cambios dentro de la app llegan a las personas con la siguiente
      actualización del App Store o de Google Play.</li>
  </ul>

  <h2>Qué no podemos hacer</h2>
  <ul>
    <li>Retirar un archivo de Kiwix, Wikipedia u OpenStreetMap. No los gestionamos nosotros; sus propios procedimientos de
      notificación pueden actuar al respecto.</li>
    <li>Borrar una copia que alguien ya haya descargado en su teléfono.</li>
  </ul>

  <h2>Dónde enviarlo</h2>
  <p>Escribe a ${REPORT}. Para cualquier otra cosa, escribe a la misma dirección.</p>`,
  },
  };
};
