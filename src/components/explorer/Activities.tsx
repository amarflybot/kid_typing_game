import { useState } from 'react'
import { predictionFor, rampDistance, traceRoute, type Direction, type NumberChallenge, type PackChallenge, type RampChallenge, type RouteChallenge, type WordChallenge } from '../../adventure/content'
import type { Narration } from '../../adventure/useNarration'
import { Icon, Panda } from './Icon'

export interface ActivityProps<T> { challenge: T; solved: boolean; onTry: (correct: boolean, feedback?: string) => void; onEdit: () => void }

function PackRow({ count, change, size, label, disabled }: { count: number; change: (by: number) => void; size: number; label: string; disabled: boolean }) {
  return <div className="pack-row"><div className="pack-label"><strong>{label}</strong><span>{size > 1 ? `${size} in each pack` : 'one at a time'}</span></div>
    <div className="pack-items" role="group" aria-label={`${count} ${label.toLowerCase()}`}>
      {count === 0 ? <span className="empty-pack">Add {label.toLowerCase()} here</span> : Array.from({ length: count }, (_, i) => <span className={`supply ${size > 1 ? 'bundle' : 'single'}`} key={i} aria-hidden="true">{size > 1 ? Array.from({ length: size }, (_, dot) => <i key={dot}/>) : <i/>}</span>)}
    </div>
    <div className="stepper"><button className="icon-button" aria-label={`Remove ${size > 1 ? 'a pack' : 'a single'}`} onClick={() => change(-1)} disabled={disabled || count === 0}><Icon name="minus"/></button><output aria-label={`${label} count`}>{count}</output><button className="icon-button" aria-label={`Add ${size > 1 ? 'a pack' : 'a single'}`} onClick={() => change(1)} disabled={disabled || count >= (size > 1 ? 12 : 20)}><Icon name="plus"/></button></div>
  </div>
}

export function PackActivity({ challenge: c, solved, onTry, onEdit }: ActivityProps<PackChallenge>) {
  const [packs, setPacks] = useState(0)
  const [singles, setSingles] = useState(0)
  const total = packs * c.bundle + singles
  const check = () => {
    if (total !== c.target) onTry(false, total < c.target ? `You packed ${total}. Add some more to reach the delivery amount.` : `You packed ${total}. Take some away to reach the delivery amount.`)
    else if (singles >= c.bundle) onTry(false, `The total is right! Trade ${c.bundle} singles for a full pack so all the groups are full.`)
    else onTry(true)
  }
  return <div className="pack-activity">
    <div className="cargo-order"><Icon name="cargo" size={30}/><div><span className="tiny-label">DELIVERY NOTE</span><strong>{c.equation ? <>{c.equation} <span>= ? supplies</span></> : <>{c.target} <span>supplies</span></>}</strong></div><span className="postmark" aria-hidden="true">COVE<br/>POST</span></div>
    <div className="packing-mat"><PackRow count={packs} change={by => { setPacks(packs + by); onEdit() }} size={c.bundle} label="Full packs" disabled={solved}/><PackRow count={singles} change={by => { setSingles(singles + by); onEdit() }} size={1} label="Singles" disabled={solved}/></div>
    <div className="activity-toolbar"><button className="text-button" disabled={solved || singles < c.bundle || packs >= 12} onClick={() => { setSingles(singles - c.bundle); setPacks(packs + 1); onEdit() }}><Icon name="undo"/>Trade {c.bundle} singles for a pack</button><button className="primary-button" onClick={check} disabled={solved || total === 0}>Check cargo<Icon name="check"/></button></div>
  </div>
}

export function NumberActivity({ challenge: c, solved, onTry, onEdit }: ActivityProps<NumberChallenge>) {
  const [chosen, setChosen] = useState<number | null>(null)
  return <div className="number-activity"><div className="route-illustration" aria-hidden="true"><span className="little-boat">⛵</span><span className="route-dash"/><Icon name="flag" size={36}/></div><ol className="number-stones" aria-label="Delivery route numbers">{c.numbers.map((n, i) => <li key={i} className={n === null ? 'missing-stone' : ''} aria-label={n === null ? `Missing number${solved ? `: ${c.answer}` : ''}` : `${n}`}>{n ?? (solved ? c.answer : '?')}</li>)}</ol><p className="activity-prompt">Which number fits the gap?</p><div className="number-choices" role="group" aria-label="Choose the missing number">{c.choices.map(choice => <button className={`number-choice ${chosen === choice ? solved ? 'right-answer' : 'try-answer' : ''}`} aria-pressed={chosen === choice} disabled={solved} key={choice} onClick={() => { setChosen(choice); onEdit(); onTry(choice === c.answer, `Look at two neighbours: ${c.numbers[0]} to ${c.numbers[1]}. Count on by ${c.step} for each step.`) }}>{choice}</button>)}</div></div>
}

