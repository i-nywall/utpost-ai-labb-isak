import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  it('ger 15 minuter per kilometer för en lätt guide', () => {
    expect(walkingMinutes(4, 'lätt')).toBe(60)
  })

  it('ger 25 procent längre tid för en medelsvår guide', () => {
    expect(walkingMinutes(4, 'medel')).toBe(75)
  })

  it('ger 50 procent längre tid för en svår guide', () => {
    expect(walkingMinutes(4, 'svår')).toBe(90)
  })

  it('räknar en okänd svårighetsgrad som lätt', () => {
    expect(walkingMinutes(4, 'extrem')).toBe(60)
  })

  it('skiljer på stora och små bokstäver i svårighetsgraden', () => {
    expect(walkingMinutes(4, 'Svår')).toBe(60)
  })

  it('ger noll minuter för en guide utan längd', () => {
    expect(walkingMinutes(0, 'svår')).toBe(0)
  })

  it('lägger inte till rast för en guide på exakt 15 km', () => {
    expect(walkingMinutes(15, 'lätt')).toBe(225)
  })

  it('lägger till 30 minuters rast för en guide som är längre än 15 km', () => {
    expect(walkingMinutes(16, 'lätt')).toBe(270)
  })

  it('lägger till rast även när guiden bara är en aning längre än 15 km', () => {
    expect(walkingMinutes(15.1, 'lätt')).toBe(255)
  })

  it('lägger till rasten efter att svårighetsfaktorn har räknats in', () => {
    expect(walkingMinutes(20, 'svår')).toBe(480)
  })

  it('avrundar till närmaste kvart', () => {
    expect(walkingMinutes(2.5, 'medel')).toBe(45)
  })

  it('avrundar nedåt när tiden ligger under en halv kvart', () => {
    expect(walkingMinutes(1, 'medel')).toBe(15)
    expect(walkingMinutes(0.49, 'lätt')).toBe(0)
  })

  it('avrundar uppåt när tiden ligger på exakt en halv kvart', () => {
    expect(walkingMinutes(0.5, 'lätt')).toBe(15)
  })

  it('ger alltid en tid som är jämnt delbar med 15', () => {
    for (const km of [0.3, 1.7, 3.3, 7.9, 12.4, 18.6]) {
      for (const difficulty of ['lätt', 'medel', 'svår']) {
        expect(walkingMinutes(km, difficulty) % 15).toBe(0)
      }
    }
  })
})

describe('formatDuration', () => {
  it('visar noll minuter som "0 min"', () => {
    expect(formatDuration(0)).toBe('0 min')
  })

  it('visar tider under en timme i enbart minuter', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('visar 59 minuter utan timmar', () => {
    expect(formatDuration(59)).toBe('59 min')
  })

  it('visar exakt en timme utan minuter', () => {
    expect(formatDuration(60)).toBe('1 h')
  })

  it('visar en timme och en minut med både timmar och minuter', () => {
    expect(formatDuration(61)).toBe('1 h 1 min')
  })

  it('visar timmar och minuter när det blir minuter över', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar jämna timmar utan minuter', () => {
    expect(formatDuration(180)).toBe('3 h')
  })
})
