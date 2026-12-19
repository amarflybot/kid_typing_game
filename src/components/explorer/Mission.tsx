import { useEffect, useRef, useState } from 'react'
import { AREAS, makeMission, type AreaId, type Trail } from '../../adventure/content'
import { uid, type Expedition, type Observation } from '../../adventure/progress'
import type { Narration } from '../../adventure/useNarration'
import { NumberActivity, PackActivity, RampActivity, RouteActivity, WordActivity } from './Activities'
import { Guidance } from './Guidance'
import { Icon, Panda } from './Icon'

interface Props { area: AreaId; trail: Trail; expedition: number; hindi: boolean; onHindi: () => void; narration: Narration; onObserve: (observation: Observation) => void; onComplete: (expedition: Expedition) => void; onExit: () => void; onReplay: () => void }
export function Mission({ area, trail, expedition, hindi, onHindi, narration, onObserve, onComplete, onExit, onReplay }: Props) {
  const [challenges] = useState(() => makeMission(area, trail, expedition))
  const [step, setStep] = useState(0)
  const [solved, setSolved] = useState(false)
  const [finished, setFinished] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [hint, setHint] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [results, setResults] = useState<Observation[]>([])
  const locked = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const destination = AREAS.find(a => a.id === area)!
  const challenge = challenges[step]
  const { stop } = narration

  useEffect(() => { heading.current?.focus(); return stop }, [step, finished, stop])

  const tryAnswer = (correct: boolean, message?: string) => {
    if (locked.current) return
    setAttempts(attempts + 1)
    if (correct) {
      locked.current = true
      setSolved(true)
      const observation: Observation = { id: uid(), area, skill: challenge.skill, trail, challenge: challenge.id, attempts: attempts + 1, hints: hint ? 1 : 0, at: new Date().toISOString() }
      setResults([...results, observation])
      onObserve(observation)
      setFeedback(challenge.explanation)
    } else setFeedback(message ?? 'Take another look. Change your plan and try again.')
  }
  const continueMission = () => {
    stop()
    if (step === challenges.length - 1) {
      onComplete({ id: uid(), area, trail, at: new Date().toISOString() })
      setFinished(true)
    } else {
      locked.current = false
      setStep(step + 1); setSolved(false); setAttempts(0); setHint(false); setFeedback('')
    }
  }

  if (finished) return <main id="main" className={`mission-finish area-${area}`}>
    <span className="tiny-label">A LITTLE ADVENTURE. A NEW DISCOVERY.</span><div className="expedition-stamp"><Icon name={area === 'math' ? 'cargo' : area} size={54}/><span>EXPLORED</span></div>
    <h1 ref={heading} tabIndex={-1}>Look how far you went!</h1><p>Three stops explored in {destination.name}.</p><div className="finish-panda"><Panda/></div>
    <div className="mission-memories">{results.map((r, i) => <span key={r.id}><Icon name="check"/><b>{i + 1}</b> {challenges[i].title}</span>)}</div>
    <p className="finish-note">Take a little stretch. The island will be here.</p><div className="finish-actions"><button className="primary-button" onClick={onExit}><Icon name="map"/>Back to the island</button><button className="secondary-button" onClick={onReplay}>Another expedition<Icon name="arrow"/></button></div>
  </main>

  const props = { solved, onTry: tryAnswer, onEdit: () => { if (!solved) setFeedback('') } }
  return <main id="main" className={`mission-page area-${area}`}>
    <div className="mission-topline"><button className="text-button" onClick={onExit}><Icon name="back"/>Island map</button><span className="trail-tag">Trail {trail + 1} · {destination.trails[trail]}</span></div>
    <div className="mission-heading"><div className="destination-icon"><Icon name={area === 'math' ? 'cargo' : area} size={30}/></div><div><p className="tiny-label">{destination.name} · {destination.subject}</p><h1 ref={heading} tabIndex={-1}>{challenge.title}</h1></div><div className="mission-steps" role="group" aria-label={`Stop ${step + 1} of 3`}>{challenges.map((_, i) => <span key={i} className={i < step || i === step && solved ? 'completed' : i === step ? 'current' : ''} aria-hidden="true">{i < step ? <Icon name="check" size={16}/> : i + 1}</span>)}</div></div>
    <Guidance english={challenge.instruction} hindiText={challenge.hindi} hindi={hindi} onHindi={onHindi} narration={narration} hint={challenge.hint} hindiHint={challenge.hindiHint} showHint={hint} onHint={!solved ? () => setHint(true) : undefined}/>
    <section className="activity-stage" aria-label={challenge.title} key={challenge.id}>
      {challenge.kind === 'pack' && <PackActivity challenge={challenge} {...props}/>}
      {challenge.kind === 'number' && <NumberActivity challenge={challenge} {...props}/>}
      {challenge.kind === 'word' && <WordActivity challenge={challenge} {...props} narration={narration} showWord={hint} onShowWord={() => setHint(true)}/>}
      {challenge.kind === 'ramp' && <RampActivity challenge={challenge} {...props}/>}
      {challenge.kind === 'route' && <RouteActivity challenge={challenge} {...props}/>}
    </section>
    <div className={`mission-feedback ${solved ? 'is-correct' : feedback ? 'is-retry' : ''}`}>
      <div role="status" aria-live="polite">{feedback ? <><strong><Icon name={solved ? 'check' : 'hint'}/>{solved ? 'You found it!' : area === 'science' ? 'A useful discovery' : 'Let’s try that again'}</strong><p>{feedback}</p>{hindi && !solved && <p lang="hi">{challenge.hindiHint}</p>}</> : <p>{area === 'science' ? 'Every test tells you something. You can keep exploring.' : 'Take your time. You can change your mind.'}</p>}</div>
      {feedback && <button className="icon-button" aria-label="Hear feedback" onClick={() => narration.speak(feedback)}><Icon name="sound"/></button>}
      {solved && <button className="primary-button" onClick={continueMission}>{step === 2 ? 'Finish expedition' : 'Next stop'}<Icon name="arrow"/></button>}
    </div>
  </main>
}