export function WordActivity({ challenge: c, solved, onTry, onEdit, narration, showWord, onShowWord }: ActivityProps<WordChallenge> & { narration: Narration; showWord: boolean; onShowWord: () => void }) {
  const [selected, setSelected] = useState<number[]>([])
  const selectedWord = selected.map(i => c.tiles[i]).join('')
  return <div className="word-activity"><div className="word-picture"><span role="img" aria-label={c.clue}>{c.picture}</span><div><span className="tiny-label">{c.family}</span><p>{c.clue}</p><button className="soft-button" onClick={() => narration.speak(c.word)}><Icon name="sound"/>Hear the word</button></div></div>
    <div className="word-lanterns" role="group" aria-label="Your word, left to right">{c.chunks.map((_, i) => <button key={i} className={`letter-lantern ${selected[i] !== undefined ? 'lit' : ''}`} disabled={solved || selected[i] === undefined} aria-label={`Tile ${i + 1}: ${selected[i] === undefined ? 'empty' : c.tiles[selected[i]]}. Tap to remove from here.`} onClick={() => { setSelected(selected.slice(0, i)); onEdit() }}>{selected[i] === undefined ? <span aria-hidden="true">·</span> : c.tiles[selected[i]]}</button>)}</div>
    <div className="letter-bank" role="group" aria-label="Letter tiles">{c.tiles.map((tile, i) => <button key={i} className="letter-tile" disabled={solved || selected.includes(i) || selected.length >= c.chunks.length} onClick={() => { setSelected([...selected, i]); onEdit() }} aria-label={`Letter tile ${tile}`}>{tile}</button>)}</div>
    {(showWord || solved) && <p className="spelling-helper">{c.chunks.map((chunk, i) => <span key={i}>{chunk}</span>)}<strong>{c.word}</strong></p>}
    <div className="activity-toolbar"><div className="inline-actions"><button className="text-button" disabled={solved || selected.length === 0} onClick={() => { setSelected(selected.slice(0, -1)); onEdit() }}><Icon name="undo"/>Undo</button><button className="text-button" disabled={solved || showWord} onClick={onShowWord}><Icon name="hint"/>Show word</button></div><button className="primary-button" disabled={solved || selected.length !== c.chunks.length} onClick={() => onTry(selectedWord === c.word, `Those tiles make “${selectedWord}”. Hear the word again, or use “Show word” to compare the spellings.`)}>Light lantern<Icon name="check"/></button></div>
  </div>
}

const levels = [{ value: 1, height: 'Low', push: 'Gentle' }, { value: 2, height: 'Middle', push: 'Medium' }, { value: 3, height: 'High', push: 'Strong' }]
type TestRun = { height: number; push: number; rough: boolean; distance: number; prediction: string }
export function RampActivity({ challenge: c, solved, onTry, onEdit }: ActivityProps<RampChallenge>) {
  const [height, setHeight] = useState(c.fixedHeight ?? 1)
  const [push, setPush] = useState(c.fixedPush ?? 1)
  const [rough, setRough] = useState(c.rough)
  const [prediction, setPrediction] = useState('')
  const [runs, setRuns] = useState<TestRun[]>([])
  const [distance, setDistance] = useState(0)
  const [changed, setChanged] = useState(true)
  const change = (action: () => void) => { action(); setPrediction(''); setDistance(0); setChanged(true); onEdit() }
  const test = () => {
    const result = rampDistance(height, push, rough)
    setDistance(result)
    setChanged(false)
    setRuns([...runs, { height, push, rough, distance: result, prediction }])
    const comparison = predictionFor(result, c.target)
    onTry(result === c.target, `The parcel stopped ${comparison} the flag, at ${result}. ${comparison === 'before' ? 'Try a higher ramp or a stronger push.' : 'Try a lower ramp or a gentler push.'} Change one thing and test again.`)
  }
  return <div className="ramp-activity"><div className={`ramp-world ${rough ? 'rough-track' : ''}`} aria-label={`Parcel track. Target is flag ${c.target}. ${distance ? `Last delivery stopped at ${distance}.` : ''}`}>
    <div className={`ramp-shape height-${height}`} aria-hidden="true"/><span className="ramp-palm" aria-hidden="true">🌴</span><div className="delivery-track"><div className="target-flag" style={{ left: `${c.target / 12 * 100}%` }}><Icon name="flag"/><strong>{c.target}</strong></div><div className="parcel-cart" style={{ left: `${distance / 12 * 100}%` }} aria-hidden="true">▣<span>● ●</span></div><div className="distance-marks">{Array.from({ length: 7 }, (_, i) => <span key={i}>{i * 2}</span>)}</div></div><span className="surface-label">{rough ? 'Rough track' : 'Smooth track'}</span></div>
    <div className="experiment-controls"><fieldset><legend>Ramp height {c.fixedHeight ? '· fixed' : ''}</legend><div className="segmented">{levels.map(l => <button key={l.value} aria-pressed={height === l.value} disabled={solved || !!c.fixedHeight} onClick={() => change(() => setHeight(l.value))}>{l.height}</button>)}</div></fieldset><fieldset><legend>Push {c.fixedPush ? '· fixed' : ''}</legend><div className="segmented">{levels.map(l => <button key={l.value} aria-pressed={push === l.value} disabled={solved || !!c.fixedPush} onClick={() => change(() => setPush(l.value))}>{l.push}</button>)}</div></fieldset>
      {c.variable === 'both' && <fieldset><legend>Track surface</legend><div className="segmented"><button disabled={solved} aria-pressed={!rough} onClick={() => change(() => setRough(false))}>Smooth</button><button disabled={solved} aria-pressed={rough} onClick={() => change(() => setRough(true))}>Rough</button></div></fieldset>}
    </div><fieldset className="prediction"><legend>My prediction: the parcel will stop…</legend><div className="segmented">{['before', 'at', 'beyond'].map(p => <button disabled={solved || !changed} key={p} aria-pressed={prediction === p} onClick={() => setPrediction(p)}>{p === 'before' ? 'Before the flag' : p === 'at' ? 'At the flag' : 'Past the flag'}</button>)}</div></fieldset>
    <div className="activity-toolbar"><p className="small-note">Change one thing. Notice what happens.</p><button className="primary-button" disabled={solved || !prediction || !changed} onClick={test}>Test delivery<Icon name="arrow"/></button></div>
    {runs.length > 0 && <div className="experiment-log" aria-label="Your experiment notes"><strong>My tests</strong><ol>{runs.slice(-4).map((run, i) => <li key={i}><span>{levels[run.height - 1].height} ramp · {levels[run.push - 1].push.toLowerCase()} push · {run.rough ? 'rough' : 'smooth'}</span><span>Predicted {run.prediction} · stopped at <b>{run.distance}</b>{predictionFor(run.distance, c.target) === run.prediction ? ' ✓' : ''}</span></li>)}</ol></div>}
  </div>
}

