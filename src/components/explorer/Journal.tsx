import { useState } from 'react'
import { AREAS, SKILLS, type AreaId, type Trail } from '../../adventure/content'
import { avatars, independent, suggestedTrail, type Family, type Profile } from '../../adventure/progress'
import { Icon, Panda } from './Icon'

export function Passport({ profile, onPlay }: { profile: Profile; onPlay: (area: AreaId, trail: Trail) => void }) {
  return <main id="main" className="journal-page"><div className="page-intro"><div><p className="tiny-label">LITTLE TRAIL FIELD JOURNAL</p><h1 tabIndex={-1}>{profile.name}’s discoveries</h1><p>A place for the things you try, test and figure out.</p></div><Icon name="journal" size={54}/></div>
    <div className="passport-banner"><Panda/><div><h2>{profile.expeditions.length ? 'Look at all that exploring.' : 'A fresh page. A whole island.'}</h2><p>{profile.expeditions.length ? 'Your next discovery is waiting. Pick a place to return to.' : 'Finish your first three-stop expedition to put a stamp in your journal.'}</p></div><span className="journal-total">{profile.expeditions.length}<small>EXPEDITIONS</small></span></div>
    <div className="passport-grid">{AREAS.map(area => {
      const completed = profile.expeditions.filter(e => e.area === area.id).length
      return <section className={`passport-place area-${area.id}`} key={area.id}><div className={`place-stamp ${completed ? 'earned' : ''}`}><Icon name={area.id === 'math' ? 'cargo' : area.id} size={40}/>{completed > 0 && <span>EXPLORED</span>}</div><p className="tiny-label">{area.subject}</p><h2>{area.name}</h2><p>{completed ? `${completed} ${completed === 1 ? 'expedition' : 'expeditions'} in your journal` : 'Your first stamp is waiting'}</p><button className="secondary-button" onClick={() => onPlay(area.id, profile.trails[area.id])}>{completed ? 'Explore again' : 'Let’s explore'}<Icon name="arrow" size={18}/></button></section>
    })}</div><p className="journal-footnote">Curiosity counts. There’s no race to fill these pages.</p>
  </main>
}

