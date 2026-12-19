import { describe, expect, it } from 'vitest'
import { AREAS, makeMission, predictionFor, rampDistance, traceRoute, type Direction, type RouteChallenge, type Trail } from '../content'

function findRoute(c: RouteChallenge): Direction[] | undefined {
  const queue: { cell: number; steps: Direction[]; visited: boolean }[] = [{ cell: c.start, steps: [], visited: c.start === c.waypoint }]
  const seen = new Set<string>()
  while (queue.length) {
    const current = queue.shift()!
    if (traceRoute(c, current.steps).success) return current.steps
    if (current.steps.length >= c.maxSteps) continue
    for (const d of ['up', 'right', 'down', 'left'] as Direction[]) {
      const steps = [...current.steps, d]
      const route = traceRoute(c, steps)
      if (route.cells.length !== steps.length + 1) continue
      const cell = route.cells[route.cells.length - 1]
      const visited = current.visited || cell === c.waypoint
      const key = `${cell}:${visited}`
      if (!seen.has(key)) { seen.add(key); queue.push({ cell, steps, visited }) }
    }
  }
}

describe('playable curriculum content', () => {
  for (const area of AREAS) for (const trail of [0, 1, 2] as Trail[]) {
    it(`${area.name}, Trail ${trail + 1}: all six expedition variants have three valid, solvable stops`, () => {
      for (let expedition = 0; expedition < 6; expedition++) {
        const mission = makeMission(area.id, trail, expedition)
        expect(mission).toHaveLength(3)
        expect(new Set(mission.map(c => c.id)).size).toBe(3)
        for (const c of mission) {
          expect(c.hindi.length).toBeGreaterThan(15)
          expect(area.skills[trail]).toContain(c.skill)
          if (c.kind === 'route') {
            const route = findRoute(c)
            expect(route, c.id).toBeDefined()
            expect(traceRoute(c, route!).success).toBe(true)
          } else if (c.kind === 'ramp') {
            const distances = []
            for (const h of c.fixedHeight ? [c.fixedHeight] : [1,2,3]) for (const p of c.fixedPush ? [c.fixedPush] : [1,2,3]) distances.push(rampDistance(h,p,c.rough))
            expect(distances).toContain(c.target)
          } else if (c.kind === 'pack') {
            expect(Math.floor(c.target / c.bundle)).toBeLessThanOrEqual(12)
            expect(c.target % c.bundle).toBeLessThan(20)
          } else if (c.kind === 'number') {
            expect(c.choices).toContain(c.answer)
            expect(new Set(c.choices).size).toBe(3)
            expect(c.numbers[1]! - c.numbers[0]!).toBe(c.step)
          } else {
            expect(c.chunks.join('')).toBe(c.word)
            expect(c.chunks.every(tile => c.tiles.includes(tile))).toBe(true)
            if (trail === 0) expect(c.word).toMatch(/^[^aeiou]a[^aeiou]$/)
          }
        }
      }
    })
  }
  it('uses consistent cause and effect, and compares predictions against observed results', () => {
    expect(rampDistance(2,2,false) - rampDistance(1,2,false)).toBe(2)
    expect(rampDistance(2,3,false) - rampDistance(2,2,false)).toBe(2)
    expect(rampDistance(2,2,true)).toBe(rampDistance(2,2,false)-2)
    expect(predictionFor(4,6)).toBe('before')
    expect(predictionFor(6,6)).toBe('at')
    expect(predictionFor(8,6)).toBe('beyond')
  })
  it('does not allow route wrapping across a grid edge or passing through rocks', () => {
    const c = makeMission('logic', 1, 0)[0] as RouteChallenge
    expect(traceRoute(c, ['left']).error).toMatch(/leaves the island/)
    expect(traceRoute(c, ['up', 'right']).error).toMatch(/rock/)
  })
})
