#!/usr/bin/env node
// Builds the landing page in both languages from one template: site/index.html (en, the root) and
// site/es/index.html, the help and legal pages (site/help.html, terms.html, copyright.html, English only),
// plus site/sitemap.xml. site/privacy.html is written by hand. The copy lives here, side by side, so the two pages never
// drift apart. Phone screens come from site/img/screens/<lang>/<key>.webp (scripts/site/images.py);
// a missing screen is replaced by a contour plate, so rerun this after new captures.
// Run from the repo root: node scripts/site/build.mjs [--check]   (--check fails if the output is stale)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = join(ROOT, 'site');
// Served by Firebase Hosting (site/firebase.json). Placeholders until Offgrid has a contact address and store listings.
const ORIGIN = 'https://offgrid-58547.web.app';
const EMAIL = '[CONTACT EMAIL]';
const OPERATOR = '[OPERATOR NAME]';
// Flip to the store URLs once the listings are public: the "coming soon" badges become links.
const APP_STORE = null;
const GOOGLE_PLAY = null;
const GITHUB = 'https://github.com/DevMoodie/offgrid';
// Offgrid is a fork of Nomad Pocket (GPL-3.0-or-later): the credit stays on every page.
const UPSTREAM = 'https://github.com/franlindebl/nomad-pocket';
const NOMAD = 'https://github.com/Crosstalk-Solutions/project-nomad';