interface ParentProps { family: Family; profile: Profile; onSwitch: (id: string) => void; onAdd: (name: string, avatar: string) => void; onRename: (name: string) => void; onReset: () => void; onTrail: (area: AreaId, trail: Trail) => void; onPlay: (area: AreaId, trail: Trail) => void }
export function ParentView({ family, profile, onSwitch, onAdd, onRename, onReset, onTrail, onPlay }: ParentProps) {
  const [name, setName] = useState(profile.name)
  const [newName, setNewName] = useState('')
  const [avatar, setAvatar] = useState(avatars[1])
  const [confirmReset, setConfirmReset] = useState(false)
  const [notice, setNotice] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const observations = profile.observations
  const solo = observations.filter(independent).length
  return <main id="main" className="parent-page"><div className="page-intro"><div><p className="tiny-label">FOR THE GROWN-UPS</p><h1 tabIndex={-1}>Small steps, made visible.</h1><p>Notice what your explorer tries, and where a little help is useful.</p></div><Icon name="people" size={44}/></div>
    <section className="family-settings" aria-label="Local explorer profiles"><div className="section-heading"><div><h2>Your explorers</h2><p>Separate journals, on this device.</p></div><button className="secondary-button" onClick={() => setShowAdd(!showAdd)} aria-expanded={showAdd}><Icon name={showAdd ? 'close' : 'plus'}/>{showAdd ? 'Close' : 'Add explorer'}</button></div><div className="profile-choices">{family.profiles.map(p => <button key={p.id} aria-pressed={p.id === profile.id} onClick={() => onSwitch(p.id)}><span aria-hidden="true">{p.avatar}</span>{p.name}{p.id === profile.id && <Icon name="check" size={18}/>}</button>)}</div>
      {showAdd && <form className="profile-form" onSubmit={e => { e.preventDefault(); if (!newName.trim()) return; onAdd(newName, avatar); setShowAdd(false) }}><label>Explorer’s nickname<input value={newName} onChange={e => setNewName(e.target.value)} maxLength={24} required placeholder="A name or nickname" autoComplete="off"/></label><fieldset><legend>Choose a trail buddy</legend><div className="avatar-options">{avatars.map(a => <button type="button" key={a} aria-label={`Choose ${a} avatar`} aria-pressed={avatar === a} onClick={() => setAvatar(a)}>{a}</button>)}</div></fieldset><button className="primary-button" type="submit">Create local profile<Icon name="check"/></button></form>}
      <form className="rename-form" onSubmit={e => { e.preventDefault(); if (!name.trim()) return; onRename(name); setNotice('Nickname saved on this device.') }}><label htmlFor="profile-name">Nickname</label><input id="profile-name" value={name} maxLength={24} required onChange={e => setName(e.target.value)} autoComplete="off"/><button className="secondary-button" type="submit">Save name</button></form>{notice && <p role="status" className="small-note">{notice}</p>}
    </section>
    <div className="journal-stats"><div><strong>{profile.expeditions.length}</strong><span>finished expeditions</span></div><div><strong>{observations.length}</strong><span>completed challenges</span></div><div><strong>{solo}</strong><span>first try, without a hint</span></div><div><strong>{observations.length - solo}</strong><span>completed with support</span></div></div>
    <p className="evidence-note">These are practice observations, not a score of ability. “With support” means a hint or more than one try. In science, extra tests are valuable exploration. A first-try delivery is not evidence of scientific understanding.</p>
    {!observations.length && <div className="empty-journal"><Icon name="journal" size={35}/><div><h2>A fresh journal</h2><p>Complete a challenge to see what was practised here. No assessment is needed to start.</p></div><button className="primary-button" onClick={() => onPlay('math', profile.trails.math)}>Try Cargo Cove<Icon name="arrow"/></button></div>}
    <div className="parent-progress-grid">{AREAS.map(area => {
      const trail = profile.trails[area.id]
      const next = suggestedTrail(profile, area.id)
      const recorded = observations.filter(o => o.area === area.id)
      return <section key={area.id} className={`skill-journal area-${area.id}`}><div className="skill-heading"><span className="destination-icon"><Icon name={area.id === 'math' ? 'cargo' : area.id}/></span><div><p className="tiny-label">{area.subject}</p><h2>{area.name}</h2></div></div><label htmlFor={`parent-trail-${area.id}`}>Current trail</label><select id={`parent-trail-${area.id}`} value={trail} onChange={e => onTrail(area.id, Number(e.target.value) as Trail)}>{area.trails.map((title, i) => <option key={title} value={i}>{i + 1}. {title}</option>)}</select>
        <table><caption className="sr-only">{area.name}, Trail {trail + 1} practice observations</caption><thead><tr><th scope="col">Practised skill</th><th scope="col">First try</th><th scope="col">With help</th></tr></thead><tbody>{area.skills[trail].map(skill => {
          const seen = recorded.filter(o => o.trail === trail && o.skill === skill)
          return <tr key={skill}><th scope="row">{SKILLS[skill]}</th><td>{seen.length ? seen.filter(independent).length : '—'}</td><td>{seen.length ? seen.filter(o => !independent(o)).length : '—'}</td></tr>
        })}</tbody></table><p className="practice-suggestion">{next > trail ? `Try Trail ${next + 1} together. Each skill here has at least two completions on the first try without a hint.` : recorded.some(o => o.trail === trail && !independent(o)) ? 'Try this trail together. Ask your child to show how they worked it out. Revisit the hints when useful.' : recorded.some(o => o.trail === trail) ? 'Try another expedition and talk about the different ways to solve it.' : 'No observations on this trail yet. All trails are open; choose a comfortable starting point.'}</p><button className="text-button" onClick={() => onPlay(area.id, next)}>Explore {next > trail ? `Trail ${next + 1}` : 'this trail'}<Icon name="arrow" size={18}/></button>
      </section>
    })}</div>
    <section className="local-data"><div><Icon name="journal"/><h2>A journal that stays here</h2></div><p>Profiles and new expedition progress are saved in this browser. There is no account, cloud sync, advertising or tracking. Clearing browser data removes the journals. Earlier practice scores are kept in their original storage and are separate from these observations.</p><details><summary>How trail suggestions work</summary><p>Each subject has its own selected trail. A suggestion appears after at least two first-try completions without hints for each skill on the current trail. You choose whether to move on. This simple practice rule has not been validated as an assessment. Reading currently covers CVC words and consonant digraphs; it is an early foundation, not a complete curriculum through age nine.</p><p>Reading audio uses available device voices for whole words. It does not teach isolated phoneme pronunciation. Children beginning to decode may need an adult to model sounds and blending. The ramp is a consistent illustrative model, not a physical measurement.</p></details>
      {confirmReset ? <div className="reset-confirm" role="group" aria-label="Confirm journal reset"><p>Clear {profile.name}’s new expedition journal? Other explorers and earlier practice scores will be kept.</p><button className="danger-button" onClick={() => { onReset(); setConfirmReset(false); setNotice('This explorer’s expedition journal is now empty.') }}>Yes, clear this journal</button><button className="secondary-button" onClick={() => setConfirmReset(false)}>Keep exploring</button></div> : <button className="text-button reset-link" onClick={() => setConfirmReset(true)}>Clear {profile.name}’s expedition journal…</button>}
    </section>
  </main>
}
