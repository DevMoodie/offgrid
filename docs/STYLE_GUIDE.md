# Offgrid — Style Guide

Offgrid is field gear, not a toy. The look is called **Trail** (owner's choice, 2026-12): a topographic field
kit — light paper ground, ink green, one blaze-orange accent, soft rounded tiles, uppercase mono labels and the
odd contour line. Design source: the "Trail screens" page of the design canvas
(https://claude.ai/artifact/Gm9xoMoc9HDYhV8BGa3Equ). It replaced Nomad Pocket's dark "Precisión" look (black,
signal yellow, corner marks and cut corners), which this fork no longer uses.

**The app is light only.** `app.json` fixes `userInterfaceStyle: "light"`, there is no appearance setting,
and the theme has one palette (`useTheme()` returns it; `scheme` is always `'light'`, so the map uses the light
basemap flavor on the `mapBg` ground). CarPlay and Android Auto draw that map by day and, when the car turns to
night, the dark flavor on `ink` with a brighter orange route (`docs/ARCHITECTURE.md`, CarPlay). The reader shows
archives with its dark CSS (invert, media re-inverted) unless the person turns on **paper** (below).

All tokens live in `src/theme/tokens.ts`. Never hard-code a color, size or radius in
a screen — use the theme.

---

## 1. Principles

1. **Content first.** Chrome recedes; articles, maps and answers take the screen.
2. **One accent.** *Blaze orange* is reserved for the single most important action on a screen (on Home: the
   Call pill), the active tab and progress. Dark blocks are *ink green* (the emergency card, the user's message,
   a selected chip). Everything else is ink on paper and tiles.
3. **Quiet decoration.** Contour lines only behind the one hero block of a screen (Home's emergency card).
4. **Honest about size.** Every downloadable thing shows its size and what it costs
   in free storage *before* the user commits.
5. **Offline is the normal state.** No spinners waiting on a network that isn't there;
   explain clearly when something needs a connection.
6. **Touch-friendly.** Minimum hit target 44×44 pt; primary actions in thumb reach.

## 2. Color

| Token | Value | Use |
|---|---|---|
| `bg` | `#EEEFE8` | Paper: every screen's ground |
| `surface` | `#E1E4D9` | Tiles: cards, grouped lists, quick actions, secondary buttons |
| `surfaceAlt` | `#F6F7F2` | Inputs and raised fills (search, the composer) |
| `surfacePressed` | `#D5D9CC` | Pressed rows, progress tracks, Android tab ripple |
| `border` | `#CDD1C4` | Hairlines and dividers |
| `outline` | `#B9BEB0` | Outlines of controls: inputs, chips, the composer, icon badges |
| `text` | `#1D2B22` | Primary text (ink green) |
| `textSecondary` | `#3F4D43` | Secondary text: subtitles, metadata, mono labels, placeholders |
| `textTertiary` | `#56635A` | Small notes, chevrons, disabled |
| `faint` | `#A9AF9F` | Decorative marks only; never text to read |
| `ink` / `onInk` | `#1D2B22` / `#EEEFE8` | Dark blocks: Home's emergency card, the user's message, the composer's stop button and selected toggle |
| `accent` / `onAccent` | `#C2410C` / `#FFFFFF` | Blaze: primary buttons (pills), the Call pill, send, active tab, progress, links. White on it; blaze text on paper passes 4.5:1 |
| `accentSoft` | `#F4D9C2` | Blaze-tinted backgrounds (citations, a warning banner) |
| `success` / `successSoft` | `#5E7A5A` / `#DCE4D5` | Sage: ready, installed, done, the "offline" dot |
| `warning` / `warningSoft` | `#A15C07` / `#F3E3C4` | Low storage, metered network |
| `danger` / `dangerSoft` | `#B42318` / `#F4D5CF` | Delete, errors |
| `levelYellow`, `levelOrange`, `levelRed` (+ `…Soft`) / `onLevel` | `#F5C518`, `#F08A1C`, `#EF5350` / `#1D2B22` | Official warning levels (alerts): the meteorological colours, filled with ink text; the level is always also said in words |
| `location` | `#2563EB` | The user's position on the map (puck; the compass beam PNGs come from `scripts/maps/make-beam.py`) |
| `mapBg` | `#E4E7DC` | The map's land and background (passed to `buildMapStyle` as `ground`) |
| `signFace`, `signRing`, `signText` | `#FFFFFF`, `#D93D42`, `#18171B` | The speed limit sign while navigating |
| `overlay` / `shadow` | ink at 45 % / 18 % | Scrims; floating elements |

**Category hues** (icon strokes and subtle tints only — never large fills), tuned to read on paper:
medicine `#B42318`, survival `#A15C07`, education `#3B5BDB`, diy `#0F766E`, agriculture `#4D7C0F`,
computing `#6D3FD6`, reference `#1D6FB8`, maps `#2F7D5B`, ai `#1D2B22`, courses `#3B5BDB`, neutral `#56635A`.
`tint(hex)` is the hue at 16 %.

**Grey is for secondary text only.** Titles and every label of an action are `text` or the accent, never grey: a
grey action reads as disabled.

## 3. Typography

Two bundled OFL families (they work offline; static files per weight in `assets/fonts`, wired in
`app.json` › expo-font):

- **Space Grotesk** (`fontFamily`, `displayFamily`): everything — titles, figures, running text, buttons, tabs.
  Titles are bold with tight negative tracking.
- **IBM Plex Mono** (`monoFamily`): uppercase overline labels, badges, the composer toggle, code in answers.

| Variant | Family | Size / line | Weight | Tracking |
|---|---|---|---|---|
| `display` | Space Grotesk | 30 / 34 | 700 | -0.9 |
| `title1` | Space Grotesk | 26 / 30 | 700 | -0.7 |
| `title2` | Space Grotesk | 21 / 26 | 700 | -0.4 |
| `title3` | Space Grotesk | 18 / 23 | 700 | -0.2 |
| `headline` | Space Grotesk | 16 / 22 | 700 | -0.1 |
| `body` | Space Grotesk | 16 / 24 | 400 | 0 |
| `callout` | Space Grotesk | 15 / 21 | 500 | 0 |
| `footnote` | Space Grotesk | 13 / 18 | 500 | 0 |
| `caption` | Space Grotesk | 12 / 16 | 500 | 0.1 |
| `overline` | Plex Mono | 11 / 14 | 500 | 0.7, UPPERCASE |

Loaded weights: Space Grotesk 400/500/700, Plex Mono 400/500 (600 falls back to the nearest one). Buttons use
Space Grotesk 700, sentence case. Numbers that change use `fontVariant: ['tabular-nums']`. Home's wordmark is
"offgrid" in lowercase with a blaze period.

## 4. Space, shape, depth

- **4-pt grid.** Spacing tokens: `xxs 2, xs 4, sm 8, md 12, lg 16, xl 20, xxl 24, xxxl 32, huge 48`.
- **Screen gutter:** 20 (`space.gutter`). **Card padding:** 16. **Gap between cards:** 8–12.
- **Rounded.** `radius.sm 10` (small badges), `md 14` (inputs, chips, icon buttons), `lg 18` (tiles: `Card`,
  `ListGroup`), `xl 22` (hero blocks: Home's emergency card), `pill` (primary buttons, the Call pill, toggles).
- **Tiles** (`Card`, `ListGroup`): `surface` fill, no outline; rows inside a group are split by `border` hairlines.
- **Depth:** flat. Only floating elements (map buttons, toasts, popovers) get a soft shadow in the
  `shadow` token. No glows, no gradients.

## 5. Iconography

- UI icons: **Lucide** (`lucide-react-native`), stroke width 2 (1.75–1.9 at ≥ 22 px),
  sizes 16 / 20 / 24. The assistant is a message icon (`MessageSquareText`), never sparkles.
- **Tab bar** (`components/TabBar.tsx`, headless `expo-router/ui` tabs): split and floating on a paper strip under
  the screens. A light `surfaceAlt` capsule holds Home, Maps and Library, each a Lucide icon over its label in mono
  capitals (`textTertiary`, the active one in blaze); beside it a round ink button opens the assistant (blaze when
  active). The last trigger in the layout is the round one. Selection haptic; re-tapping the active tab pops its stack.
  It sits in the layout, not over the content, so screens end above it and get a bottom safe-area inset of 0 inside the
  tabs. On a wide window the same capsule and round button stand at the side (`RailFrame`, 104 pt, icons over labels),
  with Downloads and Settings at its foot instead of in Home's header. Hidden on Android while the keyboard is up. The buttons keep the native bar's SF Symbol names as testIDs for E2E.
- **App icon and splash**: an ink tent with a blaze door on a short ground line, on paper (`components/TentMark.tsx`
  draws the same shapes in the app, e.g. the welcome step). `scripts/brand/make-icons.py` (Pillow only) writes the
  iOS 26 Icon Composer layers (`assets/expo.icon/Assets/{tent,door}.svg`; the paper fill is in `icon.json`),
  `icon.png`, the Android adaptive layers (artwork shrunk into the safe circle) and monochrome (door cut out), the
  notification icon and the splash glyph. Rerun it after changing the tent or the colours, then prebuild.
- Category icons sit in an **IconBadge**: a 40×40 rounded square, `bg` fill, 1 px `outline`, the icon stroked
  in the category hue.

## 6. Components (src/components/ui)

All exported from `@/components/ui` (`src/components/ui/index.ts`).

| Component | Notes |
|---|---|
| `Text` | Only way to render text. `variant`, `color` (token), `tabular` (tabular numbers), `numberOfLines`. |
| `Screen` | Scroll container: gutter, 720 pt column. `title` (+ `headerRight`) draws the in-content large title used by tab roots (it clears the status bar itself). `static` for non-scrolling screens. |
| `Button` | `primary` (blaze pill; `accent` is the same), `secondary` (tile pill), `ghost`, `danger`. Sizes `sm`/`md`/`lg`, optional icon, `fullWidth`. Label in Space Grotesk 700, sentence case. Haptic on press. |
| `IconButton` | Rounded icon control (default 40×40, `radius.md`; variants `filled` (tile), `plain`, `ink`). Needs `accessibilityLabel`. |
| `Card` | Tile: `surface` fill, `radius.lg`, no outline (`background` overrides the fill); optional `onPress` with scale-down press feedback (0.98). |
| `ListRow` / `ListGroup` | Row with leading IconBadge/icon, title, subtitle, `trailing` accessory (chevron, size, switch). `trailingAction` puts a separate button beside the row (a button inside the row's pressable would be unreachable by VoiceOver). A row that toggles (kit checklist) passes `accessibilityRole="checkbox"` + `accessibilityState={{ checked }}`. A row whose action its title doesn't say (a trash row in Settings that deletes) passes `accessibilityHint`. `ListGroup` groups rows in one card; a long list (`FlatList`, e.g. `settings/packages.tsx`) can't be wrapped in one, so its rows draw the inset card piecewise. |
| `SectionHeader` | Mono `overline` label, a hairline running to the edge, optional action link (blaze). |
| `Chip` | Filter/segment chip with optional icon, rounded with an outline; selected = accent fill. |
| `Segmented`, `Switch` | Segmented control (language, text size…; it doesn't fire for the already selected option; selected = accent) and themed switch (accent track). |
| `ProgressBar` | 6-px bar (surfacePressed track, blaze fill), animated. `segments={n}` draws n slanted segments instead (Home's readiness: one per piece of the kit). |
| `ProgressRing` | Course and download progress in compact spots (butt line caps). |
| `IconBadge` | Category icon in a rounded outline (`hue`, `size`). |
| `SearchField` | surface fill, 1 px outline, rounded, leading magnifier, clear button. |
| `EmptyState` | Large soft icon badge, title, body, primary action. |
| `Badge` | Small rounded tag in mono capitals: "Installed", "Update". |
| `Divider`, `Row` | Hairline separator; horizontal flex row with `gap`/`align`. |
| `PressableScale`, `triggerHaptic` | Base pressable with press scale + haptic; haptic helper. `restOpacity` dims a row at rest (a disabled-looking action that still explains itself when tapped). |

Outside the kit: `components/Toast.tsx` (`showToast`, e.g. "download finished": an ink snackbar with a blaze check
that springs up from the bottom and sits just above the tab bar, 3.2 s; announced to VoiceOver on iOS, a live region
on Android), `components/TabBar.tsx` (above), `components/TentMark.tsx` (the brand mark) and
`components/navigation.ts` (`useStackOptions`, `largeTitle`). Feature-specific pieces live
in their feature (`features/catalog/DownloadButton`, `features/courses/CourseCard`,
`features/library/components/*`, `features/assistant/ui/*`, `features/maps/MapFab`).

## 7. Motion & haptics

- Durations: 120 ms (press), 220 ms (state change), 320 ms (screen-level).
- Easing: `Easing.out(Easing.cubic)`; springs `damping 18, stiffness 220` for sheets.
- Press feedback: scale to 0.98 + opacity 0.9. Never animate layout of long lists.
- Haptics: `selection` for toggles/chips, `impactLight` for primary actions,
  `notificationSuccess` when a download finishes.
- Respect *Reduce Motion*.

## 8. Layout patterns

- **Home** (the survival-kit layout, `docs/UX_SURVIVAL_PLAN.md`): the "offgrid." wordmark with the network
  line (a dot, sage when offline, and a mono label) and the downloads / settings icon buttons; under
  "En una emergencia" the emergency card (`home-call`): ink green, faint contour lines, a mono label, the number
  at 72 pt and a blaze Call pill; then a row of three tiles (emergency services nearby, first aid or survival
  guides, family plan); a downloads card while something downloads; the "Tu preparación" card (the figure
  "5/6", segments, a status row per piece), the continue list and a storage line.
- **Map:** the search bar is the map's main action: ink label and a blaze magnifier, never a faint
  placeholder. The "© OpenStreetMap contributors" credit shows when the map first appears and fades
  after about five seconds or the first gesture; store screenshots of the map must show it.
- **Library:** search first, as the tab's main action: a big rounded input block with a blaze
  magnifier, an ink question ("¿Qué necesitas saber?") and a mono line saying what it searches ("dentro de
  tus 7 libros · sin conexión"), so it never reads as a filter of the list below. Then suggested
  searches (chips), "Seguir leyendo", the collections (one list, one row each: icon, name, what of it is
  on the device, slanted segments and a mono "4/18") and "Fuera del catálogo". Everything is grouped by
  topic only: never a separate "on the device" list.
- **Collection:** hero (icon, name, "4 de 18 en tu dispositivo", segments) → every level in turn ("NIVEL 1 ·
  ESENCIAL", "Recomendado", "2 de 5", size, description, "Descargar nivel · 1,8 GB" or "Nivel completo") with
  the resources it adds (installed ones with "Abrir") → "Otros idiomas" → "También en tu dispositivo"
  (archives no level lists). Nothing to select: levels are never a filter of the list (owner, 2026-11-02),
  and a level's button downloads only that level.
- **Detail:** title, publisher, language, size, date, description, single primary CTA
  that becomes a progress bar while downloading.
- **Reader:** full-bleed content, minimal toolbar (back, forward, search,
  bookmark, text and page, more — the table of contents lives in More). Auto-hiding on scroll is planned, not built yet.
  The "Texto y fondo" popover holds the text size and the **page**: *Oscuro* (default) or *Papel*, near-black text
  on cream `#F2E6CE` (`paper` token; `readerPaper` setting). Why paper looks like this (owner asked for the research,
  2026-11-02): dark text on a light background reads better than light on dark, for all ages and above all with small
  text (Piepenbrock, Mayr & Buchner, *Ergonomics* 2013 and 2014: the "positive polarity advantage"); warm
  backgrounds (peach, orange, yellow) improved reading over cool ones for readers with and without dyslexia
  (Rello & Bigham, ASSETS 2017, 341 Spanish speakers); the British Dyslexia Association advises against pure white
  (glare) in favour of cream or off-white. There is no peer-reviewed evidence for sepia as such: the cream is a
  warm, not-white page, not a "sepia filter". The toolbar stays dark.
- **Sheets** (`formSheet`) for pickers and confirmations instead of alerts.
- **Wide screens.** `useWindowLayout()` (`lib/window.tsx`; the rules are in `window-core.ts`, tested) decides by the
  window's size and a folding phone's fold, never by the device's name:

  | Window | `rail` | `columns` | `split` | Example |
  |---|---|---|---|---|
  | ≥ 900 × 600 | yes | yes | yes | iPad and tablet on their side, iPhone Duo open |
  | ≥ 600 × 600 with a fold from top to bottom | | yes | yes | Galaxy Z Fold open |
  | ≥ 740 × 600 | | | yes | iPad upright, Galaxy Z Fold turned |
  | the rest, also a phone on its side | | | | one column |

  `columns`: Home's tiles beside its readiness, the nearby list beside the map, the guide's list beside the card,
  conversations beside the chat (and, from 1100 pt, a guide source beside it). On a folding phone the first column ends
  at the fold: nothing lies across it. `split`: only the guide's list beside the card, and Home in wider rows.
  `tableTop`: half open on a table with the fold across; a guide card shows one step at a time (`GuideSteps`, large type
  above, buttons below) and a trip puts the map above and its directions below.
- **iPhone Duo's side strip.** Its camera and clock sit down the right side, as a right safe-area inset. Every `Stack`
  passes `screenLayout` (`components/screen-layout.tsx`), so screens don't handle it. Only the map opts out, to run
  under the strip: what floats over it goes inside the view that ends at `insets.right`.
- **Other screens on a wide window:** content is a centred column of `layout.maxContentWidth` (720 pt).
  `Screen` does it; screens with their own `ScrollView`/`FlatList` spread `layout.column`
  into the content container style. Full-bleed content (map, reader) stays full width.

## 9. Voice & copy

- Spanish and English are both first-class. Strings live in `src/i18n/locales/<lang>/<namespace>.json`
  (one namespace per feature, registered in `src/i18n/resources.ts`); no literal strings in
  components. `npm run check:i18n` catches missing keys.
- Short, direct, friendly: "Descargar · 1,2 GB", not "Pulse aquí para iniciar la descarga".
- Sizes in decimal units (MB/GB) with locale formatting.
- Distances, speeds and water follow the Units setting, not the app language: "Automático" (the default) takes
  the country picked in the app, else the device region (`resolveMeasurementSystem` in `lib/units.ts`);
  `formatDistance` / `formatWater` (`lib/format.ts`) show m/km and litres, ft/mi and gallons in the US, yd/mi with
  litres in the UK. In a component pass `useMeasurementSystem()` as their last argument, so a memoised screen
  formats again when the setting changes. Never write a unit into a string ("{{meters}} m"): pass the formatted value.
- The single English locale is US English (color, center, flashlight, cellular data): the US is the
  biggest English-speaking store, and British readers understand it.
- Health content always carries the "información, no consejo médico" disclaimer.

## 10. Accessibility

- Text contrast ≥ 4.5:1 for body, ≥ 3:1 for large text and icons.
- Support Dynamic Type / font scaling up to 1.3× without clipping (`allowFontScaling`
  stays on; layouts wrap).
- Every icon-only control has `accessibilityLabel`.
- Never nest a pressable inside another one (iOS merges them for VoiceOver); use
  `ListRow`'s `trailingAction`. Controls E2E flows need get a `testID` (`docs/E2E.md`).
- Don't use color alone to signal state — pair with an icon or text.
