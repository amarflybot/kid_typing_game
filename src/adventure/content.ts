export type AreaId = 'math' | 'reading' | 'science' | 'logic'
export type Trail = 0 | 1 | 2
export type Direction = 'up' | 'right' | 'down' | 'left'
export type SkillId = 'bundles' | 'sequences' | 'operations' | 'short-a' | 'short-vowels' | 'digraphs' | 'ramp' | 'push' | 'surface' | 'routes' | 'constraints' | 'planning'

export interface Area {
  id: AreaId
  name: string
  subject: string
  verb: string
  description: string
  color: string
  trails: [string, string, string]
  skills: [SkillId[], SkillId[], SkillId[]]
}

export const AREAS: Area[] = [
  { id: 'math', name: 'Cargo Cove', subject: 'Maths', verb: 'Pack & count', description: 'Big ideas in little bundles.', color: 'coral', trails: ['Tens & ones', 'Number journeys', 'Equal groups'], skills: [['bundles', 'sequences', 'operations'], ['bundles', 'sequences', 'operations'], ['bundles', 'sequences', 'operations']] },
  { id: 'reading', name: 'Lantern Letters', subject: 'Reading', verb: 'Build a word', description: 'A little word. A brighter trail.', color: 'gold', trails: ['Short a', 'Short i & o', 'sh, ch & th'], skills: [['short-a'], ['short-vowels'], ['digraphs']] },
  { id: 'science', name: 'Ramp Rescue', subject: 'Science', verb: 'Predict & test', description: 'Small experiments. Big discoveries.', color: 'blue', trails: ['Change the ramp', 'Change the push', 'Explore surfaces'], skills: [['ramp'], ['push'], ['surface']] },
  { id: 'logic', name: 'Trail Architect', subject: 'Reasoning', verb: 'Plan a path', description: 'There’s more than one way to think.', color: 'leaf', trails: ['Find a route', 'Visit the lantern', 'Plan around rocks'], skills: [['routes'], ['constraints'], ['planning']] },
]

export const SKILLS: Record<SkillId, string> = {
  bundles: 'Making full groups', sequences: 'Missing numbers', operations: 'Combining quantities',
  'short-a': 'Short-a words', 'short-vowels': 'Short-i and short-o words', digraphs: 'Two-letter spellings: sh, ch, th',
  ramp: 'Changing ramp height', push: 'Changing push strength', surface: 'Comparing surfaces',
  routes: 'Sequencing directions', constraints: 'Following a route rule', planning: 'Planning around obstacles',
}

export interface BaseChallenge {
  id: string
  skill: SkillId
  title: string
  instruction: string
  hindi: string
  hint: string
  hindiHint: string
  explanation: string
}
export interface PackChallenge extends BaseChallenge { kind: 'pack'; target: number; bundle: number; equation?: string }
export interface NumberChallenge extends BaseChallenge { kind: 'number'; numbers: (number | null)[]; answer: number; choices: number[]; step: number }
export interface WordChallenge extends BaseChallenge { kind: 'word'; word: string; tiles: string[]; picture: string; clue: string; family: string; chunks: string[] }
export interface RampChallenge extends BaseChallenge { kind: 'ramp'; target: number; fixedPush?: number; fixedHeight?: number; rough: boolean; variable: 'height' | 'push' | 'both' }
export interface RouteChallenge extends BaseChallenge { kind: 'route'; size: number; start: number; goal: number; rocks: number[]; waypoint?: number; maxSteps: number }
export type Challenge = PackChallenge | NumberChallenge | WordChallenge | RampChallenge | RouteChallenge

