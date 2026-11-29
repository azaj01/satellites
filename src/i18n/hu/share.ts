/**
 * Hungarian copy for the share sheet, the post text it prefills and the PNG's file name (see docs/i18n/hu.md §1.3,
 * §3.5 "Share post", §5 and §7). The card and the share page speak from api/_lib/i18n/card/hu.ts.
 *
 * Why it is built this way:
 *  - Buttons are action nouns, the Hungarian software convention, with the object first and in the possessive
 *    (*Megosztás, Link másolása, PNG mentése*), never a te imperative (§1.3); a running state is the verbal noun with
 *    «…» (*Link készítése…*), a finished one the participle (*Másolva*). "Try again" on a button is *Újra*.
 *  - Three buttons share a phone's row (about 100 px each), so that row says only what fits: *Másolás* stands under
 *    the field labelled LINK, which names what it copies (the laptop's button says *Link másolása* in full), and
 *    "Post to X" is the compound *X-poszt*, which needs no suffix on the network's name (*Posztolás az X-re* is more
 *    than twice as long).
 *  - What the sheet makes is a picture of the card, so its buttons say *kép* (*Kép megosztása, Kép másolása*);
 *    *felvétel* is kept for what a satellite took (*A felvétel megosztása* is the geostationary image's title).
 *  - The post opens with a dateline («November 1., vasárnap, helyi idő szerint 11:21.»), a sentence of its own, so
 *    the day takes no case ending (*1-jén* depends on how the number is read, §5.4) and the clock needs none. The day
 *    is Intl's long form (a post is prose: «V» for Sunday belongs to a calendar row), with the capital a sentence
 *    opens on.
 *  - The sentence after it is the card headline's frame (§3.5): the place bare before *fölött*, or as the bare subject
 *    of *látóterébe került*; the satellite with its article from az(), the subject before the verb, so neither name
 *    takes a suffix. The height hangs on our own word (*795 km magasból* for a look, *magasan* for a pass).
 *  - The sentences after it stay on the satellite (*Csak felhőt látott.*, *A pont a pásztázási sávjába esett.*: its
 *    swath). "The spot" is *a pont*, not *a pontod*: the post is read by people who never searched the place.
 *  - `could` ends on the card's own two sentences (`couldHave`), so the post and the share page never drift apart.
 *  - Numbers go through fmt('hu') and keep their unit with a no-break space. File names stay lowercase ASCII
 *    (*het* for *hét*): they travel through every app and file system.
 */
import type en from '../en/share'
import type { PostWhen } from '../en/share'
import { fmt } from '../../../api/_lib/i18n/format'
import { formatDate } from '../../../api/_lib/i18n/dates'
import card from '../../../api/_lib/i18n/card/hu'
import { withAz } from '../../../api/_lib/i18n/card/huNames'

const f = fmt('hu')

const LONG_DAY: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }

/** «795 km», «35 786 km»: the satellite's altitude, whole kilometres */
const km = (altitudeKm: number) => `${f.int(altitudeKm)}\u00a0km`
/** «10 m», «2 km»: a pixel's size, whole metres, or whole kilometres from 1000 m */
const pixel = (m: number) => (m >= 1000 ? `${f.int(m / 1000)}\u00a0km` : `${f.int(m)}\u00a0m`)
/** «November 1., vasárnap, helyi idő szerint 11:21.»: the post's dateline, a sentence of its own */
function dateline(w: PostWhen): string {
  const day = formatDate('hu', w.ms, w.timeZone, LONG_DAY)
  return `${day.charAt(0).toLocaleUpperCase('hu')}${day.slice(1)}, helyi idő szerint ${w.clock}.`
}

const share: typeof en = {
  // ── The sheet ─────────────────────────────────────────────────────────────────────────────────────────────────────
  // The article is English's "this": the pass, image or week on screen (and «hét» alone would also read "seven").
  titlePass: 'Az áthaladás megosztása',
  titleImage: 'A felvétel megosztása',
  titleWeek: 'A hét megosztása',
  close: 'Bezárás',
  closeTitle: 'Bezárás (Esc)',

  // ── Buttons ───────────────────────────────────────────────────────────────────────────────────────────────────────
  shareImage: 'Kép megosztása',
  preparingImage: 'Kép készítése…',
  share: 'Megosztás',
  // The phone's row of three: the field above it is labelled LINK.
  copyLink: 'Másolás',
  copyLinkDesktop: 'Link másolása',
  copied: 'Másolva',
  // A compound, as the press writes it («X-poszt»): no suffix on the network's name, and 7 characters.
  postToX: 'X-poszt',
  copyImage: 'Kép másolása',
  savePng: 'PNG mentése',
  tryAgain: 'Újra',

  // ── The link and the post preview ─────────────────────────────────────────────────────────────────────────────────
  linkLabel: 'Link',
  directLink: 'Közvetlen link: a rövid linket most nem sikerült elkészíteni',
  creatingLink: 'Link készítése…',
  linkLater: 'Megosztáskor készül',
  postLabel: 'Poszt',
  // Two clauses with two subjects: a comma and «de», not a semicolon (§2.2).
  renderFailed: 'A kártyát itt nem sikerült megrajzolni, de a link működik.',

  // ── The post ──────────────────────────────────────────────────────────────────────────────────────────────────────
  post: {
    // «valódi» is "actual" (§3.2); the pixel's size trails the sentence, so it reads with and without it.
    imaged: (sat: string, place: string, altitudeKm: number, w: PostWhen, pixelM?: number) =>
      `${dateline(w)} ${place} fölött ${withAz(sat)} figyelt ${km(altitudeKm)} magasból. Ez a valódi felvétel${pixelM !== undefined ? `, képpontonként ${pixel(pixelM)} felbontással` : ''}.`,
    // `cloud` is the card's own sentence, whose subject is still the satellite («Csak felhőt látott.»).
    clouded: (sat: string, place: string, altitudeKm: number, w: PostWhen, cloud: string) =>
      `${dateline(w)} ${place} fölött ${withAz(sat)} figyelt ${km(altitudeKm)} magasból. ${cloud}`,
    likely: (sat: string, place: string, altitudeKm: number, w: PostWhen) =>
      `${dateline(w)} ${place} fölött ${withAz(sat)} pásztázott ${km(altitudeKm)} magasból. A pont a pásztázási sávjába esett.`,
    could: (sat: string, place: string, w: PostWhen) =>
      `${dateline(w)} ${place} ${withAz(sat)} látóterébe került. ${card.couldHave}`,
    overhead: (sat: string, place: string, altitudeKm: number, w: PostWhen) =>
      `${dateline(w)} ${place} fölött ${withAz(sat)} haladt el ${km(altitudeKm)} magasan.`,
  },
  // «téged is»: *is* follows the word it adds (§9.1), and the focus slot before the verb says "you too".
  hookWatched: 'Valami téged is figyelt a héten.',
  // «a fejed fölött»: here the reader is the place (§4.1).
  hookPassed: 'Mi haladt el a fejed fölött a héten?',
  // «via» is what Hungarian X writes too.
  credit: (handle: string) => `via ${handle}`,

  // ── File names ────────────────────────────────────────────────────────────────────────────────────────────────────
  pngName: (sat: string, place: string, day: string) => `watched-${sat}-${place}-${day}.png`,
  weekPngName: (place: string, day: string) => `watched-${place}-het-${day}.png`,
}
export default share
