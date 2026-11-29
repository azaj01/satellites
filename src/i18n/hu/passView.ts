/**
 * Hungarian copy for the passes: the list grouped by verdict and the view of one pass (see docs/i18n/hu.md §1.3, §3.6,
 * §3.7, §4.1, §5, §6.3, §7; src/i18n/en/passView.ts says where each message shows).
 *
 * Why it is built this way:
 *  - Every verdict counts passes (§3.6), so the unit is *áthaladás* whatever the group, and a noun after a numeral is
 *    always singular (§5.3): *1 áthaladás, 31 áthaladás, 12 műhold*. No plural table is needed; satellites are counted
 *    in the full word (Hungarian has no "sat").
 *  - No suffix on an inserted value (§5): names, days, clocks and numbers stand as labels between commas, after a
 *    colon, or before our own noun (*a Sentinel-1A archívumában*: the possessed noun carries the case, and the
 *    satellite's article comes from `az()`). The place is never inserted: the notes say *ez a pont*, *a pontod*, *itt*.
 *    "All 31" needs an article before the number (*Mind a 31, Mind az 5*): `az()` reads a number's first sound too.
 *  - Buttons are action nouns (§1.3): *…mutatása*, *Kép letöltése* (the guide's own), *Felvétel nagyítása*. The row
 *    thumbnail and the photos section also hold radar images and mosaics, so they say *felvétel*, never *fotó* (§4.1).
 *  - Readout labels are short nouns in sentence case, uppercased by CSS. The guide's words where it has them:
 *    *Magasság, Eleváció, Nézési szög, Képpont, Felhő a ponton, Rálátás, Pásztázási sáv, Felülnézet,
 *    Visszajátszás*. Where it is silent: a geostationary image's band is *Csatorna* (*sáv* is the swath), the sun's
 *    height *Napállás* in the strip and *Napmagasság* in the grid (a bare *Nap* also reads "day"), ascending and
 *    descending are *észak felé* / *dél felé* (*felszálló / leszálló* read as taking off and landing).
 *  - Off-nadir is *nézési szög* in the rows too, the strip's and the card's label, so one angle has one name.
 *  - "Clouded" is *Beborult*, the glossary's word, on the tag and in the spoken row; cloud at the place alone is the
 *    card chip's *Felhő a pont fölött*.
 *  - Footnotes that explain the plan view end on one fixed sentence (PLAN). "Private" is said with the glossary's
 *    words (*nem teszi közzé*, *nem nyilvános*), never *titkos* or *kém-*.
 *  - Numbers come from fmt('hu') (*5,3°*, *25%*); a number is tied to its noun or unit with a no-break space.
 */
import type en from '../en/passView'
import { az } from '../../../api/_lib/i18n/card/huNames'
import { fmt } from '../../../api/_lib/i18n/format'
import { num, type NumPart } from '../../../api/_lib/i18n/parts'
import type { Verdict } from '@/ui/results/lib/meta'

const f = fmt('hu')

/** The unit of every verdict's count: singular after any number (*1 áthaladás*, *31 áthaladás*) */
const PASS = 'áthaladás'
const passCount = (n: number) => `${f.int(n)}\u00a0${PASS}`
/** *Mind a 31*, *Mind az 5*, *Mind az 1715*: the article by how the number is read (az()'s digit rule) */
const all = (n: number) => `Mind ${az(String(n))} ${f.int(n)}`
/** How often a geostationary satellite takes a picture: *percenként*, *10 percenként* */
const everyMin = (n: number) => f.plural(n, { one: 'percenként', other: `${f.int(n)}\u00a0percenként` })
/** The footnotes' closing sentence: the drawing above them is the pass's plan view */
const PLAN = 'A rajz az áthaladást mutatja felülnézetben.'

