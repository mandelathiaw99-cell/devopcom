'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const sites = [
  { n: 'AAED', host: 'aaed.fr', img: '/realisations/aaed.webp', d: 'Plateforme membres et paiement en ligne' },
  { n: 'CLEANATIS', host: 'cleanatis.fr', img: '/realisations/cleanatis.webp', d: 'Site vitrine avec prix en 30 secondes' },
  { n: 'TMS Intérim', host: 'tms-interim.vercel.app', img: '/realisations/tms.webp', d: "Plateforme d'intérim et candidatures" },
  { n: 'ABESS', host: 'assosabess.com', img: '/realisations/abess.webp', d: 'Espace membre, billetterie et boutique' },
]

const DELAY = 4500

/** Fenêtre de navigateur qui fait défiler les vrais projets livrés. */
export default function HeroShowcase() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false)
  const tilt = useRef<HTMLDivElement>(null)

  // Pas de défilement automatique si la personne a réduit les animations
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { if (mq.matches) setPlaying(false) }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!playing || hold) return
    const t = setTimeout(() => setI(v => (v + 1) % sites.length), DELAY)
    return () => clearTimeout(t)
  }, [i, playing, hold])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !tilt.current) return
    const r = e.currentTarget.getBoundingClientRect()
    tilt.current.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`)
    tilt.current.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`)
  }
  const onLeave = () => {
    setHold(false)
    tilt.current?.style.setProperty('--ry', '0deg')
    tilt.current?.style.setProperty('--rx', '0deg')
  }

  const s = sites[i]

  return (
    <div className="hs" onPointerMove={onMove} onPointerEnter={e => { if (e.pointerType === 'mouse') setHold(true) }} onPointerLeave={onLeave}>
      <div className="hs-win dc-card" ref={tilt}>
        <div className="hs-bar">
          <span className="hs-dot" /><span className="hs-dot" /><span className="hs-dot" />
          <span className="hs-url" key={s.host}>{s.host}</span>
        </div>

        <div className="hs-view">
          {sites.map((x, k) => (
            <div key={x.n} className={`hs-slide${k === i ? ' is-on' : ''}`} aria-hidden={k !== i}>
              <Image
                src={x.img}
                alt={`Page d'accueil du site ${x.n}, réalisé par DevopCom`}
                width={1440} height={900}
                preload={k === 0}
                loading={k === 0 ? undefined : 'lazy'}
                sizes="(max-width: 900px) 100vw, 560px"
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          ))}
        </div>

        <div className="hs-foot">
          <span className="hs-cap" key={s.n}>
            <strong>{s.n}</strong>
            <span>{s.d}</span>
          </span>
          <span className="hs-ctrl">
            {sites.map((x, k) => (
              <button key={x.n} type="button" className={`hs-pip${k === i ? ' is-on' : ''}`} aria-label={`Voir ${x.n}`} aria-pressed={k === i} onClick={() => setI(k)}>
                <span>{k === i && playing && <i key={i} style={{ animationDuration: `${DELAY}ms`, animationPlayState: hold ? 'paused' : 'running' }} />}</span>
              </button>
            ))}
            <button type="button" className="hs-play" aria-label={playing ? 'Mettre le défilement en pause' : 'Relancer le défilement'} onClick={() => setPlaying(p => !p)}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
              </svg>
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}