// Lucide icons (lucide.dev, ISC licence), the same set the app uses.
const ICONS = {
  zapOff:
    '<path d="M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317"/><path d="M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773"/><path d="M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643"/><path d="m2 2 20 20"/>',
  wifiOff:
    '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
  shieldAlert:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  shieldCheck:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  storm: '<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  siren:
    '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  heartPulse:
    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M13 8H7"/><path d="M17 12H7"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  backpack:
    '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  power: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  bellRing:
    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',
  phone:
    '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
};
const icon = (name, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${ICONS[name]}</svg>`;

// Trail palette: ink plates, blaze for what's urgent, sage for what's calm.
const HUE = { maps: '#5E7A5A', medicine: '#C2410C', survival: '#C2410C', ai: '#1D2B22', reference: '#5E7A5A', education: '#1D2B22', alerts: '#C2410C' };

const COPY = {
  es: {
    path: '/es/',
    title: 'Offgrid: Offline Survival Kit · la app de emergencia que funciona en un apagón y sin internet',
    description:
      'Navegador GPS con CarPlay, guías de supervivencia, hospitales cercanos, avisos oficiales, Wikipedia, cursos e IA en tu móvil, aunque haya un apagón o se caiga internet. 3,99 $ una sola vez, sin anuncios ni suscripciones, y de código abierto.',
    ogLocale: 'es_ES',
    ogAlt: 'Offgrid: navegador GPS y guías de supervivencia en tu móvil, aunque haya un apagón.',
    skip: 'Saltar al contenido',
    nav: [['#escenarios', 'Por qué'], ['#funciones', 'Funciones'], ['#como-funciona', 'Cómo funciona'], ['#privacidad', 'Privacidad'], ['#preguntas', 'Preguntas']],
    ids: { scenarios: 'escenarios', features: 'funciones', how: 'como-funciona', privacy: 'privacidad', faq: 'preguntas', download: 'descargar', support: 'soporte' },
    langSwitch: { href: '../', label: 'EN', title: 'Read in English', hreflang: 'en' },
    langHint: { test: '!es', text: 'This page is also in English.', link: 'Read in English →' },
    download: 'Descargar la app',
    appStoreAlt: 'Descargar en el App Store',
    googlePlayAlt: 'Disponible en Google Play',
    soon: 'Próximamente en las tiendas',
    hero: {
      status: ['Sin conexión', 'todo funciona'],
      h1: 'Navegador GPS y guías de supervivencia en tu móvil, <em>aunque haya un apagón.</em>',
      lead: '<strong>Lo preparas hoy con conexión y mañana funciona sin internet, sin cobertura y sin luz.</strong> Con navegación en CarPlay, hospitales cercanos, avisos oficiales, Wikipedia, cursos y una IA que vive en tu teléfono. 3,99 $ una sola vez. Sin anuncios, sin suscripciones, sin rastreo.',
      facts: ['3,99 $ una vez', 'Código abierto', 'Sin suscripciones', 'Sin anuncios'],
      mock: {
        chip: 'Sin conexión · GPS',
        label: 'Emergencias · España',
        number: '112',
        call: 'Llamar',
        alert: ['Aviso naranja por lluvias', 'AEMET · hasta las 21:00'],
        tiles: ['Ayuda cerca', 'Primeros auxilios', 'Plan familiar', 'Compartir posición'],
        kit: 'Tu kit',
        ready: '4 de 4 listos',
        items: [['Mapa · España', '4,7 GB'], ['Asistente sin conexión', '533 MB']],
      },
    },
    ticker: ['Apagón', 'Caída de internet', 'Ciberataque', 'Tormenta', 'Inundación', 'Sin cobertura', 'Sin roaming', 'Fallo informático masivo'],
    story: {
      over: ['01', 'Por qué'],
      stamp: '28·04·2025',
      stampSmall: '12:33 · Península Ibérica',
      h2: '¿Y si mañana <em>se cae internet?</em>',
      paras: [
        'Aquel lunes, España y Portugal se quedaron sin luz durante horas. Sin electricidad, las antenas de telefonía aguantaron lo que les duraron las baterías, y <strong>muchos móviles se quedaron sin datos ni cobertura</strong>: sin mapas, sin buscador, sin forma de consultar qué hacer.',
        'Un apagón, un ciberataque, una tormenta o un fallo informático masivo bastan para dejar el móvil mudo justo cuando más falta hace. <strong>Offgrid guarda lo esencial en el propio teléfono</strong>, para que siga funcionando cuando todo lo demás falla.',
      ],
    },
    scenarios: [
      ['zapOff', 'Apagón', 'Sin luz, las antenas aguantan poco. Tus mapas, tus guías y tu plan siguen en el móvil.'],
      ['wifiOff', 'Caída de internet', 'Falla tu operador o un gran servicio en la nube. Nada de lo que llevas depende de ellos.'],
      ['shieldAlert', 'Ciberataque', 'Si atacan las redes o los servicios que usas, lo tuyo sigue en tu teléfono, intacto.'],
      ['storm', 'Tormenta o inundación', 'Mientras hay red, los avisos oficiales te dicen lo que viene; cuando el temporal la tumba, sabes dónde está el hospital, la farmacia o el agua.'],
      ['mountain', 'Sin cobertura', 'Montaña, mar, una carretera perdida: rutas y respuestas sin una sola barra de señal.'],
      ['globe', 'De viaje', 'En otro país, sin roaming ni tarjeta local, con su mapa y el número de emergencias del país en el que estás.'],
    ],
    sim: {
      label: 'Red',
      on: 'Conectado',
      off: 'Sin conexión',
      cut: 'Cortar la conexión',
      restore: 'Volver a conectar',
      normal: 'Un móvil cualquiera',
      ours: 'Con Offgrid',
      rows: ['Mapas y rutas', 'El hospital más cercano', 'Qué hacer ante una emergencia', 'Wikipedia', 'Asistente de IA'],
      works: 'Funciona',
      down: 'Sin conexión',
      foot: 'Tus mapas, guías y respuestas están en el móvil, no en un servidor: si la red cae, no dependen de ella.',
    },
    featuresHead: {
      over: ['02', 'Qué llevas en el bolsillo'],
      h2: 'Un kit de supervivencia <em>que cabe en tu móvil</em>',
      intro: 'Todo lo que buscarías en internet en una emergencia, descargado de antemano y listo para usar sin red.',
      numbers: [['200+', 'fichas de emergencia'], ['90', 'archivos de conocimiento'], ['14', 'cursos'], ['3,99 $', 'una vez, sin suscripciones']],
    },
    features: [
      {
        screen: 'navigation', icon: 'map', hue: HUE.maps, over: 'Mapas y navegación',
        h3: 'Mapas que no se apagan',
        p: 'Tu país entero en el móvil: cada calle, camino y edificio. Calcula rutas en coche, a pie o en bici sin red, con indicaciones por voz que siguen guiándote con la pantalla bloqueada y una ruta nueva si te sales. Con los dos países descargados, una sola ruta cruza la frontera.',
        checks: ['Busca calles, portales, lugares y categorías sin internet, con lo cercano primero y tus lugares recientes', 'Toca cualquier punto del mapa: qué es, su dirección, su teléfono y si está abierto ahora', 'En coche, el límite de velocidad de la vía y un aviso si lo superas', 'Brújula, coordenadas y UTM, lugares guardados', 'Mapas de 241 países y territorios, rutas en 233, y un mapa mundial incluido'],
        alt: 'Navegación por voz sin conexión en Madrid',
      },
      {
        screen: 'carplay', car: 'carplay-car', icon: 'car', hue: HUE.maps, over: 'CarPlay',
        h3: 'Tu ruta, en la pantalla del coche',
        p: 'Conecta el iPhone y Offgrid aparece en CarPlay: el mapa sin conexión y la navegación giro a giro en la pantalla del coche, con indicaciones por voz. También sin cobertura, en mitad de la carretera.',
        checks: ['Busca un destino, elige un lugar guardado o el hospital, la farmacia o la gasolinera más cercanos', 'Maniobras, distancia y hora de llegada, tu velocidad y la señal del límite de la vía', 'Empieza el viaje en el móvil o en el coche: los dos van a la par'],
        note: 'CarPlay: en iPhone.',
        alt: 'La misma ruta en el iPhone',
        carAlt: 'Navegación giro a giro de Offgrid en la pantalla de CarPlay',
      },
      {
        screen: 'emergency', icon: 'siren', hue: HUE.medicine, over: 'Emergencias',
        h3: 'Lo que necesitas, a tu alrededor',
        p: 'Hospitales y centros de salud, farmacias, desfibriladores, policía, bomberos, agua potable, refugios, gasolineras, supermercados y embajadas: lo más cercano primero, con la distancia y la dirección. Un toque y te lleva hasta allí.',
        checks: ['Llama al número de emergencias del país en el que estás: lo sabe sin conexión', 'En más de 25 países, completado con los registros sanitarios oficiales (en España, Sanidad y las comunidades)', 'Comparte tu posición exacta por mensaje (coordenadas y UTM)', 'El GPS no necesita datos: sabes dónde estás aunque no haya cobertura'],
        alt: 'Hospitales y servicios de emergencia cercanos, sin conexión',
      },
      {
        screen: 'alerts', icon: 'bellRing', hue: HUE.alerts, over: 'Avisos oficiales',
        h3: 'Te avisa antes de que llegue',
        p: 'Cuando AEMET, MeteoAlarm u otro servicio oficial emite un aviso naranja o rojo para tu zona, o hay un terremoto fuerte cerca, te llega una notificación en cuanto se publica, para que te prepares mientras aún hay conexión.',
        checks: ['AEMET en España, MeteoAlarm en 35 países europeos, el NWS en Estados Unidos, GDACS en el resto del mundo y terremotos de USGS y EMSC', 'El texto oficial, quién lo emite y hasta cuándo, con la zona en el mapa, la ficha de la guía, tu plan y tu mochila', 'Opcional: tú eliges desde qué nivel avisar y si quieres terremotos'],
        note: 'Offgrid no emite avisos. En una emergencia, sigue las alertas de tus autoridades y llama al número de emergencias.',
        alt: 'Aviso oficial naranja por lluvias en Madrid: texto oficial, vigencia y qué hacer',
      },
      {
        screen: 'firstaid', icon: 'heartPulse', hue: HUE.survival, over: 'Guía de emergencia',
        h3: 'Qué hacer, paso a paso',
        p: 'Más de 200 fichas basadas en fuentes oficiales: reanimación, hemorragias, quemaduras, atragantamiento, incendios, inundaciones… En la app desde el primer minuto, sin descargar nada.',
        checks: ['Textos breves, pensados para leerse con prisa', 'Cada ficha indica su fuente y su licencia, y si es texto oficial o redacción nuestra', 'Búsqueda instantánea dentro de la guía'],
        note: 'Primeros auxilios e información médica: en iPhone y iPad. En Android, el resto de la guía.',
        alt: 'Guía de emergencias con fichas de primeros auxilios',
      },
      {
        screen: 'assistant', icon: 'message', hue: HUE.ai, over: 'Asistente sin conexión',
        h3: 'Una IA que no necesita internet',
        p: 'Pregúntale «¿cómo potabilizo agua?» en mitad de la nada: responde con tu biblioteca, la guía y tu plan, y te enseña las fuentes. Funciona en tu teléfono, con un modelo abierto que descargas o, en los iPhone con Apple Intelligence, con el modelo de Apple. En Android, con un modelo que descargas.',
        checks: ['Pregúntale por el mapa: la farmacia más cercana, una ruta, dónde estás. La respuesta sale de tus mapas, no de la IA', 'Las preguntas urgentes reciben la ficha de la guía tal cual, incluso sin modelo', 'Dicta tus preguntas: la voz se procesa en el dispositivo', 'Tus preguntas no salen del móvil'],
        note: 'Respuestas de salud y primeros auxilios: en iPhone y iPad.',
        alt: 'Asistente de IA respondiendo sin conexión con fuentes',
      },
      {
        screen: 'library', icon: 'book', hue: HUE.reference, over: 'Biblioteca',
        h3: 'Todo el conocimiento, sin red',
        p: 'Wikipedia en español o en inglés, de sus 50.000 mejores artículos a la enciclopedia entera, según tu espacio. 80 archivos de supervivencia, agua y alimentos, agricultura, reparaciones y más, guías en PDF, y miles del catálogo de Kiwix.',
        checks: ['Búsqueda de texto completo en todos tus libros y sus PDF', '14 cursos para aprender lo que haga falta', 'Pásale un archivo a otro móvil sin internet', 'Lectura en oscuro o en modo papel'],
        alt: 'Biblioteca offline con Wikipedia y guías',
      },
      {
        screen: 'plan', icon: 'backpack', hue: HUE.education, over: 'Plan y mochila',
        h3: 'Tu familia sabe qué hacer',
        p: 'Puntos de encuentro en el mapa, contactos, números importantes y notas de la casa, también en PDF para imprimir. Y una mochila de emergencia a la medida de tu hogar, con avisos de caducidad.',
        checks: ['Agua, comida y medicación calculadas para adultos, niños y mascotas, de 72 horas a dos semanas', 'Recordatorios locales antes de que algo caduque', 'Tu plan no sale del móvil salvo que tú lo compartas (o en tus copias de seguridad)'],
        alt: 'Plan familiar con puntos de encuentro y contactos',
      },
    ],
    how: {
      over: ['03', 'Cómo funciona'],
      h2: 'Listo <em>en un minuto</em>',
      intro: 'Prepáralo hoy, mientras tienes conexión. Mañana no hará falta.',
      steps: [
        ['Elige tu país', 'La app te propone un kit a la medida de tu país y del espacio de tu teléfono: mapa y rutas, guías, Wikipedia y asistente. Y te pregunta si quieres avisos oficiales.'],
        ['Descárgalo con wifi', 'Déjalo descargando con la app abierta. Inicio te dice lo preparado que estás y lo que falta, para completarlo mientras aún hay red.'],
        ['Úsalo sin conexión', 'En modo avión, en un apagón o en mitad del monte. Y cuando haya versiones nuevas de tus mapas, archivos o cursos, te avisa y las actualiza sin perder la copia antigua.'],
      ],
    },
    privacy: {
      over: ['04', 'Tuya y de nadie más'],
      h2: 'Nada que rastrear. <em>Nada que pueda caerse.</em>',
      ownH: 'Privada por diseño',
      ownP: 'Tu plan, tus contactos y tus preguntas no salen de tu móvil, y tu ubicación tampoco, salvo que la compartas o actives los avisos oficiales. Mapas, guías, biblioteca y asistente no dependen de ningún servidor, así que no hay nada que pueda caerse. Solo los avisos oficiales al momento, si los activas, usan un pequeño servidor nuestro que no sabe quién eres: únicamente conoce la cuadrícula de unos 10 km en la que estás.',
      zeros: [['0', 'cuentas'], ['0', 'anuncios'], ['0', 'rastreadores'], ['0', 'datos vendidos']],
      policy: 'Leer la política de privacidad',
      ossH: 'Código abierto, de verdad',
      ossP: `Offgrid es software de código abierto (GPL‑3.0), basado en <a href="${UPSTREAM}">Nomad Pocket</a> e inspirado en <a href="${NOMAD}">Project N.O.M.A.D.</a> Puedes leer cada línea, proponer cambios o compilarla tú. Se apoya en datos abiertos:`,
      credits: ['OpenStreetMap', 'Wikipedia', 'Kiwix', 'Protomaps', 'MapLibre', 'Valhalla', 'Registros sanitarios oficiales', 'AEMET · MeteoAlarm · NWS', 'USGS · EMSC · GDACS'],
      github: 'Ver el código en GitHub',
      disclaimer: 'Offgrid es un proyecto independiente: no está afiliado a Nomad Pocket, a Crosstalk Solutions (Project N.O.M.A.D.) ni a estos proyectos y organismos, ni cuenta con su respaldo.',
    },
    faqHead: { over: ['05', 'Preguntas'], h2: 'Preguntas <em>frecuentes</em>' },
    faq: [
      ['¿De verdad funciona sin internet?', 'Sí. Solo necesitas conexión para descargar el contenido (mejor con wifi) y para buscar actualizaciones. Después, mapas, rutas, búsqueda de calles, puntos de emergencia, guía, biblioteca y asistente funcionan en modo avión. Solo los avisos oficiales necesitan conexión para llegar.'],
      ['¿El GPS funciona sin datos?', 'Sí. El GPS recibe la señal de los satélites, no de internet, así que el mapa te sitúa aunque no haya cobertura. La primera posición puede tardar algo más que con datos.'],
      ['¿Me avisa de tormentas o terremotos?', 'Sí, si activas los avisos oficiales. Muestra los avisos que publican AEMET (España), el Servicio Meteorológico Nacional de Estados Unidos, MeteoAlarm (35 países europeos) y GDACS en el resto del mundo, además de los terremotos de USGS y EMSC, y te notifica los naranjas y rojos de tu zona en cuanto se publican. Los avisos necesitan conexión para llegar. Offgrid no emite avisos: en una emergencia, sigue las alertas de tus autoridades en el móvil y llama al número de emergencias.'],
      ['¿Cuánto espacio ocupa?', 'Tú eliges. El asistente de bienvenida propone un kit para tu país y tu espacio libre (mapa y navegación, guías esenciales, Wikipedia y asistente) y puedes desactivar cada pieza. Un país ocupa desde menos de 1 MB (una isla pequeña) hasta unos 11 GB (Alemania); España, unos 4,7 GB. Estados Unidos, Canadá y Rusia van por regiones. La app te dice el tamaño exacto antes de descargar.'],
      ['¿Funciona con CarPlay?', 'Sí. Al conectar el iPhone al coche, Offgrid aparece en CarPlay con el mapa de tu país: busca destinos, encuentra emergencias cercanas y te guía por voz, todo sin conexión. Android Auto todavía no.'],
      ['¿Funciona en mi país?', 'Hay mapas de 241 países y territorios, y rutas, búsqueda de calles y puntos de emergencia en 233; un mapa mundial viene incluido desde el primer segundo. Estados Unidos, Canadá y Rusia se descargan por regiones. En más de 25 países, las farmacias, hospitales y centros de salud se completan con registros oficiales. La app y su biblioteca están en español e inglés (tus propios archivos ZIM pueden estar en cualquier idioma).'],
      ['¿Cuánto cuesta?', '3,99 $ una sola vez (o lo que equivalga en tu moneda en la tienda). Sin anuncios, sin suscripciones, sin rastreo: Offgrid no vive de tus datos. Sigue siendo de código abierto (GPL‑3.0): puedes leer el código o compilarla tú.'],
      ['¿Qué dispositivos son compatibles?', 'iPhone y iPad con iOS 16.4 o posterior. Android 8.0 o posterior, muy pronto en Google Play. El asistente usa un modelo abierto que descargas desde la app (desde 533 MB; los más grandes necesitan más memoria) o, en los iPhone y iPad que lo tienen, Apple Intelligence.'],
      ['¿Y en Android?', 'Está en prueba cerrada en Google Play y se abrirá a todo el mundo cuando Google la apruebe, con mapas, rutas, emergencias, biblioteca, plan y asistente. Los primeros auxilios y la información médica solo están en iPhone y iPad.'],
      ['¿Recogéis mis datos?', 'No hay cuentas, ni analítica, ni publicidad, ni rastreo: lo que haces en la app se queda en tu dispositivo. Lo único que guardamos es para los avisos oficiales al momento, si los activas: el identificador de notificaciones del móvil y la cuadrícula de unos 10 km en la que estás (nunca tu posición), que se borran al desactivarlos. Los detalles, en la <a href="{privacy}">política de privacidad</a>.'],
      ['¿Sustituye a los servicios de emergencia?', 'No. Te ayuda cuando no hay red, pero la IA puede equivocarse y la información médica no sustituye a un profesional. Los avisos oficiales no sustituyen a las alertas de tus autoridades en el móvil. Si puedes, llama siempre al número de emergencias.'],
    ],
    cta: { h2: 'Prepárate hoy. <br>Mañana puede ser tarde.', p: '3,99 $ una sola vez, de código abierto y listo en un minuto. Funciona cuando todo lo demás falla.' },
    support: { h2: '¿Dudas, errores o ideas?', p: 'Escríbenos o abre una incidencia en GitHub.', mail: 'Escribir un correo', issues: 'Incidencias en GitHub' },
    footer: {
      tagline: 'El conocimiento que nunca se desconecta',
      credits: `Código fuente: <a href="${GITHUB}">github.com/DevMoodie/offgrid</a> · Basado en <a href="${UPSTREAM}">Nomad Pocket</a>, de Fran Linde Blázquez y colaboradores, e inspirado en <a href="${NOMAD}">Project N.O.M.A.D.</a>`,
      made: 'Hecho con cuidado en Toronto.',
      links: [['/help', 'Ayuda'], [`${GITHUB}/issues`, 'Comentarios'], ['{privacy}', 'Privacidad'], ['/terms', 'Términos'], ['/copyright', 'Copyright'], [GITHUB, 'GitHub'], ['/', 'English']],
      legal: [
        `© 2026 ${OPERATOR} · Basado en Nomad Pocket, © 2026 Fran Linde Blázquez y colaboradores · Código abierto bajo licencia GPL‑3.0 o posterior.`,
        'La IA puede equivocarse y la información médica no sustituye a un profesional. Offgrid no emite avisos: los avisos oficiales son los que publican los servicios oficiales y pueden llegar tarde o no llegar. En una emergencia, llama siempre a los servicios de emergencia si puedes.',
        'Apple, el logotipo de Apple, iPhone, iPad y CarPlay son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países. App Store es una marca de servicio de Apple Inc. Google Play es una marca de Google LLC.',
      ],
    },
    privacyHref: '/privacy#es',
  },

  en: {
    path: '/',
    title: 'Offgrid: Offline Survival Kit · the emergency app that works in a blackout',
    description:
      'GPS navigation with CarPlay, survival guides, nearby hospitals, official alerts, Wikipedia, courses and AI on your phone, even in a blackout or an internet outage. $3.99 once, no ads, no subscriptions, and open source.',
    ogLocale: 'en_US',
    ogAlt: 'Offgrid: GPS navigation and survival guides on your phone, even in a blackout.',
    skip: 'Skip to content',
    nav: [['#scenarios', 'Why'], ['#features', 'Features'], ['#how-it-works', 'How it works'], ['#privacy', 'Privacy'], ['#faq', 'FAQ']],
    ids: { scenarios: 'scenarios', features: 'features', how: 'how-it-works', privacy: 'privacy', faq: 'faq', download: 'download', support: 'support' },
    langSwitch: { href: 'es/', label: 'ES', title: 'Leer en español', hreflang: 'es' },
    langHint: { test: 'es', text: 'Esta página también está en español.', link: 'Leer en español →' },
    download: 'Get the app',
    appStoreAlt: 'Download on the App Store',
    googlePlayAlt: 'Get it on Google Play',
    soon: 'Coming soon to the stores',
    hero: {
      status: ['Offline', 'everything works'],
      h1: 'GPS navigation and survival guides on your phone, <em>even in a blackout.</em>',
      lead: '<strong>Set it up today while you’re online; tomorrow it works with no internet, no signal and no power.</strong> With CarPlay navigation, nearby hospitals, official alerts, Wikipedia, courses and an AI that lives on your phone. $3.99 once. No ads, no subscriptions, no tracking.',
      facts: ['$3.99 once', 'Open source', 'No subscriptions', 'No ads'],
      mock: {
        chip: 'Offline · GPS fix',
        label: 'Emergency · Spain',
        number: '112',
        call: 'Call',
        alert: ['Orange rain warning', 'AEMET · until 9 PM'],
        tiles: ['Nearby help', 'First aid', 'Family plan', 'Share position'],
        kit: 'Your kit',
        ready: '4 of 4 ready',
        items: [['Map · Spain', '4.7 GB'], ['Offline assistant', '533 MB']],
      },
    },
    ticker: ['Blackout', 'Internet outage', 'Cyberattack', 'Storm', 'Flood', 'No signal', 'No roaming', 'Massive IT failure'],
    story: {
      over: ['01', 'Why'],
      stamp: '28·04·2025',
      stampSmall: '12:33 · Spain and Portugal',
      h2: 'What if the internet <em>goes down tomorrow?</em>',
      paras: [
        'That Monday, Spain and Portugal lost power for hours. Without electricity, cell towers lasted as long as their batteries did, and <strong>many phones were left with no data and no signal</strong>: no maps, no search, no way to look up what to do.',
        'A blackout, a cyberattack, a storm or a massive IT failure is enough to silence your phone right when you need it most. <strong>Offgrid keeps the essentials on the phone itself</strong>, so it keeps working when everything else fails.',
      ],
    },
    scenarios: [
      ['zapOff', 'Blackout', 'Without power, cell towers don’t last long. Your maps, guides and plan stay on your phone.'],
      ['wifiOff', 'Internet outage', 'Your carrier or a big cloud service fails. Nothing you carry depends on them.'],
      ['shieldAlert', 'Cyberattack', 'If the networks or services you use are attacked, what’s yours stays on your phone, intact.'],
      ['storm', 'Storm or flood', 'While the network is up, official alerts tell you what’s coming; when the weather takes it down, you know where the hospital, the pharmacy or the water is.'],
      ['mountain', 'No signal', 'Mountains, sea, a remote road: routes and answers without a single bar of signal.'],
      ['globe', 'Travelling', 'Abroad with no roaming or local SIM, with the local map and the emergency number of the country you’re in.'],
    ],
    sim: {
      label: 'Network',
      on: 'Connected',
      off: 'Offline',
      cut: 'Cut the connection',
      restore: 'Reconnect',
      normal: 'Any other phone',
      ours: 'With Offgrid',
      rows: ['Maps and routes', 'The nearest hospital', 'What to do in an emergency', 'Wikipedia', 'AI assistant'],
      works: 'Works',
      down: 'Offline',
      foot: 'Your maps, guides and answers live on your phone, not on a server: if the network goes down, they don’t depend on it.',
    },
    featuresHead: {
      over: ['02', 'What’s in your pocket'],
      h2: 'A survival kit <em>that fits on your phone</em>',
      intro: 'Everything you’d look up online in an emergency, downloaded in advance and ready to use with no network.',
      numbers: [['200+', 'emergency cards'], ['90', 'knowledge archives'], ['14', 'courses'], ['$3.99', 'once, no subscriptions']],
    },
    features: [
      {
        screen: 'navigation', icon: 'map', hue: HUE.maps, over: 'Maps and navigation',
        h3: 'Maps that don’t switch off',
        p: 'Your whole country on your phone: every street, path and building. Get routes by car, on foot or by bike with no network, with spoken directions that keep guiding you with the screen locked and a new route if you leave it. With both countries downloaded, one route crosses the border.',
        checks: ['Search streets, house numbers, places and categories with no internet, nearby first, with your recent places', 'Tap any point of the map: what it is, its address, its phone and whether it’s open now', 'By car, the road’s speed limit and a warning when you go over it', 'Compass, coordinates and UTM, saved places', 'Maps for 241 countries and territories, routes for 233, plus a built-in world map'],
        alt: 'Offline voice navigation',
      },
      {
        screen: 'carplay', car: 'carplay-car', icon: 'car', hue: HUE.maps, over: 'CarPlay',
        h3: 'Your route on your car’s screen',
        p: 'Connect your iPhone and Offgrid shows up in CarPlay: the offline map and turn-by-turn navigation on your car’s screen, with spoken directions. Even with no signal, out on the open road.',
        checks: ['Search for a destination, pick a saved place or the nearest hospital, pharmacy or fuel station', 'Maneuvers, distance and arrival time, your speed and the road’s speed limit sign', 'Start the trip on the phone or in the car: both stay in step'],
        note: 'CarPlay: on iPhone.',
        alt: 'The same route on the iPhone',
        carAlt: 'Offgrid turn-by-turn navigation on the CarPlay screen',
      },
      {
        screen: 'emergency', icon: 'siren', hue: HUE.medicine, over: 'Emergency',
        h3: 'What you need, all around you',
        p: 'Hospitals and health centres, pharmacies, defibrillators, police, fire stations, drinking water, shelters, fuel stations, supermarkets and embassies: nearest first, with the distance and direction. One tap and it takes you there.',
        checks: ['Call the emergency number of the country you’re in: it knows it offline', 'In 25+ countries, completed with official health registers', 'Share your exact position by message (coordinates and UTM)', 'GPS needs no data: you know where you are even with no signal'],
        alt: 'Nearby hospitals and emergency services, offline',
      },
      {
        screen: 'alerts', icon: 'bellRing', hue: HUE.alerts, over: 'Official alerts',
        h3: 'Warned before it hits',
        p: 'When AEMET, MeteoAlarm or another official service issues an orange or red warning for your area, or there’s a strong earthquake nearby, you get a notification as soon as it’s published, so you can get ready while there’s still a connection.',
        checks: ['AEMET in Spain, MeteoAlarm in 35 European countries, the NWS in the US, GDACS elsewhere, and USGS and EMSC earthquakes', 'The official text, who issued it and until when, with the area on the map, the guide card, your plan and your bag', 'Optional: you choose from which level and whether you want earthquakes'],
        note: 'Offgrid doesn’t issue alerts. In an emergency, follow your authorities’ alerts and call the emergency number.',
        alt: 'Official orange rain warning in Madrid: official text, validity and what to do',
      },
      {
        screen: 'firstaid', icon: 'heartPulse', hue: HUE.survival, over: 'Emergency guide',
        h3: 'What to do, step by step',
        p: '200+ cards based on official sources: CPR, bleeding, burns, choking, fires, floods… In the app from the first minute, nothing to download.',
        checks: ['Short texts, written to be read in a hurry', 'Every card names its source and license, and says whether it’s an official text or our wording', 'Instant search inside the guide'],
        note: 'First aid and medical information: on iPhone and iPad. On Android, the rest of the guide.',
        alt: 'Emergency guide with first-aid cards',
      },
      {
        screen: 'assistant', icon: 'message', hue: HUE.ai, over: 'Offline assistant',
        h3: 'An AI that doesn’t need the internet',
        p: 'Ask “how do I make water safe to drink?” in the middle of nowhere: it answers from your library, the guide and your plan, and shows its sources. It runs on your phone, with an open model you download or, on iPhones with Apple Intelligence, Apple’s built-in model. On Android, with a model you download.',
        checks: ['Ask it about the map: the nearest pharmacy, a route, where you are. The answer comes from your maps, not from the AI', 'Urgent questions get the guide’s card word for word, even with no model', 'Dictate your questions: your voice is processed on the device', 'Your questions never leave your phone'],
        note: 'Health and first-aid answers: on iPhone and iPad.',
        alt: 'AI assistant answering offline with sources',
      },
      {
        screen: 'library', icon: 'book', hue: HUE.reference, over: 'Library',
        h3: 'All the knowledge, no network',
        p: 'Wikipedia in Spanish or English, from its 50,000 best articles to the whole encyclopedia, to fit your storage. 80 archives on survival, water and food, farming, repairs and more, PDF guides, plus thousands from the Kiwix catalog.',
        checks: ['Full-text search across all your books and their PDFs', '14 courses to learn whatever you need', 'Pass an archive to another phone with no internet', 'Read in dark or on a paper page'],
        alt: 'Offline library with Wikipedia and guides',
      },
      {
        screen: 'plan', icon: 'backpack', hue: HUE.education, over: 'Plan and bag',
        h3: 'Your family knows what to do',
        p: 'Meeting points on the map, contacts, important numbers and home notes, also as a printable PDF. And an emergency bag sized to your household, with expiry reminders.',
        checks: ['Water, food and medication worked out for adults, children and pets, from 72 hours to two weeks', 'Local reminders before anything expires', 'Your plan never leaves your phone unless you share it (or in your backups)'],
        alt: 'Family plan with meeting points and contacts',
      },
    ],
    how: {
      over: ['03', 'How it works'],
      h2: 'Ready <em>in a minute</em>',
      intro: 'Set it up today, while you’re online. Tomorrow you won’t need to be.',
      steps: [
        ['Pick your country', 'The app proposes a kit sized for your country and your phone’s storage: map and routes, guides, Wikipedia and the assistant. And it asks whether you want official alerts.'],
        ['Download it on Wi‑Fi', 'Leave it downloading with the app open. Home tells you how prepared you are and what’s missing, so you can finish while the network is up.'],
        ['Use it offline', 'In airplane mode, in a blackout or in the middle of nowhere. And when your maps, archives or courses have newer versions, it lets you know and updates them without losing the old copy.'],
      ],
    },
    privacy: {
      over: ['04', 'Yours and nobody else’s'],
      h2: 'Nothing to track. <em>Nothing to go down.</em>',
      ownH: 'Private by design',
      ownP: 'Your plan, your contacts and your questions never leave your phone, and neither does your location unless you share it or turn on official alerts. Maps, guides, library and assistant depend on no server, so there’s nothing to go down. Only instant official alerts, if you turn them on, use a small server of ours that doesn’t know who you are: all it knows is the grid square of about 10 km you’re in.',
      zeros: [['0', 'accounts'], ['0', 'ads'], ['0', 'trackers'], ['0', 'data sold']],
      policy: 'Read the privacy policy',
      ossH: 'Truly open source',
      ossP: `Offgrid is open-source software (GPL‑3.0), based on <a href="${UPSTREAM}">Nomad Pocket</a> and inspired by <a href="${NOMAD}">Project N.O.M.A.D.</a> You can read every line, suggest changes or build it yourself. It stands on open data:`,
      credits: ['OpenStreetMap', 'Wikipedia', 'Kiwix', 'Protomaps', 'MapLibre', 'Valhalla', 'Official health registers', 'AEMET · MeteoAlarm · NWS', 'USGS · EMSC · GDACS'],
      github: 'See the code on GitHub',
      disclaimer: 'Offgrid is an independent project, not affiliated with or endorsed by Nomad Pocket, Crosstalk Solutions (Project N.O.M.A.D.) or these projects and bodies.',
    },
    faqHead: { over: ['05', 'FAQ'], h2: 'Frequently asked <em>questions</em>' },
    faq: [
      ['Does it really work without internet?', 'Yes. You only need a connection to download the content (Wi‑Fi is best) and to check for updates. After that, maps, routes, street search, emergency points, the guide, the library and the assistant all work in airplane mode. Only official alerts need a connection to arrive.'],
      ['Does GPS work without data?', 'Yes. GPS receives signals from satellites, not from the internet, so the map finds you even with no signal. The first fix may take a little longer than with data.'],
      ['Does it warn me about storms or earthquakes?', 'Yes, if you turn on official alerts. It shows the warnings published by AEMET (Spain), the US National Weather Service, MeteoAlarm (35 European countries) and GDACS elsewhere, plus USGS and EMSC earthquakes, and notifies you of the orange and red ones for your area as soon as they’re published. Alerts need a connection to arrive. Offgrid doesn’t issue alerts: in an emergency, follow your authorities’ alerts on your phone and call the emergency number.'],
      ['How much space does it take?', 'You decide. The welcome wizard suggests a kit for your country and free space (map and navigation, essential guides, Wikipedia and the assistant) and you can switch off each piece. A country takes from under 1 MB (a small island) to about 11 GB (Germany); Spain is about 4.7 GB. The United States, Canada and Russia go by regions. The app shows the exact size before you download.'],
      ['Does it work with CarPlay?', 'Yes. Connect your iPhone to the car and Offgrid shows up in CarPlay with your country’s map: search for destinations, find emergency services nearby and get spoken directions, all offline. Not on Android Auto yet.'],
      ['Does it work in my country?', 'There are maps for 241 countries and territories, and routes, street search and emergency points for 233; a world map is built in from the first second. The United States, Canada and Russia download by regions. In more than 25 countries, pharmacies, hospitals and health centres are completed with official registers. The app and its library are in English and Spanish (your own ZIM files can be in any language).'],
      ['How much does it cost?', '$3.99 once (or the store’s equivalent in your currency). No ads, no subscriptions, no tracking: Offgrid doesn’t live off your data. It’s still open source (GPL‑3.0): you can read the code or build it yourself.'],
      ['Which devices are supported?', 'iPhone and iPad with iOS 16.4 or later. Android 8.0 or later, coming soon to Google Play. The assistant uses an open model you download in the app (from 533 MB; larger ones need more memory) or, on iPhones and iPads that have it, Apple Intelligence.'],
      ['What about Android?', 'It’s in a closed test on Google Play and opens to everyone once Google approves it, with maps, routes, emergency services, the library, the plan and the assistant. First aid and medical information are only on iPhone and iPad.'],
      ['Do you collect my data?', 'No accounts, no analytics, no ads, no tracking: what you do in the app stays on your device. The only thing we keep is for instant official alerts, if you turn them on: your phone’s notification identifier and the grid square of about 10 km you’re in (never your position), deleted when you turn them off. The details are in the <a href="{privacy}">privacy policy</a>.'],
      ['Does it replace the emergency services?', 'No. It helps when there’s no network, but the AI can make mistakes and medical information is no substitute for a professional. Official alerts don’t replace your authorities’ alerts on your phone. If you can, always call the emergency number.'],
    ],
    cta: { h2: 'Get ready today. <br>Tomorrow may be too late.', p: '$3.99 once, open source and ready in a minute. It works when everything else fails.' },
    support: { h2: 'Questions, bugs or ideas?', p: 'Email us or open an issue on GitHub.', mail: 'Send an email', issues: 'Issues on GitHub' },
    footer: {
      tagline: 'Knowledge that never goes offline',
      credits: `Source code: <a href="${GITHUB}">github.com/DevMoodie/offgrid</a> · Based on <a href="${UPSTREAM}">Nomad Pocket</a> by Fran Linde Blázquez and contributors, and inspired by <a href="${NOMAD}">Project N.O.M.A.D.</a>`,
      made: 'Built with care in Toronto.',
      links: [['/help', 'Help'], [`${GITHUB}/issues`, 'Feedback'], ['{privacy}', 'Privacy'], ['/terms', 'Terms'], ['/copyright', 'Copyright'], [GITHUB, 'GitHub'], ['/es/', 'Español']],
      legal: [
        `© 2026 ${OPERATOR} · Based on Nomad Pocket, © 2026 Fran Linde Blázquez and contributors · Open source under the GPL‑3.0-or-later licence.`,
        'The AI can make mistakes and medical information is no substitute for a professional. Offgrid doesn’t issue alerts: official alerts are the ones official services publish and can arrive late or not at all. In an emergency, always call the emergency services if you can.',
        'Apple, the Apple logo, iPhone, iPad and CarPlay are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc. Google Play is a trademark of Google LLC.',
      ],
    },
    privacyHref: '/privacy',
  },
};

const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The contour-line motif of the Trail look: nested terrain lines, drawn in currentColor so each panel tints them.
const CONTOURS = `<svg class="contours" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">${[
  'M190 -10c40 30 120 20 150 60s30 90 60 110',
  'M220 -10c30 30 90 30 110 70s20 70 50 90',
  'M250 -10c20 25 60 30 75 60s15 50 40 70',
  'M160 -10c50 40 140 30 170 80s40 110 70 140',
  'M130 -10c60 50 160 40 190 100s50 120 80 120',
  'M100 -10c70 60 170 50 205 120s60 130 95 130',
  'M-10 170c60-20 110 10 150 40s70 40 100 40',
  'M-10 200c50-15 95 10 130 30s60 20 90 20',
]
  .map((d) => `<path d="${d}"/>`)
  .join('')}</svg>`;
const wordmark = (cls = '') => `<span class="wordmark${cls}">offgrid<b>.</b></span>`;

function page(lang) {
  const t = COPY[lang];
  const base = lang === 'en' ? '' : '../';
  const url = ORIGIN + t.path;
  const priv = t.privacyHref;
  const screenPath = (key) => `img/screens/${lang}/${key}.webp`;
  const hasScreen = (key) => existsSync(join(SITE, screenPath(key)));

  const phone = (key, alt) =>
    `<div class="phone"><img src="${base}${screenPath(key)}" width="600" height="1304" alt="${attr(alt)}" loading="lazy" decoding="async"></div>`;

  // A feature's picture: its phone screen (CarPlay: the car's screen with the phone in front of it), or until there
  // are captures of Offgrid, an ink plate with contour lines and the feature's icon.
  const media = (f) => {
    if (f.car && hasScreen(f.car) && hasScreen(f.screen))
      return `<div class="car-media"><div class="car"><img src="${base}${screenPath(f.car)}" width="800" height="480" alt="${attr(f.carAlt)}" loading="lazy" decoding="async"></div>${phone(f.screen, f.alt)}</div>`;
    if (hasScreen(f.screen)) return phone(f.screen, f.alt);
    return `<div class="plate" style="--hue:${f.hue}" aria-hidden="true">${CONTOURS}<span class="plate-icon">${icon(f.icon)}</span><span class="plate-label">${f.over}</span></div>`;
  };

  // Store badges: links once the listings exist, until then the badges dimmed under a "coming soon" line.
  const stores = () => {
    const badge = (href, img, alt) =>
      href ? `<a class="badge" href="${href}">${img}</a>` : `<span class="badge off" title="${attr(t.soon)}">${img}</span>`;
    const ios = badge(APP_STORE, `<img src="${base}img/badge-app-store-${lang}.svg" width="162" height="54" alt="${attr(t.appStoreAlt)}">`);
    const android = badge(GOOGLE_PLAY, `<img src="${base}img/badge-google-play-${lang}.png" width="180" height="54" alt="${attr(t.googlePlayAlt)}" class="gp">`);
    return `<div class="stores">${APP_STORE && GOOGLE_PLAY ? '' : `<p class="soon">${t.soon}</p>`}<div class="badges">${ios}${android}</div></div>`;
  };

  const overline = ([n, label]) => `<p class="overline"><b>${n}</b><span>${label}</span></p>`;
  const fixLinks = (s) => s.replaceAll('{privacy}', priv);

  const alternates = ['en', 'es']
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN + COPY[l].path}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">`)
    .join('\n  ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobileApplication',
        '@id': `${ORIGIN}/#app`,
        name: 'Offgrid',
        alternateName: 'Offgrid: Offline Survival Kit',
        description: t.description,
        url,
        image: `${ORIGIN}/img/icon-512.png`,
        operatingSystem: 'iOS 16.4, iPadOS 16.4, Android 8.0',
        applicationCategory: 'UtilitiesApplication',
        inLanguage: ['en', 'es'],
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        offers: { '@type': 'Offer', price: '3.99', priceCurrency: 'USD' },
        isBasedOn: UPSTREAM,
        sameAs: [GITHUB],
      },
      { '@type': 'WebSite', '@id': `${ORIGIN}/#site`, name: 'Offgrid', url: `${ORIGIN}/`, inLanguage: lang },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(fixLinks(a)) } })),
      },
    ],
  };

  const m = t.hero.mock;
  const tileIcons = ['siren', 'heartPulse', 'backpack', 'navigation'];
  const tickerItems = t.ticker.map((s) => `<li>${s}</li>`).join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t.title}</title>
  <meta name="description" content="${attr(t.description)}">
  <link rel="canonical" href="${url}">
  ${alternates}
  <meta name="theme-color" content="#EEEFE8">
  <meta name="color-scheme" content="light">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Offgrid">
  <meta property="og:title" content="${attr(t.title)}">
  <meta property="og:description" content="${attr(t.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:locale:alternate" content="${lang === 'es' ? 'en_US' : 'es_ES'}">
  <link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${base}favicon.png" sizes="48x48">
  <link rel="apple-touch-icon" href="${base}img/apple-touch-icon.png">
  <link rel="manifest" href="${base}site.webmanifest">
  <link rel="preload" href="${base}fonts/SpaceGrotesk-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}style.css">
  <link rel="stylesheet" href="${base}landing.css">
  <script>document.documentElement.classList.add('js')</script>
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<div class="lang-hint" data-test="${t.langHint.test}"><div class="wrap"><span>${t.langHint.text} <a href="${t.langSwitch.href}" hreflang="${t.langSwitch.hreflang}">${t.langHint.link}</a></span><button type="button" aria-label="×">×</button></div></div>

