import { describe, expect, it } from 'vitest'
import { addObservation, EXPLORER_KEY, independent, loadFamily, newFamily, saveFamily, suggestedTrail, type Observation } from '../progress'

const observation = (overrides: Partial<Observation> = {}): Observation => ({ id: crypto.randomUUID(), area: 'math', skill: 'bundles', trail: 0, challenge: 'pack-0-0', attempts: 1, hints: 0, at: '2026-12-19T12:00:00Z', ...overrides })
describe('local journals and honest progression', () => {
  it('requires repeated independent evidence in each skill, separately by subject and trail', () => {
    let p = newFamily().profiles[0]
    for (const skill of ['bundles','sequences','operations'] as const) {
      p = addObservation(p, observation({skill}))
      p = addObservation(p, observation({skill, hints: 1}))
    }
    expect(suggestedTrail(p,'math')).toBe(0)
    for (const skill of ['bundles','sequences','operations'] as const) p = addObservation(p, observation({skill}))
    expect(suggestedTrail(p,'math')).toBe(1)
    expect(suggestedTrail(p,'reading')).toBe(0)
    p.trails.math = 1
    expect(suggestedTrail(p,'math')).toBe(1)
    expect(independent(observation({ attempts: 2 }))).toBe(false)
  })
  it('deduplicates completion events', () => {
    const p = newFamily().profiles[0]
    const o = observation()
    expect(addObservation(addObservation(p,o),o).observations).toHaveLength(1)
  })
  it('round-trips family settings and evidence without touching old scores', () => {
    const store = new Map<string,string>([['kid-game:math-score','old']])
    const storage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string,value: string) => { store.set(key,value) } }
    const family = newFamily()
    family.hindi = true
    family.profiles[0] = addObservation(family.profiles[0],observation())
    expect(saveFamily(family, storage)).toBe(true)
    expect(loadFamily(storage)).toEqual({ family, recovered: false })
    expect(store.get('kid-game:math-score')).toBe('old')
  })
  it('repairs invalid entries, invalid trails and duplicate profiles without losing valid evidence', () => {
    const family = newFamily()
    const p = family.profiles[0]
    const item = observation()
    const broken = { ...family, active: 'missing', profiles: [{ ...p, trails: {math:99}, observations: [item, item, observation({attempts:-2}), {foo:'bad'}] }, p] }
    const result = loadFamily({ getItem: key => key === EXPLORER_KEY ? JSON.stringify(broken) : null })
    expect(result.recovered).toBe(true)
    expect(result.family.profiles).toHaveLength(1)
    expect(result.family.profiles[0].observations).toEqual([item])
    expect(result.family.profiles[0].trails.math).toBe(0)
    expect(result.family.active).toBe(p.id)
  })
  it('survives malformed JSON, wrong schema, and blocked storage', () => {
    for (const raw of ['no-json','null','{"version":99}','{"version":1,"profiles":[null]}']) {
      const result = loadFamily({ getItem: () => raw })
      expect(result.recovered).toBe(true)
      expect(result.family.profiles).toHaveLength(1)
    }
    expect(loadFamily({ getItem: () => { throw new Error('blocked') } }).recovered).toBe(true)
    expect(saveFamily(newFamily(), { setItem: () => { throw new Error('full') } })).toBe(false)
  })
})