const arrow: Record<Direction, string> = { up: '↑', right: '→', down: '↓', left: '←' }
export function RouteActivity({ challenge: c, solved, onTry, onEdit }: ActivityProps<RouteChallenge>) {
  const [steps, setSteps] = useState<Direction[]>([])
  const [played, setPlayed] = useState(false)
  const route = traceRoute(c, steps)
  const position = played ? route.cells[route.cells.length - 1] : c.start
  const edit = (next: Direction[]) => { setSteps(next); setPlayed(false); onEdit() }
  return <div className="route-activity"><div className="route-workspace"><div className="path-board" role="img" aria-label={`Island grid, ${c.size} by ${c.size}. Pip starts at row ${Math.floor(c.start / c.size) + 1}, column ${c.start % c.size + 1}. Tent at row ${Math.floor(c.goal / c.size) + 1}, column ${c.goal % c.size + 1}.${c.waypoint !== undefined ? ` Lantern at row ${Math.floor(c.waypoint / c.size) + 1}, column ${c.waypoint % c.size + 1}. Rocks at ${c.rocks.map(rock => `row ${Math.floor(rock / c.size) + 1} column ${rock % c.size + 1}`).join('; ')}.` : ''}`}>
      {Array.from({ length: c.size * c.size }, (_, i) => <span key={i} className={`path-cell ${c.rocks.includes(i) ? 'rock-cell' : ''} ${played && route.cells.includes(i) ? 'walked-cell' : ''}`} aria-hidden="true">{position === i ? <Panda/> : i === c.goal ? '⛺' : i === c.waypoint ? '🏮' : c.rocks.includes(i) ? '🪨' : i === c.start ? <span className="start-dot"/> : <span className="grass-dot">·</span>}</span>)}
    </div><div className="direction-panel"><span className="tiny-label">ADD A STEP</span><div className="direction-pad">{(['up', 'left', 'down', 'right'] as Direction[]).map(d => <button className={`direction-button dir-${d}`} disabled={solved || steps.length >= c.maxSteps} key={d} onClick={() => edit([...steps, d])} aria-label={`Add ${d} step`}>{arrow[d]}</button>)}</div><p>Arrows follow the map.</p><p><b>{steps.length}</b> / {c.maxSteps} steps</p></div></div>
    <div className="program" role="group" aria-label="Planned directions">{steps.length ? steps.map((d, i) => <span className="program-step" key={i} aria-label={`${i + 1}: ${d}`}>{arrow[d]}</span>) : <span className="small-note">Your plan starts here. Tap an arrow.</span>}</div>
    <div className="activity-toolbar"><div className="inline-actions"><button className="text-button" disabled={solved || !steps.length} onClick={() => edit(steps.slice(0, -1))}><Icon name="undo"/>Undo</button><button className="text-button" disabled={solved || !steps.length} onClick={() => edit([])}>Clear</button></div><button className="primary-button" disabled={solved || !steps.length} onClick={() => { setPlayed(true); onTry(route.success, route.error) }}>Try route<Icon name="arrow"/></button></div>
  </div>
}