<header class="site-header">
  <div class="wrap">
    <a class="logo" href="./" aria-label="Offgrid">${wordmark()}</a>
    <nav class="site-nav" aria-label="${lang === 'es' ? 'Secciones' : 'Sections'}">
      ${t.nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('\n      ')}
    </nav>
    <a class="lang-switch" href="${t.langSwitch.href}" hreflang="${t.langSwitch.hreflang}" lang="${t.langSwitch.hreflang}" title="${t.langSwitch.title}">${t.langSwitch.label}</a>
    <a class="btn btn-primary btn-sm" href="#${t.ids.download}">${t.download}</a>
  </div>
</header>

<main id="main" class="landing">
  <section class="hero">
    ${CONTOURS}
    <div class="wrap">
      <div>
        <p class="chip"><i></i>${t.hero.status[0]} · ${t.hero.status[1]}</p>
        <h1>${t.hero.h1}</h1>
        <p class="lead">${t.hero.lead}</p>
        ${stores()}
        <ul class="facts">${t.hero.facts.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
      </div>
      <div class="device" aria-hidden="true">
        <div class="screen">
          <div class="screen-top">${wordmark(' sm')}<span class="chip sm"><i></i>${m.chip}</span></div>
          <div class="sos">${CONTOURS}<span class="mono">${m.label}</span><strong>${m.number}</strong><span class="call">${icon('phone')}${m.call}</span></div>
          <div class="alert">${icon('shieldAlert')}<span><b>${m.alert[0]}</b><span class="mono">${m.alert[1]}</span></span><span>›</span></div>
          <div class="tiles">${m.tiles.map((l, i) => `<span>${icon(tileIcons[i])}${l}</span>`).join('')}</div>
          <div class="kit"><p><span class="mono">${m.kit}</span><b>${m.ready}</b></p>${m.items.map(([n, s]) => `<p>${icon('check')}<span>${n}</span><span class="mono">${s}</span></p>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  <div class="ticker" aria-hidden="true"><div class="ticker-track"><ul>${tickerItems}</ul><ul>${tickerItems}</ul></div></div>

  <section class="section" id="${t.ids.scenarios}">
    <div class="wrap">
      ${overline(t.story.over)}
      <div class="story">
        <p class="stamp">${t.story.stamp}<small>${t.story.stampSmall}</small></p>
        <div>
          <h2 class="h2">${t.story.h2}</h2>
          ${t.story.paras.map((p) => `<p>${p}</p>`).join('\n          ')}
        </div>
      </div>
      <div class="grid-3">
        ${t.scenarios.map(([ic, h, p]) => `<article class="tile reveal"><span class="icon-badge">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></article>`).join('\n        ')}
      </div>

      <div class="sim reveal" data-cut="${attr(t.sim.cut)}" data-restore="${attr(t.sim.restore)}">
        <div class="sim-head">
          <p class="net">${t.sim.label}: <b class="on">${t.sim.on}</b><b class="off">${t.sim.off}</b></p>
          <button class="btn btn-secondary btn-sm" type="button" aria-pressed="false">${icon('power')}<span>${t.sim.cut}</span></button>
        </div>
        <div class="sim-cols" aria-live="polite">
          <div class="sim-col normal">
            <h3>${icon('smartphone')}${t.sim.normal}</h3>
            <ul>${t.sim.rows.map((r) => `<li>${r}<span class="st"><span class="on">${icon('check')}${t.sim.works}</span><span class="off">${icon('x')}${t.sim.down}</span></span></li>`).join('')}</ul>
          </div>
          <div class="sim-col ours">
            <h3>${t.sim.ours}</h3>
            <ul>${t.sim.rows.map((r) => `<li>${r}<span class="st">${icon('check')}${t.sim.works}</span></li>`).join('')}</ul>
          </div>
        </div>
        <p class="sim-foot">${t.sim.foot}</p>
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.features}">
    <div class="wrap">
      ${overline(t.featuresHead.over)}
      <h2 class="h2">${t.featuresHead.h2}</h2>
      <p class="intro">${t.featuresHead.intro}</p>
      <div class="numbers">${t.featuresHead.numbers.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
      ${t.features
        .map(
          (f) => `
      <article class="feature">
        <div class="feature-copy reveal">
          <p class="kicker" style="--hue:${f.hue}"><span class="icon-badge">${icon(f.icon)}</span>${f.over}</p>
          <h3>${f.h3}</h3>
          <p>${f.p}</p>
          <ul class="checks">${f.checks.map((c) => `<li>${icon('check')}<span>${c}</span></li>`).join('')}</ul>${f.note ? `\n          <p class="note">${f.note}</p>` : ''}
        </div>
        <div class="feature-media reveal">
          ${media(f)}
        </div>
      </article>`,
        )
        .join('')}
    </div>
  </section>

  <section class="section" id="${t.ids.how}">
    <div class="wrap">
      ${overline(t.how.over)}
      <h2 class="h2">${t.how.h2}</h2>
      <p class="intro">${t.how.intro}</p>
      <ol class="steps" role="list">
        ${t.how.steps.map(([h, p], i) => `<li class="step reveal"><span class="n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section" id="${t.ids.privacy}">
    <div class="wrap">
      ${overline(t.privacy.over)}
      <h2 class="h2">${t.privacy.h2}</h2>
      <div class="split">
        <div class="panel ink reveal">
          ${CONTOURS}
          <span class="icon-badge">${icon('shieldCheck')}</span>
          <h3>${t.privacy.ownH}</h3>
          <p>${t.privacy.ownP}</p>
          <div class="zeros">${t.privacy.zeros.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
          <a class="btn btn-light" href="${priv}">${t.privacy.policy}</a>
        </div>
        <div class="panel reveal">
          <span class="icon-badge">${icon('github')}</span>
          <h3>${t.privacy.ossH}</h3>
          <p>${t.privacy.ossP}</p>
          <ul class="credits">${t.privacy.credits.map((c) => `<li>${c}</li>`).join('')}</ul>
          <a class="btn btn-secondary" href="${GITHUB}">${icon('github')}${t.privacy.github}</a>
          <p class="small">${t.privacy.disclaimer}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.faq}">
    <div class="wrap">
      ${overline(t.faqHead.over)}
      <h2 class="h2">${t.faqHead.h2}</h2>
      <div class="faq">
        ${t.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${fixLinks(a)}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.download}">
    <div class="wrap">
      <div class="cta reveal">
        ${CONTOURS}
        <div>
          <h2 class="h2">${t.cta.h2}</h2>
          <p>${t.cta.p}</p>
        </div>
        ${stores()}
      </div>
    </div>
  </section>

  <section class="section" id="${t.ids.support}">
    <div class="wrap">
      <div class="support panel">
        <div>
          <h2>${t.support.h2}</h2>
          <p>${t.support.p}</p>
        </div>
        <div class="actions">
          <a class="btn btn-secondary btn-sm" href="mailto:${EMAIL}">${icon('mail')}${t.support.mail}</a>
          <a class="btn btn-secondary btn-sm" href="${GITHUB}/issues">${icon('github')}${t.support.issues}</a>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="logo" href="./" aria-label="Offgrid">${wordmark()}</a>
        <p class="tagline">${t.footer.tagline}</p>
        <p class="made">${t.footer.made} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
      <nav aria-label="Footer">
        ${t.footer.links.map(([h, l]) => `<a href="${fixLinks(h)}">${l}</a>`).join('\n        ')}
      </nav>
    </div>
    <p class="credits-line">${t.footer.credits}</p>
    <div class="legal">${t.footer.legal.map((l) => `<p>${l}</p>`).join('')}</div>
  </div>
</footer>

<script>
(function () {
  // Outage simulator: the "normal phone" column goes dark, ours keeps working.
  var sim = document.querySelector('.sim');
  if (sim) {
    var btn = sim.querySelector('button'), label = btn.querySelector('span'), touched = false;
    var set = function (off) {
      if (off) sim.setAttribute('data-offline', ''); else sim.removeAttribute('data-offline');
      btn.setAttribute('aria-pressed', String(off));
      label.textContent = off ? sim.dataset.restore : sim.dataset.cut;
    };
    btn.addEventListener('click', function () { touched = true; set(!sim.hasAttribute('data-offline')); });
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) return;
        seen.disconnect();
        setTimeout(function () { if (!touched) set(true); }, 1200);
      }, { threshold: 0.6 });
      seen.observe(sim);
    }
  }
  // Fade sections in as they scroll into view.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });
  // Suggest the other language once, when the browser's differs from the page's.
  var hint = document.querySelector('.lang-hint');
  try {
    var want = hint.dataset.test, nav = (navigator.language || '').toLowerCase().slice(0, 2);
    var differs = want.charAt(0) === '!' ? nav && nav !== want.slice(1) : nav === want;
    if (differs && !localStorage.getItem('og-lang-hint')) hint.classList.add('show');
    hint.querySelector('button').addEventListener('click', function () {
      hint.classList.remove('show');
      try { localStorage.setItem('og-lang-hint', '1'); } catch (e) {}
    });
  } catch (e) {}
})();
</script>
</body>
</html>
`;
}

// Help and legal pages, in English like deenod.com's: one shell, the same pills on top, privacy.html's footer.
const DOC_NAV = [['/help', 'Help'], ['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/copyright', 'Copyright']];
const REPORT = `<a href="mailto:${EMAIL}?subject=Copyright%20report%3A%20Offgrid">${EMAIL}</a> with the subject “Copyright report: Offgrid”`;

const DOCS = {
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
    the app does on Android. See the <a href="/#faq">FAQ</a>.</p>

  <h2>Official alerts and your data</h2>
  <p>Official alerts are optional. What the alerts server keeps while they’re on, and how turning them off deletes it, is in
    the <a href="/privacy">privacy policy</a>.</p>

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

function doc(slug, d) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${d.title} · Offgrid</title>
  <meta name="description" content="${attr(d.description)}">
  <link rel="canonical" href="${ORIGIN}/${slug}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.png" sizes="48x48">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
<main>
  <header class="brand">
    <div><a href="/" class="wordmark">offgrid<b>.</b></a><div class="tag">${d.title}</div></div>
    <nav class="lang" aria-label="Help and legal">${DOC_NAV.map(([h, l]) => `<a href="${h}"${h === `/${slug}` ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  </header>
  <h1>${d.h1}</h1>
  ${d.updated ? `<p class="muted">${d.updated}</p>\n  ` : ''}<p class="lead">${d.intro}</p>
${d.body}

  <footer>© 2026 ${OPERATOR} · <a href="/">Offgrid</a> · Based on <a href="${UPSTREAM}">Nomad Pocket</a>, © 2026 Fran Linde Blázquez and contributors · GPL‑3.0-or-later</footer>
</main>
</body>
</html>
`;
}

function sitemap() {
  const alt = ['en', 'es'].map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN + COPY[l].path}"/>`).join('\n');
  const entry = (loc, withAlt) => `  <url>\n    <loc>${loc}</loc>\n${withAlt ? alt + '\n' : ''}  </url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entry(`${ORIGIN}/`, true)}
${entry(`${ORIGIN}/es/`, true)}
${['privacy', 'help', 'terms', 'copyright'].map((p) => entry(`${ORIGIN}/${p}`, false)).join('\n')}
</urlset>
`;
}

const outputs = {
  'index.html': page('en'),
  'es/index.html': page('es'),
  'help.html': doc('help', DOCS.help),
  'terms.html': doc('terms', DOCS.terms),
  'copyright.html': doc('copyright', DOCS.copyright),
  'sitemap.xml': sitemap(),
};
const check = process.argv.includes('--check');
let stale = 0;
for (const [rel, content] of Object.entries(outputs)) {
  const file = join(SITE, rel);
  if (check) {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== content) {
      console.error(`stale: site/${rel}`);
      stale++;
    }
    continue;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log(`wrote site/${rel}`);
}
if (stale) {
  console.error('Run: node scripts/site/build.mjs');
  process.exit(1);
}
