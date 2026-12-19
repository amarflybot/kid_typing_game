import type { CSSProperties, ReactNode } from 'react'

export type IconName = 'compass' | 'map' | 'journal' | 'people' | 'sound' | 'stop' | 'arrow' | 'back' | 'hint' | 'check' | 'close' | 'cargo' | 'reading' | 'science' | 'logic' | 'undo' | 'plus' | 'minus' | 'flag'
const paths: Record<IconName, ReactNode> = {
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2"/></>,
  map: <><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/><path d="m6 10 1 1m4-1 2 2m4-3 1-1"/></>,
  journal: <><path d="M6 3h14v18H6a3 3 0 0 1 0-6h14M6 3a3 3 0 0 0-3 3v12m5-10h8m-8 4h5"/></>,
  people: <><circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M17 4a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v3"/></>,
  sound: <><path d="m11 4-5 4H2v8h4l5 4V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></>,
  stop: <rect x="5" y="5" width="14" height="14" rx="2"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  hint: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9l-1-2Z"/><path d="M12 1v1M2 8h1m18 0h1M4 2l1 1m14-1-1 1"/></>,
  check: <path d="m5 12 5 5L20 6"/>, close: <path d="m6 6 12 12M6 18 18 6"/>,
  cargo: <><path d="m3 7 9-4 9 4v13H3V7Zm0 0h18M9 7v7l3-2 3 2V7M7 17h3"/></>,
  reading: <><path d="M3 4h6a4 4 0 0 1 3 2 4 4 0 0 1 3-2h6v15h-6a4 4 0 0 0-3 2 4 4 0 0 0-3-2H3V4Zm9 2v15"/></>,
  science: <><path d="M9 3h6m-5 0v6l-7 11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1L14 9V3M7 15h10"/><circle cx="11" cy="17" r=".5"/><circle cx="14" cy="19" r=".5"/></>,
  logic: <><path d="M4 4h6v6H4V4Zm10 10h6v6h-6v-6ZM14 4h3a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h3"/></>,
  undo: <><path d="M3 10h12a6 6 0 0 1 0 12M3 10l6-6M3 10l6 6"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>,
  flag: <><path d="M5 22V3m0 0c5-5 9 5 14 0v11c-5 5-9-5-14 0"/></>,
}
export function Icon({ name, size = 22, className = '', style }: { name: IconName; size?: number; className?: string; style?: CSSProperties }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} style={style}>{paths[name]}</svg>
}

export function Panda({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <path d="M19 38C-1 1 29 4 39 20m23 0C79-2 105 4 83 40" fill="#a94c32" stroke="#773928" strokeWidth="3"/>
    <path d="M22 26C14 9 26 15 30 21m40 0c13-16 18-6 10 9" stroke="#ffe6c9" strokeWidth="9"/>
    <path d="M12 52C12 6 87 9 89 51c4 28-19 41-39 41S7 78 12 52" fill="#d9693f"/>
    <path d="M15 50c12-1 23-19 27-15 10 8 1 15 8 21 10-8-1-15 11-22 7 4 12 15 26 16 6 22-13 40-37 39-23 0-41-15-35-39" fill="#fff1d9"/>
    <path d="m22 57 13-9 5 16-10 9m47-16-13-9-5 16 10 9" fill="#603d32"/>
    <circle cx="34" cy="57" r="3" fill="#fff9ee"/><circle cx="66" cy="57" r="3" fill="#fff9ee"/>
    <path d="M44 71q6-6 12 0l-6 6-6-6Z" fill="#392f2b"/><path d="M41 79q9 9 18 0" stroke="#392f2b" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="m30 87 20 6 20-6-7 13H38l-8-13Z" fill="#23776d"/>
  </svg>
}
