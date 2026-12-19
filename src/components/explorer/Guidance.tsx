import type { Narration } from '../../adventure/useNarration'
import { Icon, Panda } from './Icon'

interface GuidanceProps { english: string; hindiText: string; hindi: boolean; onHindi: () => void; narration: Narration; hint?: string; hindiHint?: string; showHint?: boolean; onHint?: () => void }
export function Guidance({ english, hindiText, hindi, onHindi, narration, hint, hindiHint, showHint, onHint }: GuidanceProps) {
  return <section className="guidance" aria-label="Pip’s guidance">
    <div className="guide-top"><Panda className="guide-face"/><div><span className="tiny-label">PIP’S FIELD NOTES</span><p>{english}</p></div></div>
    <div className="guidance-actions">
      <button className="soft-button" onClick={() => narration.speaking ? narration.stop() : narration.speak(showHint && hint ? `${english} ${hint}` : english)}><Icon name={narration.speaking ? 'stop' : 'sound'}/>{narration.speaking ? 'Stop sound' : 'Hear it'}</button>
      <button className={`soft-button hindi-toggle ${hindi ? 'selected' : ''}`} aria-expanded={hindi} onClick={onHindi}><span aria-hidden="true">अ</span> हिन्दी मदद</button>
      {onHint && <button className="soft-button hint-button" onClick={onHint} aria-expanded={showHint}><Icon name="hint"/>A little hint</button>}
    </div>
    {showHint && <p className="hint-copy"><Icon name="hint"/>{hint}</p>}
    {hindi && <div className="hindi-help"><p lang="hi">{hindiText}{showHint && hindiHint ? ` ${hindiHint}` : ''}</p><button className="soft-button" onClick={() => narration.speak(`${hindiText} ${showHint && hindiHint ? hindiHint : ''}`, 'hi')} aria-label="Hear Hindi help"><Icon name="sound"/><span lang="hi">सुनो</span></button></div>}
    {narration.message && <p className="audio-note" role="status"><Icon name="sound"/>{narration.message}</p>}
  </section>
}
