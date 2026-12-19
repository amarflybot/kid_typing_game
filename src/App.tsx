import { useEffect, useRef, useState } from 'react'
import type { AreaId, Trail } from './adventure/content'
import { addExpedition, addObservation, loadFamily, newProfile, saveFamily, uid, type Family, type Profile } from './adventure/progress'
import { useNarration } from './adventure/useNarration'
import { Icon, Panda, type IconName } from './components/explorer/Icon'
import { Island } from './components/explorer/Island'
import { ParentView, Passport } from './components/explorer/Journal'
import { Mission } from './components/explorer/Mission'
import './Explorer.css'

type Page = 'island' | 'journal' | 'parents'
interface ActiveMission { id: string; area: AreaId; trail: Trail; expedition: number }
const navigation: { id: Page; title: string; icon: IconName }[] = [{ id: 'island', title: 'Island map', icon: 'map' }, { id: 'journal', title: 'My journal', icon: 'journal' }, { id: 'parents', title: 'Grown-ups', icon: 'people' }]

function App() {
  const [initial] = useState(() => { const result = loadFamily(); return { ...result, stored: saveFamily(result.family) } })
  const [family, setFamily] = useState(initial.family)
  const [page, setPage] = useState<Page>('island')
  const [mission, setMission] = useState<ActiveMission | null>(null)
  const [stored, setStored] = useState(initial.stored)
  const narration = useNarration()
  const familyRef = useRef(family)
  const main = useRef<HTMLDivElement>(null)
  const profile = family.profiles.find(p => p.id === family.active) ?? family.profiles[0]

  useEffect(() => {
    window.scrollTo?.({ top: 0, behavior: 'instant' })
    if (!mission) main.current?.querySelector<HTMLElement>('h1')?.focus()
  }, [page, mission, family.active])

  const commit = (update: (current: Family) => Family) => {
    const next = update(familyRef.current)
    familyRef.current = next
    setFamily(next)
    setStored(saveFamily(next))
  }
  const changeProfile = (update: (current: Profile) => Profile) => commit(current => ({ ...current, profiles: current.profiles.map(p => p.id === current.active ? update(p) : p) }))
  const navigate = (next: Page) => { narration.stop(); setMission(null); setPage(next) }
  const start = (area: AreaId, trail: Trail) => {
    narration.stop()
    changeProfile(current => ({ ...current, trails: { ...current.trails, [area]: trail } }))
    setMission({ id: uid(), area, trail, expedition: profile.expeditions.filter(e => e.area === area && e.trail === trail).length })
  }
  const switchProfile = (id: string) => { narration.stop(); setMission(null); commit(current => ({ ...current, active: id })) }
  const onHindi = () => { narration.stop(); commit(current => ({ ...current, hindi: !current.hindi })) }

  return <div className="explorer-app"><a className="skip-link" href="#main">Skip to adventure</a>
    <aside className="app-rail"><button className="brand" onClick={() => navigate('island')} aria-label="Little Trail, island home"><span className="brand-mark"><Panda/></span><span>little<span className="brand-trail">trail<span className="brand-dot">●</span></span></span></button><p className="brand-tagline">BIG LITTLE DISCOVERIES</p><nav aria-label="Main navigation">{navigation.map(item => <button key={item.id} aria-label={item.title} className={page === item.id && !mission ? 'nav-active' : ''} onClick={() => navigate(item.id)} aria-current={page === item.id && !mission ? 'page' : undefined}><Icon name={item.icon}/><span>{item.title}</span>{item.id === 'island' && <span className="nav-dot"/>}</button>)}</nav><div className="rail-bottom"><Icon name="compass" size={44}/><p>A little curious.<br/><strong>A little further.</strong></p><span>MADE FOR LITTLE EXPLORERS</span></div></aside>
    <div className="app-body"><header className="topbar"><button className="compact-brand" onClick={() => navigate('island')} aria-label="Little Trail, island home"><Panda/><span>little trail<span>●</span></span></button><div className="world-label"><Icon name="compass" size={18}/><span>The curiosity isles</span><span className="world-label-divider">/</span><small>EXPLORE · PLAY · GROW</small></div><div className="topbar-actions">{narration.speaking && <button className="icon-button stop-global" aria-label="Stop all narration" onClick={narration.stop}><Icon name="stop"/></button>}<label className="profile-switch"><span className="profile-avatar" aria-hidden="true">{profile.avatar}</span><select aria-label="Active explorer" value={profile.id} onChange={e => switchProfile(e.target.value)}>{family.profiles.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label></div></header>
      <div className="mobile-nav"><nav aria-label="Compact navigation">{navigation.map(item => <button key={item.id} aria-current={page === item.id && !mission ? 'page' : undefined} onClick={() => navigate(item.id)}><Icon name={item.icon} size={19}/>{item.title}</button>)}</nav></div>
      <div className="content-wrap" ref={main}>{!stored && <p className="storage-notice" role="status">Your browser couldn’t save this journal. You can keep playing in this session. A grown-up can check browser storage settings.</p>}{initial.recovered && <p className="storage-notice">Some saved journal data could not be read. Valid entries were kept where possible; you can keep exploring.</p>}
        {mission ? <Mission key={mission.id} {...mission} hindi={family.hindi} onHindi={onHindi} narration={narration} onObserve={observation => changeProfile(current => addObservation(current, observation))} onComplete={expedition => changeProfile(current => addExpedition(current, expedition))} onExit={() => navigate('island')} onReplay={() => start(mission.area, mission.trail)}/> : page === 'island' ? <Island key={profile.id} profile={profile} onStart={start} hindi={family.hindi} onHindi={onHindi} narration={narration}/> : page === 'journal' ? <Passport profile={profile} onPlay={start}/> : <ParentView key={profile.id} family={family} profile={profile} onSwitch={switchProfile} onAdd={(name, avatar) => { const p = newProfile(name, avatar); commit(current => ({ ...current, active: p.id, profiles: [...current.profiles, p] })) }} onRename={name => changeProfile(current => ({ ...current, name: name.trim().slice(0, 24) }))} onReset={() => changeProfile(current => ({ ...newProfile(current.name, current.avatar), id: current.id }))} onTrail={(area, trail) => changeProfile(current => ({ ...current, trails: { ...current.trails, [area]: trail } }))} onPlay={start}/>}
      </div><footer className="app-footer"><span><span className="footer-leaf" aria-hidden="true">✳</span> Little steps. Wonderful places.</span><span>Play at your own pace.</span></footer>
    </div>
  </div>
}
export default App