const vowels = [
  [{ word: 'mat', picture: '▧', clue: 'A small rug for your feet.', chunks: ['m', 'a', 't'] }, { word: 'map', picture: '🗺️', clue: 'It shows where to go.', chunks: ['m', 'a', 'p'] }, { word: 'cat', picture: '🐈', clue: 'A pet that says meow.', chunks: ['c', 'a', 't'] }, { word: 'cap', picture: '🧢', clue: 'You wear it on your head.', chunks: ['c', 'a', 'p'] }, { word: 'pan', picture: '🍳', clue: 'You can cook in it.', chunks: ['p', 'a', 'n'] }, { word: 'ram', picture: '🐏', clue: 'A sheep with horns.', chunks: ['r', 'a', 'm'] }],
  [{ word: 'sit', picture: '🪑', clue: 'What you do on a chair.', chunks: ['s', 'i', 't'] }, { word: 'pin', picture: '📌', clue: 'It holds a note in place.', chunks: ['p', 'i', 'n'] }, { word: 'pot', picture: '🪴', clue: 'A plant can grow in it.', chunks: ['p', 'o', 't'] }, { word: 'log', picture: '🪵', clue: 'A piece of a tree.', chunks: ['l', 'o', 'g'] }, { word: 'pig', picture: '🐖', clue: 'A farm animal with a snout.', chunks: ['p', 'i', 'g'] }, { word: 'dog', picture: '🐕', clue: 'A pet that barks.', chunks: ['d', 'o', 'g'] }],
  [{ word: 'ship', picture: '🚢', clue: 'A big boat.', chunks: ['sh', 'i', 'p'] }, { word: 'fish', picture: '🐟', clue: 'It swims with fins.', chunks: ['f', 'i', 'sh'] }, { word: 'chin', picture: '🙂', clue: 'The part of your face below your mouth.', chunks: ['ch', 'i', 'n'] }, { word: 'chop', picture: '🪓', clue: 'To cut into pieces.', chunks: ['ch', 'o', 'p'] }, { word: 'bath', picture: '🛁', clue: 'A place to wash.', chunks: ['b', 'a', 'th'] }, { word: 'shop', picture: '🏪', clue: 'A place to buy things.', chunks: ['sh', 'o', 'p'] }],
]

const rotate = <T,>(items: T[], by: number): T[] => [...items.slice(by % items.length), ...items.slice(0, by % items.length)]

