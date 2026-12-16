'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './PortfolioIntro.module.css'

const name = 'Md Meraj Alam'
const sessionKey = 'meraj-portfolio-intro-v3'
const letterTimes = [480, 572, 645, 736, 815, 892, 990, 1064, 1135, 1250, 1324, 1420, 1510]
const transferAt = 1940
const transferMs = 640

export default function PortfolioIntro() {
  const [preview, setPreview] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [letters, setLetters] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [run, setRun] = useState(0)
  const started = useRef(false)
  const wordmark = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const replay = process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).get('intro') === 'preview'
    setPreview(replay && !reducedMotion.matches)
    if (reducedMotion.matches || document.hidden || window.scrollY > 16) return

    try {
      if (!replay && !started.current && sessionStorage.getItem(sessionKey)) return
      if (!replay) sessionStorage.setItem(sessionKey, '1')
    } catch {
      if (!replay) return
    }

    started.current = true
    setLetters(0)
    setLeaving(false)
    setPlaying(true)
  }, [run])

  useEffect(() => {
    if (!playing) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dismiss = () => setPlaying(false)
    const timers = letterTimes.map((ms, i) => window.setTimeout(() => setLetters(i + 1), ms))
    let transfer: Animation | undefined
    let destination: HTMLElement | null = null
    let previousVisibility = ''

    timers.push(window.setTimeout(() => {
      setLeaving(true)
      const from = wordmark.current
      const to = document.querySelector<HTMLElement>('[data-intro-name]')
      if (!from || !to || typeof from.animate !== 'function') return
      const a = from.getBoundingClientRect()
      const b = to.getBoundingClientRect()
      if (!a.width || !a.height || !b.width || !b.height) return
      destination = to
      previousVisibility = to.style.visibility
      to.style.visibility = 'hidden'
      transfer = from.animate([
        { transform: 'none', color: '#faf9f7' },
        { color: '#faf9f7', offset: 0.38 },
        { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width}, ${b.height / a.height})`, color: getComputedStyle(to).color },
      ], { duration: transferMs, easing: 'cubic-bezier(.77,0,.23,1)', fill: 'forwards' })
    }, transferAt))
    timers.push(window.setTimeout(dismiss, transferAt + transferMs + 40))

    window.addEventListener('keydown', dismiss, { once: true })
    window.addEventListener('resize', dismiss, { once: true })
    motion.addEventListener('change', dismiss)
    return () => {
      for (const timer of timers) window.clearTimeout(timer)
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('resize', dismiss)
      motion.removeEventListener('change', dismiss)
      transfer?.cancel()
      if (destination) destination.style.visibility = previousVisibility
    }
  }, [playing])

  if (!playing) return preview ? (
    <button className={styles.replay} type="button" onClick={() => {
      if (window.scrollY > 16) window.scrollTo(0, 0)
      setRun(value => value + 1)
    }}>
      Replay intro
    </button>
  ) : null

  return (
    <button
      type="button"
      aria-label="Skip portfolio intro"
      className={styles.intro}
      data-leaving={leaving || undefined}
      onClick={() => setPlaying(false)}
    >
      <span className={styles.cover} aria-hidden="true" />
      <span className={styles.wordmark} aria-hidden="true">
        <span className={styles.greeting}><span className={styles.wave}>👋</span> Hi, I’m</span>
        <span className={styles.line}>
          <span className={styles.reserve}>{name}</span>
          <span className={styles.typed}>
            <span ref={wordmark} className={styles.name} data-intro-typed>{name.slice(0, letters)}</span>
            {!leaving && <span className={styles.caret} />}
          </span>
        </span>
      </span>
      <span className={styles.skip} aria-hidden="true">Tap or press any key to skip</span>
    </button>
  )
}
