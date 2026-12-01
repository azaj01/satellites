/**
 * The share card in Thai: measured by its own cuts' advances, so a headline's size is one its phrases fit at.
 *
 * Why its own tests: Thai is the one language of the card whose width is not a count of letters (its vowel signs
 * above and below a letter and its tone marks take no room), whose lines no renderer but a browser can break (it
 * writes no spaces between words), and whose marks stack above and below the line, so its leading is its own.
 */
import { describe, expect, it } from 'vitest'
import { subEm, textEm, textPx, unbreakable, widestPiecePx } from './cardMeasure.js'

describe('Thai on the card: widths', () => {
  it('counts a mark above or below a letter, and a tone mark, as no width', () => {
    for (const role of ['display', 'serif'] as const) {
      // ท + sara ii + mai ek is as wide as ท alone; ก + sara uu + mai tho as ก
      expect(textEm('ที่', role, 'th')).toBe(textEm('ท', role, 'th'))
      expect(textEm('กู้', role, 'th')).toBe(textEm('ก', role, 'th'))
      // sara am is a letter's width of its own
      expect(textEm('น้ำ', role, 'th')).toBeGreaterThan(textEm('น', role, 'th') + 0.2)
    }
    expect(subEm('ที่')).toBe(subEm('ท'))
  })

  it('measures a Thai word in the role’s cut: the condensed display narrower than the sans, to the faces’ numbers', () => {
    // HarfBuzz sets «กรุงเทพมหานคร» 5.78 em wide in the display's cut (wdth 75) and 6.55 em in the sans (wdth 100)
    expect(textEm('กรุงเทพมหานคร', 'display', 'th')).toBeCloseTo(5.78, 2)
    expect(subEm('กรุงเทพมหานคร')).toBeCloseTo(6.55, 2)
    // the same on any card: a Thai place under an English headline is drawn in the same cuts
    expect(textEm('กรุงเทพมหานคร', 'serif', 'en')).toBe(textEm('กรุงเทพมหานคร', 'serif', 'th'))
  })

  it('never tracks Thai, and keeps a run of it whole', () => {
    expect(textPx('เชียงใหม่', 'display', 84, -0.02, 'en')).toBe(textEm('เชียงใหม่', 'display', 'en') * 84)
    expect(unbreakable('ดาวเทียม 256 ดวง เฝ้ามองคุณ')).toEqual(['ดาวเทียม', '256', 'ดวง', 'เฝ้ามองคุณ'])
    expect(widestPiecePx('ดาวเทียม 256 ดวง', 'display', 84, 0, 'th')).toBe(textPx('ดาวเทียม', 'display', 84, 0, 'th'))
  })

  it('measures the Latin and digits of a Thai line in the brand faces, as an English card’s', () => {
    expect(textEm('Sentinel-2C', 'display', 'th')).toBe(textEm('Sentinel-2C', 'display', 'en'))
    expect(textEm('ดาวเทียม 256 ดวง', 'display', 'th')).toBeCloseTo(textEm('ดาวเทียม', 'display', 'th') + textEm(' 256 ', 'display', 'en') + textEm('ดวง', 'display', 'th'), 2)
  })
})