export function makeMission(area: AreaId, trail: Trail, expedition: number): Challenge[] {
  const n = expedition % 6
  if (area === 'math') {
    const bundle = trail === 2 ? [3, 4, 5][n % 3] : 10
    const target = trail === 0 ? [14, 23, 32, 16, 21, 34][n] : trail === 1 ? [47, 56, 68, 35, 72, 83][n] : bundle * (3 + n % 3)
    const step = trail === 0 ? 1 : trail === 1 ? [2, 5][n % 2] : [5, 10][n % 2]
    const start = trail === 0 ? 17 + n * 10 : trail === 1 ? 10 + n * 5 : 45 + n * 10
    const answer = start + step * 2
    const left = trail === 0 ? 7 + n : trail === 1 ? 23 + n * 3 : 38 + n * 4
    const right = trail === 0 ? 5 : trail === 1 ? 14 : 27
    return [
      { kind: 'pack', id: `pack-${trail}-${n}`, skill: 'bundles', title: 'Pack the expedition', target, bundle,
        instruction: `Pack ${target} supplies. Make full packs of ${bundle}, then add any singles.`, hindi: `${target} चीज़ें पैक करो। पहले ${bundle} के पूरे समूह बनाओ, फिर बची हुई एक-एक चीज़ जोड़ो।`,
        hint: `Each full pack holds ${bundle}. Add packs until another would be too much, then use singles. Trade ${bundle} singles for one pack.`, hindiHint: `हर पैक में ${bundle} चीज़ें हैं। पहले पूरे पैक जोड़ो, फिर बची चीज़ें। ${bundle} अकेली चीज़ों को एक पैक में बदल सकते हो।`, explanation: `${Math.floor(target / bundle)} packs of ${bundle} and ${target % bundle} singles make ${target}.` },
      { kind: 'number', id: `route-number-${trail}-${n}`, skill: 'sequences', title: 'Fix the delivery route', numbers: [start, start + step, null, start + step * 3, start + step * 4], answer, choices: rotate([answer - step, answer, answer + step], n + 1), step,
        instruction: 'One route number is missing. Which number belongs?', hindi: 'रास्ते का एक अंक गायब है। कौन-सा अंक आएगा?',
        hint: `Each step adds ${step}. Start at ${start} and count on by ${step}.`, hindiHint: `हर कदम पर ${step} जोड़ो। ${start} से शुरू करो।`, explanation: `The route goes up by ${step} each time. ${start + step}, then ${answer}, then ${start + step * 3}.` },
      { kind: 'pack', id: `combine-${trail}-${n}`, skill: 'operations', title: 'Two deliveries, one boat', target: left + right, bundle: 10, equation: `${left} + ${right}`,
        instruction: `${left} supplies arrive, then ${right} more. Pack them all in tens and ones.`, hindi: `${left} चीज़ें आईं, फिर ${right} और। सबको दस-दस के पैक और एक-एक चीज़ में पैक करो।`,
        hint: `Combine the tens, then the ones. If the ones make 10, trade them for a full pack. You can also count on from ${left}.`, hindiHint: `पहले दहाइयाँ, फिर इकाइयाँ जोड़ो। 10 इकाइयाँ बनें तो एक पैक में बदलो।`, explanation: `${left} plus ${right} is ${left + right}. You combined two quantities into one delivery.` },
    ]
  }
  if (area === 'reading') {
    return Array.from({ length: 3 }, (_, index) => {
      const card = vowels[trail][(expedition * 3 + index) % vowels[trail].length]
      const distractor = trail === 2 ? 't' : card.word.includes('p') ? 's' : 'p'
      const family = ['Short a · CVC', 'Short i & o · CVC', 'Digraphs · sh, ch, th'][trail]
      return { kind: 'word', id: `word-${card.word}`, skill: (['short-a', 'short-vowels', 'digraphs'] as const)[trail], title: 'Light a word lantern', ...card, family,
        tiles: rotate([...card.chunks, distractor], index + n + 1),
        instruction: 'Look at the picture. Hear the word, then build it with tiles.', hindi: 'चित्र देखो। शब्द सुनो, फिर अक्षरों की टाइलें सही क्रम में चुनो।',
        hint: `Look at ${card.word}. The spellings are ${card.chunks.join(' · ')}. Find the first tile, then build from left to right.`, hindiHint: `${card.word} को देखो। वर्तनी है ${card.chunks.join(' · ')}। बाईं ओर से सही टाइलें चुनो।`,
        explanation: `${card.word}. You put ${card.chunks.join(' · ')} together to build the word.`,
      }
    })
  }
  if (area === 'science') {
    return Array.from({ length: 3 }, (_, index) => {
      const rough = trail === 2 && (index + n) % 2 === 0
      const target = trail === 0 ? [6, 8, 10][(index + n) % 3] : trail === 1 ? [6, 8, 10][(index + n + 1) % 3] : [4, 6, 8][(index + n) % 3]
      return { kind: 'ramp', id: `ramp-${trail}-${n}-${index}`, skill: (['ramp', 'push', 'surface'] as const)[trail], title: 'Deliver to the dock', target, rough,
        variable: (['height', 'push', 'both'] as const)[trail], fixedPush: trail === 0 ? 2 : undefined, fixedHeight: trail === 1 ? 2 : undefined,
        instruction: `Land the parcel at flag ${target}. ${trail === 0 ? 'Change the ramp height.' : trail === 1 ? 'Change the push.' : 'Explore the rough and smooth tracks.'} Predict, then test.`,
        hindi: `पार्सल को ${target} के झंडे तक पहुँचाओ। ${trail === 0 ? 'ढलान की ऊँचाई बदलो।' : trail === 1 ? 'धक्के की ताकत बदलो।' : 'खुरदरे और चिकने रास्ते आज़माओ।'} पहले अंदाज़ा लगाओ, फिर जाँचो।`,
        hint: `In this model, a higher ramp or a stronger push moves the parcel 2 marks farther. A rough track moves it 2 marks less. Change one thing, then test again.`,
        hindiHint: 'इस मॉडल में ऊँची ढलान या तेज़ धक्का पार्सल को 2 निशान आगे ले जाता है। खुरदरा रास्ता 2 निशान कम। एक चीज़ बदलकर फिर जाँचो।',
        explanation: `The parcel reached flag ${target}. Compare your tests: changing one thing helps you see its effect.`,
      }
    })
  }
  const variants = [
    { size: 4, start: 12, goal: 3, rocks: [5, 6, 9], waypoint: 2 },
    { size: 4, start: 15, goal: 0, rocks: [5, 6, 10], waypoint: 1 },
    { size: 4, start: 12, goal: 7, rocks: [5, 9, 10], waypoint: 2 },
    { size: 4, start: 15, goal: 4, rocks: [5, 6, 10], waypoint: 1 },
    { size: 4, start: 8, goal: 3, rocks: [5, 6, 10], waypoint: 1 },
    { size: 4, start: 11, goal: 0, rocks: [5, 6, 9], waypoint: 2 },
  ]
  return Array.from({ length: 3 }, (_, index) => {
    const variant = variants[(expedition * 3 + index) % variants.length]
    return { kind: 'route', id: `path-${trail}-${n}-${index}`, skill: (['routes', 'constraints', 'planning'] as const)[trail], title: 'A trail for Pip', ...variant,
      rocks: trail === 0 ? [] : variant.rocks, waypoint: trail === 0 ? undefined : variant.waypoint, maxSteps: trail === 2 ? 8 : 12,
      instruction: `Plan a path to the tent. ${trail > 0 ? 'Visit the lantern and avoid the rocks. ' : ''}${trail === 2 ? 'Use 8 steps or fewer. ' : ''}Tap arrows, then try your route.`,
      hindi: `तंबू तक रास्ता बनाओ। ${trail > 0 ? 'लालटेन तक जाओ और पत्थरों से बचो। ' : ''}${trail === 2 ? '8 या कम कदम लो। ' : ''}तीर चुनो, फिर रास्ता जाँचो।`,
      hint: `Trace the path with your eyes first. ${trail > 0 ? 'Go around the edge to the lantern before heading for the tent. ' : ''}The arrows always point on the map: up is toward the top. You can undo a step.`,
      hindiHint: `पहले आँखों से रास्ता देखो। ${trail > 0 ? 'किनारे से लालटेन तक जाओ, फिर तंबू की ओर। ' : ''}ऊपर का तीर नक्शे के ऊपर ले जाता है। आखिरी कदम हटा सकते हो।`,
      explanation: `You made an ordered set of directions${trail > 0 ? ', visited the lantern and avoided the rocks' : ''}. That is a plan Pip can follow.`,
    }
  })
}

