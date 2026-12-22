'use client'

import { useEffect } from 'react'

/**
 * Animations au défilement de la page d'accueil.
 * - [data-reveal]   : l'élément apparaît en montant quand il entre à l'écran
 * - [data-progress] : reçoit --p (0 à 1) selon son avancée dans l'écran
 * - [data-spot]     : reçoit --mx / --my, la position de la souris (halo des cartes)
 *
 * Le contenu est visible par défaut : on ne cache que ce qui est encore sous
 * l'écran, une fois le JavaScript chargé. Sans JS, ou pour Google, rien ne manque.
 */
export default function ScrollFx() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: (() => void)[] = []

    if (!reduce) {
      const io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.remove('fx-wait')
          e.target.classList.add('fx-in')
          io.unobserve(e.target)
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
          el.classList.add('fx-wait')
          io.observe(el)
        }
      })
      cleanups.push(() => {
        io.disconnect()
        document.querySelectorAll('.fx-wait').forEach(el => el.classList.remove('fx-wait'))
      })
    }

    // Avancée de la page et des blocs [data-progress]
    const bars = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'))
    const page = document.querySelector<HTMLElement>('.fx-pagebar')
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      page?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0))
      for (const el of bars) {
        const r = el.getBoundingClientRect()
        const p = (vh * 0.8 - r.top) / (r.height + vh * 0.25)
        el.style.setProperty('--p', String(reduce ? 1 : Math.max(0, Math.min(1, p))))
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    })

    // Halo qui suit la souris sur les cartes
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>('[data-spot]')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    cleanups.push(() => window.removeEventListener('pointermove', onMove))

    return () => cleanups.forEach(fn => fn())
  }, [])

  return <div className="fx-pagebar" aria-hidden="true" />
}
