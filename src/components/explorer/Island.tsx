import { useState } from 'react'
import { AREAS, type AreaId, type Trail } from '../../adventure/content'
import { suggestedTrail, type Profile } from '../../adventure/progress'
import type { Narration } from '../../adventure/useNarration'
import { BASE_URL } from '../../utils/baseUrl'
import { Guidance } from './Guidance'
import { Icon } from './Icon'

export function Island({ profile, onStart, hindi, onHindi, narration }: { profile: Profile; onStart: (area: AreaId, trail: Trail) => void; hindi: boolean; onHindi: () => void; narration: Narration }) {
  const [selected, setSelected] = useState<AreaId>('math')
  const [trailChoice, setTrailChoice] = useState<Trail | null>(null)
  const area = AREAS.find(a => a.id === selected)!
  const trail = trailChoice ?? profile.trails[selected]
  const suggestion = suggestedTrail(profile, selected)
  const visited = new Set(profile.expeditions.map(e => e.area)).size
  const choose = (id: AreaId) => { narration.stop(); setSelected(id); setTrailChoice(null) }
  return <main id="main" className="island-page">
    <div className="page-intro"><div><p className="tiny-label">YOUR NEXT LITTLE DISCOVERY</p><h1 tabIndex={-1}>Hello, {profile.name}<span className="greeting-sun" aria-hidden="true">☀</span></h1><p>Where will your curiosity take you?</p></div><div className="expedition-counter"><Icon name="flag" size={23}/><span><strong>{profile.expeditions.length}</strong> expeditions explored</span></div></div>
    <div className="island-layout"><section className="interactive-map" aria-label="Choose an island adventure">
      <img src={`${BASE_URL}art/little-trail-island.png`} width="1536" height="1024" alt="Pip the red panda holds a map on a tropical island, between a cargo dock, lantern grove, parcel ramp and garden trail." fetchPriority="high"/>
      <span className="map-caption">THE CURIOSITY ISLES</span><Icon name="compass" className="map-compass" size={45}/>
      {AREAS.map(a => <button key={a.id} className={`map-pin pin-${a.id} ${selected === a.id ? 'pin-selected' : ''}`} aria-pressed={selected === a.id} aria-label={`Explore ${a.name}, ${a.subject}`} onClick={() => choose(a.id)}><span className={`map-pin-icon ${a.color}`}><Icon name={a.id === 'math' ? 'cargo' : a.id}/></span><span>{a.name}<small>{a.subject}</small></span>{profile.expeditions.some(e => e.area === a.id) && <Icon name="check" size={16}/>}</button>)}
      <span className="map-note">A whole island of “I wonder…”</span>
    </section>
    <aside className={`adventure-ticket area-${selected}`} aria-label="Selected adventure"><span className="ticket-kicker"><span className="live-dot"/>LET’S EXPLORE</span><div className="ticket-icon"><Icon name={selected === 'math' ? 'cargo' : selected} size={34}/></div><p className="tiny-label">{area.subject}</p><h2>{area.name}</h2><p className="ticket-description">{area.description}</p><div className="ticket-rule"/><label className="trail-label" htmlFor="trail-choice">Choose your trail</label><select id="trail-choice" value={trail} onChange={e => setTrailChoice(Number(e.target.value) as Trail)}>{area.trails.map((name, i) => <option key={name} value={i}>Trail {i + 1} · {name}</option>)}</select><p className="trail-note">All trails are open. Start where it feels right.</p>{suggestion > profile.trails[selected] && <p className="next-trail-note">You’ve practised this trail. Ready to try Trail {suggestion + 1}?</p>}<button className="primary-button start-button" onClick={() => onStart(selected, trail)}>{area.verb}<Icon name="arrow"/></button><div className="ticket-footer"><span>3 little stops</span><span>Go at your pace</span></div></aside></div>
    <div className="island-bottom"><Guidance english="I’m Pip! Pick a place on the map, then tap the big button to start. We can figure things out together." hindiText="मैं पिप हूँ! नक्शे पर कोई जगह चुनो, फिर शुरू करने के लिए बड़ा बटन दबाओ। हम साथ में सीखेंगे।" hindi={hindi} onHindi={onHindi} narration={narration}/><section className="field-journal-teaser"><div><Icon name="journal"/><span className="tiny-label">YOUR EXPLORER PASSPORT</span></div><p>{visited ? `${visited} of 4 places explored. There’s always something new to notice.` : 'Every adventure starts with a little curiosity.'}</p><div className="passport-stamps" aria-label={`${visited} of 4 destinations explored`}>{AREAS.map(a => <span key={a.id} className={profile.expeditions.some(e => e.area === a.id) ? 'stamped' : ''} title={a.name}><Icon name={a.id === 'math' ? 'cargo' : a.id}/></span>)}</div></section></div>
  </main>
}
