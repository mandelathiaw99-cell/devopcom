'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Réalisations', href: '/#realisations' },
  { label: 'Méthode', href: '/#methode' },
  { label: 'Tarifs', href: '/#tarifs' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export function Logo() {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span aria-hidden="true" style={{
        width: '32px', height: '32px', borderRadius: '9px', background: 'var(--ink)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2EE6A6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
        </svg>
      </span>
      <span className="dc-h" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink)' }}>DevopCom</span>
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        background: 'rgba(246,247,249,.92)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${scrolled ? 'var(--line)' : 'transparent'}`,
        transition: 'border-color .2s ease',
      }}>
        <nav aria-label="Navigation principale" className="dc-wrap" style={{
          height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
        }}>
          <Link href="/" aria-label="DevopCom, retour à l'accueil" style={{ textDecoration: 'none' }}>
            <Logo />
          </Link>

          <ul className="nav-desktop" style={{ gap: '28px', listStyle: 'none', alignItems: 'center' }}>
            {links.map(link => (
              <li key={link.href}>
                <Link href={link.href} aria-current={isActive(link.href) ? 'page' : undefined} style={{
                  fontSize: '15px', fontWeight: 500, textDecoration: 'none',
                  color: isActive(link.href) ? 'var(--green)' : 'var(--ink)',
                }}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="nav-desktop" style={{ gap: '10px', alignItems: 'center' }}>
            <Link href="/auth/login" style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ink)', textDecoration: 'none', padding: '0 8px' }}>
              Espace client
            </Link>
            <Link href="/devis" className="dc-btn dc-btn-dark">Demander un devis</Link>
          </div>

          <button
            type="button"
            className="nav-mobile"
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            style={{
              width: '44px', height: '44px', borderRadius: '12px', border: '1px solid var(--line-2)',
              background: '#fff', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div id="menu-mobile" style={{
          position: 'fixed', top: '68px', left: 0, right: 0, bottom: 0, zIndex: 199,
          background: 'var(--paper)', padding: '24px', overflowY: 'auto',
          display: 'flex', flexDirection: 'column', gap: '4px',
        }}>
          {links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="dc-h" style={{
              fontSize: '24px', fontWeight: 600, color: 'var(--ink)', textDecoration: 'none',
              padding: '14px 0', borderBottom: '1px solid var(--line)',
            }}>{link.label}</Link>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
            <Link href="/devis" className="dc-btn dc-btn-dark" onClick={() => setMenuOpen(false)}>Demander un devis gratuit</Link>
            <Link href="/auth/login" className="dc-btn dc-btn-light" onClick={() => setMenuOpen(false)}>Espace client</Link>
          </div>
        </div>
      )}
    </>
  )
}
