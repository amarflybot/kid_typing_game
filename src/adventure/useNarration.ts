import { useCallback, useEffect, useRef, useState } from 'react'

export type SpeechLanguage = 'en' | 'hi'
export interface Narration { speak: (text: string, language?: SpeechLanguage) => void; stop: () => void; speaking: boolean; message: string }

export function useNarration(): Narration {
  const [speaking, setSpeaking] = useState(false)
  const [message, setMessage] = useState('')
  const token = useRef(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const stop = useCallback(() => {
    token.current += 1
    clearTimeout(timer.current)
    window.speechSynthesis?.cancel()
    utteranceRef.current = null
    setSpeaking(false)
    setMessage('')
  }, [])

  useEffect(() => {
    // Voice lists often arrive after the page is ready. Read the live list on every play.
    const discover = () => window.speechSynthesis?.getVoices()
    discover()
    window.speechSynthesis?.addEventListener('voiceschanged', discover)
    return () => {
      token.current += 1
      clearTimeout(timer.current)
      window.speechSynthesis?.cancel()
      window.speechSynthesis?.removeEventListener('voiceschanged', discover)
    }
  }, [])

  const speak = useCallback((text: string, language: SpeechLanguage = 'en') => {
    stop()
    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance === 'undefined') {
      setMessage('Sound is unavailable here. You can use the words and pictures, or ask a grown-up to read with you.')
      return
    }
    const voice = window.speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(language === 'hi' ? 'hi' : 'en'))
    if (!voice) {
      setMessage(language === 'hi' ? 'No Hindi voice is ready on this device. Hindi help is written below. You can try again.' : 'No English voice is ready on this device. Try again, or read together using the pictures.')
      return
    }
    const currentToken = token.current
    const utterance = new SpeechSynthesisUtterance(text)
    utteranceRef.current = utterance
    utterance.voice = voice
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-GB'
    utterance.rate = language === 'hi' ? 0.85 : 0.8
    utterance.onstart = () => { if (token.current === currentToken) clearTimeout(timer.current) }
    utterance.onend = () => { if (token.current === currentToken) { clearTimeout(timer.current); setSpeaking(false); utteranceRef.current = null } }
    utterance.onerror = () => {
      if (token.current !== currentToken) return
      clearTimeout(timer.current)
      setSpeaking(false)
      setMessage('That sound could not play. Try again, or use the words and pictures.')
    }
    setSpeaking(true)
    timer.current = setTimeout(() => {
      if (token.current !== currentToken) return
      token.current += 1
      window.speechSynthesis.cancel()
      setSpeaking(false)
      setMessage('Sound did not start. Try again, or read together using the pictures.')
    }, 5000)
    try { window.speechSynthesis.speak(utterance) } catch { stop(); setMessage('Sound could not play. You can still use the words and pictures.') }
  }, [stop])
  return { speak, stop, speaking, message }
}
