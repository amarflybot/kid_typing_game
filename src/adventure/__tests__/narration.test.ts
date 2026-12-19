import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useNarration } from '../useNarration'

class Utterance {
  text: string
  voice: SpeechSynthesisVoice | null = null
  lang = ''
  rate = 1
  onstart: (() => void) | null = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(text: string) { this.text = text }
}
const english = {lang:'en-GB',name:'English'} as SpeechSynthesisVoice
const hindi = {lang:'hi-IN',name:'Hindi'} as SpeechSynthesisVoice
let voices: SpeechSynthesisVoice[] = []
let spoken: Utterance | undefined
const cancel = vi.fn()

describe('replayable English and optional Hindi narration',()=>{
  beforeEach(()=>{
    voices=[english,hindi]
    spoken=undefined
    vi.stubGlobal('SpeechSynthesisUtterance',Utterance)
    vi.stubGlobal('speechSynthesis',{getVoices:()=>voices,cancel,speak:(u:Utterance)=>{spoken=u},addEventListener:vi.fn(),removeEventListener:vi.fn()})
    cancel.mockClear()
  })
  afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals()})
  it('chooses the right language, cancels earlier playback and ignores stale completion events',()=>{
    const {result}=renderHook(()=>useNarration())
    act(()=>result.current.speak('Pack fourteen supplies.'))
    expect(spoken?.voice).toBe(english)
    expect(result.current.speaking).toBe(true)
    const old=spoken
    act(()=>result.current.speak('चीज़ें पैक करो।','hi'))
    expect(spoken?.voice).toBe(hindi)
    expect(cancel).toHaveBeenCalledTimes(2)
    act(()=>old?.onend?.())
    expect(result.current.speaking).toBe(true)
    act(()=>result.current.stop())
    expect(result.current.speaking).toBe(false)
  })
  it('keeps visible guidance when a language voice is missing, and retries a newly available voice',()=>{
    voices=[english]
    const {result}=renderHook(()=>useNarration())
    act(()=>result.current.speak('मदद','hi'))
    expect(result.current.message).toMatch(/No Hindi voice/)
    expect(result.current.speaking).toBe(false)
    voices=[english,hindi]
    act(()=>result.current.speak('मदद','hi'))
    expect(spoken?.lang).toBe('hi-IN')
    expect(result.current.message).toBe('')
  })
  it('handles speech errors, voices still loading, and a browser that never starts playback',()=>{
    vi.useFakeTimers()
    const {result}=renderHook(()=>useNarration())
    voices=[]
    act(()=>result.current.speak('Help'))
    expect(result.current.message).toMatch(/No English voice/)
    voices=[english]
    act(()=>result.current.speak('Help'))
    act(()=>spoken?.onerror?.())
    expect(result.current.message).toMatch(/could not play/)
    act(()=>result.current.speak('Help'))
    act(()=>{vi.advanceTimersByTime(5000)})
    expect(result.current.speaking).toBe(false)
    expect(result.current.message).toMatch(/Sound did not start/)
  })
})
