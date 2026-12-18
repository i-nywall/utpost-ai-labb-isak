import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

// Testerna följer redaktionens specifikation (docs/gangtid.md), inte nuvarande kod.

describe('walkingMinutes', () => {
  describe('grundtempo', () => {
    it('räknar 15 minuter per kilometer för en lätt guide', () => {
      expect(walkingMinutes(10, 'lätt')).toBe(150)
    })

    it('ger exakt en kvart för en kilometer lätt', () => {
      expect(walkingMinutes(1, 'lätt')).toBe(15)
    })
  })

  describe('svårighetsgrad', () => {
    it('multiplicerar tiden med 1,25 för medel', () => {
      expect(walkingMinutes(4, 'medel')).toBe(75)
    })

    it('multiplicerar tiden med 1,5 för svår', () => {
      expect(walkingMinutes(10, 'svår')).toBe(225)
    })

    it('räknar guiden som lätt när svårighetsgraden saknas', () => {
      expect(walkingMinutes(10, '')).toBe(150)
    })

    it('räknar guiden som lätt när svårighetsgraden är okänd', () => {
      expect(walkingMinutes(10, 'extrem')).toBe(150)
    })
  })

  describe('avrundning', () => {
    it('låter en tid som redan är en hel kvart stå kvar', () => {
      expect(walkingMinutes(8, 'medel')).toBe(150)
    })

    it('avrundar uppåt till närmaste kvart även när tiden ligger nära kvarten under', () => {
      // 1 × 15 × 1,25 = 18,75 min
      expect(walkingMinutes(1, 'medel')).toBe(30)
    })

    it('avrundar uppåt även en liten bit över en hel kvart', () => {
      // 0,1 × 15 = 1,5 min
      expect(walkingMinutes(0.1, 'lätt')).toBe(15)
    })

    it('avrundar uppåt när tiden ligger nära kvarten över', () => {
      // 7 × 15 × 1,25 = 131,25 min
      expect(walkingMinutes(7, 'medel')).toBe(135)
    })

    it('avrundar 168,75 minuter uppåt till tre timmar', () => {
      expect(walkingMinutes(9, 'medel')).toBe(180)
    })
  })

  describe('rast', () => {
    it('lägger inte till rast för en guide strax under 15 km', () => {
      // 14,9 × 15 = 223,5 min, uppåt till 225
      expect(walkingMinutes(14.9, 'lätt')).toBe(225)
    })

    it('lägger till 30 minuters rast för en guide på exakt 15 km', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
    })

    it('lägger till 30 minuters rast för en guide längre än 15 km', () => {
      expect(walkingMinutes(16, 'lätt')).toBe(270)
    })

    it('lägger till rasten efter att svårighetsgraden räknats in', () => {
      // 15 × 15 × 1,25 = 281,25 + 30 = 311,25, uppåt till 315
      expect(walkingMinutes(15, 'medel')).toBe(315)
    })

    it('ger åtta timmar för 20 km svår', () => {
      expect(walkingMinutes(20, 'svår')).toBe(480)
    })
  })
})

describe('formatDuration', () => {
  it('visar timmar och minuter', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar bara timmar när tiden är jämna timmar', () => {
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar en kvart över timmen', () => {
    expect(formatDuration(255)).toBe('4 h 15 min')
  })
})

describe('gångtiden enligt specifikationens exempel', () => {
  it.each([
    [10, 'lätt', '2 h 30 min'],
    [7, 'medel', '2 h 15 min'],
    [9, 'medel', '3 h'],
    [15, 'lätt', '4 h 15 min'],
    [20, 'svår', '8 h'],
  ])('%s km %s står som %s', (km, difficulty, expected) => {
    expect(formatDuration(walkingMinutes(km, difficulty))).toBe(expected)
  })
})