export const rampDistance = (height: number, push: number, rough: boolean): number => height * 2 + push * 2 - (rough ? 2 : 0)
export const predictionFor = (distance: number, target: number): 'before' | 'at' | 'beyond' => distance < target ? 'before' : distance > target ? 'beyond' : 'at'

export function traceRoute(challenge: RouteChallenge, steps: Direction[]): { cells: number[]; error?: string; success: boolean } {
  const cells = [challenge.start]
  for (const step of steps) {
    const current = cells[cells.length - 1]
    const row = Math.floor(current / challenge.size)
    const col = current % challenge.size
    const nextRow = row + (step === 'up' ? -1 : step === 'down' ? 1 : 0)
    const nextCol = col + (step === 'left' ? -1 : step === 'right' ? 1 : 0)
    if (nextRow < 0 || nextCol < 0 || nextRow >= challenge.size || nextCol >= challenge.size) return { cells, error: 'That step leaves the island. Undo or change that arrow.', success: false }
    const next = nextRow * challenge.size + nextCol
    if (challenge.rocks.includes(next)) return { cells, error: 'A rock blocks that step. Go around it.', success: false }
    cells.push(next)
  }
  if (steps.length > challenge.maxSteps) return { cells, error: `Try a shorter route: use ${challenge.maxSteps} steps or fewer.`, success: false }
  if (cells[cells.length - 1] !== challenge.goal) return { cells, error: 'Pip has not reached the tent yet. Follow your route and add or change arrows.', success: false }
  if (challenge.waypoint !== undefined && !cells.includes(challenge.waypoint)) return { cells, error: 'You reached the tent! Visit the lantern on the way, too.', success: false }
  return { cells, success: true }
}