const passView: typeof en = {
  // ── the list ─────────────────────────────────────────────────────────────────────────────
  // *itt* opens as the topic, so the place needs no name and no case.
  empty:
    'Ebben az időszakban itt egyetlen általunk követett műhold sem haladt át. Ez ritka; a fenti megjegyzések jelzik, ha valamelyik adatforrás nem volt elérhető.',
  // After *Figyelte · * on one line that does not wrap: adjectives of the unsaid *felvétel*, near the English's length.
  imagedOrder: 'legközelebbi, majd legújabb',
  count: (n: number, _verdict: Verdict) => passCount(n),
  countStack: (n: number, _verdict: Verdict): NumPart => num(f.int(n), PASS),
  sats: (n: number) => `${f.int(n)}\u00a0műhold`,
  // A group is only cut when it is long, so these always count several.
  showAllSats: (n: number) => `${all(n)}\u00a0műhold mutatása`,
  showAllRows: (n: number) => `${all(n)}\u00a0sor mutatása`,
  showMore: (n: number) => `További ${f.int(n)} mutatása`,
  left: (n: number) => `${f.int(n)} van hátra`,
  showFewer: 'Kevesebb mutatása',
  tag: {
    mosaic: 'Mozaik',
    radar: 'Radar',
    cloudedPct: (pct: number) => `Beborult · ${f.pct(pct)}`,
    cloudedAtSpot: 'Felhő a pont fölött',
  },
  // *Sentinel-2C, figyelte, november 6., péntek, 16:14 EST, 41 órával ezelőtt, felhőzet 25 százalék* (§3.6): the day
  // ends in its own comma-separated weekday, so the clock follows after a comma. A screen reader hears *százalék*.
  rowLabel: (o: { sat: string; verb: string; day: string; time: string; zone: string; ago: string; cloudPct?: number; clouded: boolean }) =>
    [
      o.sat,
      o.verb,
      `${o.day}, ${o.time} ${o.zone}`,
      o.ago,
      o.cloudPct !== undefined ? `felhőzet ${f.int(o.cloudPct)} százalék` : undefined,
      o.clouded ? 'beborult' : undefined,
    ]
      .filter(Boolean)
      .join(', '),
  // The label before the value, like *felhő 25%* beside it; never *nadír* (§4.1).
  offNadir: (deg: number) => `nézési szög ${f.dec(deg, 1)}°`,
  offNadirShort: (deg: number) => `${f.dec(deg, 1)}°`,
  distanceKm: (km: number) => `${f.int(km)}\u00a0km`,
  cloudPct: (pct: number) => `felhő ${f.pct(pct)}`,
  expandLabel: (sat: string, day: string, time: string) => `Felvétel nagyítása: ${sat}, ${day}, ${time}`,
  expandTitle: 'Felvétel nagyítása',
  satLabel: (o: { sat: string; operator?: string; passes: number; verdict: Verdict; day: string; time: string }) =>
    `${o.sat}${o.operator ? `, ${o.operator}` : ''}, ${passCount(o.passes)}, a legutóbbi: ${o.day}, ${o.time}`,
  // Labels with a colon: a bare *Legközelebb nézési szög 5,3°* does not parse, and *legközelebb* alone also means
  // "next time". The line reads without them when they are dropped.
  latest: 'Legutóbb: ',
  closest: 'Legközelebb: ',
  cloudChip: 'Felhő',

  // ── one pass ─────────────────────────────────────────────────────────────────────────────
  photosSection: 'Felvételek',
  planSection: 'Felülnézet',
  geometry: 'Geometria',
  replay: 'Visszajátszás',
  // *itt egy képpont 2 km*: the pixel as a plain statement, so *Durva felbontású* does not repeat *felbontással*.
  fullDiscNote: (pixel: string, cadenceMin?: number) =>
    `Teljes korong: egyetlen felvétel mindenről, amit a műhold lát; itt egy képpont ${pixel}. Durva felbontású, de valódi, és a legfrissebb, amit közzétettek; a műhold egész héten ${
      cadenceMin ? everyMin(cadenceMin) : 'néhány percenként'
    } készített ilyet.`,
  mosaicNote: (gsdM: number) =>
    `Napi mozaik: a NASA minden nap egyetlen képpé illeszti össze az aznapi pásztázási sávokat; egy képpont ${f.int(gsdM)}\u00a0m. Durva felbontású, de valódi, és az áthaladás napján készült.`,
  // *világos / sötét* for how a picture looks; *fotó* is right here: it is the contrast with a photograph.
  radarNote:
    'Radarfelvétel, nem fotó: a Sentinel-1 mikrohullámokat bocsát ki, és a visszhangjukat rögzíti, ezért sem a felhő, sem a sötétség nem állja útját. A világosság azt jelzi, milyen erősen veri vissza őket a felszín: az épületek és az egyenetlen terep világosak, a nyugodt víz sötét.',
  noImage: {
    // The name stays bare before our noun *archívumában*, with its article from az().
    openArchive: (sat: string) => `Ebből az áthaladásból ${az(sat)} ${sat} archívumában nincs felvétel erről a pontról. ${PLAN}`,
    radarPrivate: `Nincs nyilvános felvétel: ennek a radarnak az üzemeltetője nem teszi közzé az archívumát. ${PLAN}`,
    commercialPrivate: `Nincs nyilvános felvétel: a kereskedelmi archívumok nem nyilvánosak. ${PLAN}`,
    noneToShow: `Ehhez az áthaladáshoz nincs megmutatható felvétel. ${PLAN}`,
    archiveDown: `Az archívumban most nem lehetett keresni. ${PLAN}`,
    noScene: `Ehhez az áthaladáshoz nincs felvétel. ${PLAN}`,
    notYet: 'Ehhez az áthaladáshoz még nincs közzétett felvétel. A Sentinel-2 és a Landsat felvételei általában egy napon belül megjelennek.',
    // *nem hely és idő szerint*: they are published, only not by place and time.
    crewed: 'Az űrállomásokon vannak kamerák, de a felvételeiket nem hely és idő szerint teszik közzé.',
    unavailable: 'Ennek az áthaladásnak a felvétele nem érhető el.',
  },
  links: {
    openToSave: 'Kép megnyitása mentéshez',
    downloading: 'Letöltés…',
    download: 'Kép letöltése',
    viewSource: (archive: string) => `Forrás megtekintése · ${archive}`,
  },
  spot: {
    checking: 'A pontodra eső képpont leolvasása…',
    clear: 'Nincs felhő a pontod fölött.',
    // The scene's own classification flags it: *a felvétel … jelez*. Cirrus veils a picture: *fátyolos*.
    cirrus: 'A felvétel vékony cirruszt jelez a pontod fölött; ez fátyolossá teheti a képet.',
    cloud: 'Felhő a pontod fölött.',
    shadow: 'A pontod felhőárnyékban volt.',
  },

  // ── the readout strip ───────────────────────────────────────────────────────────────────
  strip: {
    altitude: 'Magasság',
    // Never a second *Magasság*: the card's label for degrees above the horizon, the trackers' word (§4.1). One word,
    // so it fits a cell a quarter of a phone wide, where *Horizont fölött* took two lines.
    elevation: 'Eleváció',
    offNadir: 'Nézési szög',
    pixel: 'Képpont',
    // *Csatorna*, as weather imagery names its bands; *Sáv* is the swath (§4.1).
    band: 'Csatorna',
    sun: 'Napállás',
    cloud: 'Felhőzet',
    cloudAtSpot: 'Felhő a ponton',
  },
  band: { infrared: 'Infravörös', visible: 'Látható', colour: 'Színes' },
  // Answers to the label *Felhő a ponton*: none, cirrus, yes, shadow. *Tiszta* would read "clean" (§9.1).
  spotValue: { clear: 'Nincs', cirrus: 'Cirrusz', cloud: 'Van', shadow: 'Árnyék' },
  unit: {
    km: 'km',
    m: 'm',
    kmS: 'km/s',
    // *Eleváció* already says the angle is measured up from the horizon: nothing follows the degrees.
    up: '',
    mosaic: 'mozaik',
    // *25% felvétel*: the whole scene's cloud cover, in the glossary's word for a scene. One word of 8 letters: the
    // unit cannot wrap, and *a felvételen* (92 px in mono caps) ran out of a phone's last cell (72 px at 360 px wide).
    scene: 'felvétel',
    sun: { day: 'nappal', twilight: 'szürkület', night: 'éjjel' },
  },

  // ── 01 / Geometry ───────────────────────────────────────────────────────────────────────
  geo: {
    closestUtc: 'Legközelebb · UTC',
    closestLocal: 'Legközelebb · helyi idő',
    groundDistance: 'Felszíni távolság',
    elevationFromYou: 'A horizontod fölött',
    groundSpeed: 'Felszíni sebesség',
    heading: 'Haladási irány',
    sunElevation: 'Napmagasság',
    fieldOfRegard: 'Rálátás',
    swath: 'Pásztázási sáv',
    inSwath: 'A sávban',
    inView: 'Látótávolságon belül',
    window: 'Időablak',
    noradPass: 'NORAD · áthaladás',
    // *Pásztázás* for the scan and its line alike: one word across the six scan readouts.
    scanUtc: 'Pásztázás itt · UTC',
    scanLocal: 'Pásztázás itt · helyi idő',
    // The longitude is the value under it.
    aboveEquator: 'Az Egyenlítő fölött',
    inYourSky: 'Az egeden',
    scanDirection: 'Pásztázás iránya',
    lineSpeed: 'Pásztázás sebessége itt',
    coverage: 'Lefedettség',
    thisScan: 'Ez a pásztázás',
    noradScan: 'NORAD · pásztázás',
  },
  northToSouth: 'Észak → dél',
  southToNorth: 'Dél → észak',
  timeRange: (from: string, to: string) => `${from} → ${to}`,
  sunPhase: { day: 'Nappal', twilight: 'Szürkület', night: 'Éjjel' },
  fullDisc: 'Teljes korong',
  everyMin: (n: number) => everyMin(n),
  // *32,5° magasan · DDNy*: how high it stands, then where.
  upCompass: (compass: string) => `magasan · ${compass}`,
  // Northbound or southbound, in plain words: *DDNy · dél felé*.
  heading: (compass: string, ascending: boolean) => `${compass} · ${ascending ? 'észak felé' : 'dél felé'}`,
}
export default passView
