import { AREAS, type AreaId, type SkillId, type Trail } from './content'

export const EXPLORER_KEY = 'little-trail:v1'
export interface Observation { id: string; area: AreaId; skill: SkillId; trail: Trail; challenge: string; attempts: number; hints: number; at: string }
export interface Expedition { id: string; area: AreaId; trail: Trail; at: string }
export interface Profile { id: string; name: string; avatar: string; trails: Record<AreaId, Trail>; observations: Observation[]; expeditions: Expedition[] }
export interface Family { version: 1; active: string; hindi: boolean; profiles: Profile[] }
export interface LoadResult { family: Family; recovered: boolean }

export const avatars = ['🦊', '🐯', '🐼', '🐸', '🐨', '🦉']
export const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
export const newProfile = (name = 'Explorer', avatar = avatars[0]): Profile => ({ id: uid(), name: name.trim().slice(0, 24) || 'Explorer', avatar, trails: { math: 0, reading: 0, science: 0, logic: 0 }, observations: [], expeditions: [] })
export const newFamily = (): Family => { const profile = newProfile(); return { version: 1, active: profile.id, hindi: false, profiles: [profile] } }
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isTrail = (value: unknown): value is Trail => value === 0 || value === 1 || value === 2
const isArea = (value: unknown): value is AreaId => AREAS.some(a => a.id === value)
const isDate = (value: unknown): value is string => typeof value === 'string' && Number.isFinite(Date.parse(value))
const nonNegative = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0
function validObservation(value: unknown): value is Observation {
  if (!isRecord(value) || !isArea(value['area']) || !isTrail(value['trail'])) return false
  return typeof value['id'] === 'string' && typeof value['challenge'] === 'string' && AREAS.find(a => a.id === value['area'])!.skills[value['trail']].includes(value['skill'] as SkillId) && nonNegative(value['attempts']) && value['attempts'] > 0 && nonNegative(value['hints']) && isDate(value['at'])
}
function validExpedition(value: unknown): value is Expedition {
  return isRecord(value) && typeof value['id'] === 'string' && isArea(value['area']) && isTrail(value['trail']) && isDate(value['at'])
}

export function loadFamily(storage?: Pick<Storage, 'getItem'>): LoadResult {
  try {
    const raw = (storage ?? window.localStorage).getItem(EXPLORER_KEY)
    if (!raw) return { family: newFamily(), recovered: false }
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed['version'] !== 1 || !Array.isArray(parsed['profiles'])) return { family: newFamily(), recovered: true }
    const profiles: Profile[] = []
    let recovered = false
    for (const value of parsed['profiles']) {
      if (!isRecord(value) || typeof value['id'] !== 'string' || typeof value['name'] !== 'string' || profiles.some(p => p.id === value['id'])) { recovered = true; continue }
      const profile = newProfile(value['name'], typeof value['avatar'] === 'string' && avatars.includes(value['avatar']) ? value['avatar'] : avatars[0])
      profile.id = value['id']
      if (isRecord(value['trails'])) for (const area of AREAS) { const trail = value['trails'][area.id]; if (isTrail(trail)) profile.trails[area.id] = trail; else recovered = true }
      const observations: unknown[] = Array.isArray(value['observations']) ? value['observations'] : []
      const expeditions: unknown[] = Array.isArray(value['expeditions']) ? value['expeditions'] : []
      profile.observations = observations.filter(validObservation).filter((item, index, items) => items.findIndex(other => other.id === item.id) === index)
      profile.expeditions = expeditions.filter(validExpedition).filter((item, index, items) => items.findIndex(other => other.id === item.id) === index)
      if (observations.length !== profile.observations.length || expeditions.length !== profile.expeditions.length) recovered = true
      profiles.push(profile)
    }
    if (!profiles.length) return { family: newFamily(), recovered: true }
    return { family: { version: 1, active: profiles.some(p => p.id === parsed['active']) ? parsed['active'] as string : profiles[0].id, hindi: parsed['hindi'] === true, profiles }, recovered }
  } catch { return { family: newFamily(), recovered: true } }
}

export function saveFamily(family: Family, storage?: Pick<Storage, 'setItem'>): boolean {
  try { (storage ?? window.localStorage).setItem(EXPLORER_KEY, JSON.stringify(family)); return true } catch { return false }
}
export const independent = (item: Observation) => item.attempts === 1 && item.hints === 0
export const addObservation = (profile: Profile, item: Observation): Profile => profile.observations.some(o => o.id === item.id) ? profile : { ...profile, observations: [...profile.observations, item] }
export const addExpedition = (profile: Profile, item: Expedition): Profile => profile.expeditions.some(o => o.id === item.id) ? profile : { ...profile, expeditions: [...profile.expeditions, item] }
export function suggestedTrail(profile: Profile, area: AreaId): Trail {
  const current = profile.trails[area]
  if (current === 2) return current
  const skills = AREAS.find(a => a.id === area)!.skills[current]
  return skills.every(skill => profile.observations.filter(o => o.area === area && o.trail === current && o.skill === skill && independent(o)).length >= 2) ? (current + 1) as Trail : current
}
