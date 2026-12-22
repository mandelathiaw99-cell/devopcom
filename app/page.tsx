import type React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import HeroShowcase from '@/components/home/HeroShowcase'
import ScrollFx from '@/components/home/ScrollFx'

const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A7D5C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
)

const icon = (d: string) => (
  <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0B1B33" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="fx-icon"><path d={d} pathLength={1} /></svg>
)

/** Titre dont les mots montent un par un au chargement. */
const Words = ({ text, from = 0 }: { text: string; from?: number }) => (
  <>
    {text.split(' ').map((w, i) => (
      <span key={i}><span className="fx-word"><span style={{ animationDelay: `${(from + i) * 60}ms` }}>{w}</span></span>{' '}</span>
    ))}
  </>
)

const delay = (i: number) => ({ '--d': `${i * 80}ms` }) as React.CSSProperties

const metiers = ['Sites vitrines', 'Applications web', 'E-commerce', 'Identité visuelle', 'Réseaux sociaux', 'Référencement', 'Maintenance']

const services = [
  { t: 'Sites & applications web', d: 'Sites vitrines, plateformes membres, outils métier. Rapides, sécurisés, faciles à faire évoluer.', i: 'M3 6a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2zM8 21h8M9 9l-2 2 2 2M15 9l2 2-2 2' },
  { t: 'E-commerce & paiements', d: 'Boutique, billetterie, adhésions, abonnements. Paiement en ligne Stripe, sans friction.', i: 'M2 8a2 2 0 012-2h16a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2zM2 10h20M6 15h4' },
  { t: 'Identité visuelle', d: "Logo, charte, supports print et réseaux. Une image cohérente partout où l'on vous voit.", i: 'M4 20l4-1L19 8a2.8 2.8 0 00-4-4L4 15zM13 6l4 4' },
  { t: 'Communication digitale', d: 'Stratégie éditoriale, contenus Instagram et LinkedIn, calendrier de publication.', i: 'M3 11l18-7-7 18-2-8z' },
  { t: 'Audit & conseil', d: "Un regard extérieur sur votre site : sécurité, vitesse, référencement, avec un plan d'action clair.", i: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5' },
  { t: 'Maintenance', d: 'Mises à jour, sauvegardes, corrections et petites évolutions chaque mois.', i: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4' },
]

const projets = [
  { n: 'AAED', img: '/realisations/aaed-long.webp', url: 'https://aaed.fr', cat: 'Association · Plateforme membres', d: 'Espace membre, réservation de stands avec paiement Stripe, cartes de membre à QR code.' },
  { n: 'ABESS', img: '/realisations/abess-long.webp', url: 'https://assosabess.com', cat: 'Association étudiante · Refonte', d: 'Espace membre, billetterie en ligne, calendrier des événements et boutique.' },
  { n: 'TMS Intérim', img: '/realisations/tms-long.webp', url: 'https://tms-interim.vercel.app', cat: 'Recrutement · Plateforme', d: "Plateforme d'intérim multi-secteurs : offres, candidatures et espace entreprise." },
  { n: 'CLEANATIS', img: '/realisations/cleanatis-long.webp', url: 'https://cleanatis.fr', cat: 'Services · Site vitrine', d: 'Site de nettoyage avec prix affiché en 30 secondes et demande de devis.' },
]

const etapes = [
  { t: 'Appel découverte', d: '30 minutes pour comprendre vos objectifs, votre public et votre budget.' },
  { t: 'Devis détaillé', d: 'Pages, fonctionnalités, planning et prix écrits noir sur blanc, sous 48 h.' },
  { t: 'Conception', d: 'Maquette validée avec vous, puis développement suivi depuis votre espace client.' },
  { t: 'Mise en ligne', d: 'Formation à la prise en main, documentation, et un suivi après le lancement.' },
]

const packs = [
  { n: 'Starter', p: '500 €', pre: '', suf: '', d: 'Une présence pro, simple et rapide.', f: ['Site vitrine 5 pages', 'Adapté mobile', 'Formulaire de contact', 'Référencement de base'], cta: 'Choisir Starter', star: false },
  { n: 'Pro', p: '1 500 €', pre: '', suf: '', d: 'Site complet et stratégie de communication.', f: ['Site sur-mesure', 'Contenu modifiable par vous', 'Paiement en ligne', 'Stratégie réseaux sociaux', 'Formation incluse'], cta: 'Choisir Pro', star: true },
  { n: 'Studio', p: '2 500 €', pre: 'à partir de ', suf: '', d: 'Refonte complète et accompagnement.', f: ['Audit complet', 'Refonte sur-mesure', 'Espace client inclus', '3 mois de communication'], cta: 'Parlons-en', star: false },
  { n: 'Suivi mensuel', p: '400 €', pre: '', suf: ' / mois', d: 'Pour garder un site à jour et vivant.', f: ['Maintenance et sécurité', '4 publications par mois', 'Rapport mensuel', 'Support sous 48 h'], cta: "S'abonner", star: false },
]

export default function Home() {
  return (
    <>
      <ScrollFx />

      {/* HERO */}
      <section className="dc-full fx-hero" style={{ padding: '148px 0 96px' }}>
        <div className="fx-hero-bg" aria-hidden="true"><span /><span /></div>
        <div className="dc-wrap" style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '56px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 460px', minWidth: 0 }}>
            <p className="fx-up" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--green)', background: 'var(--mint-bg)', padding: '7px 12px', borderRadius: '999px', marginBottom: '20px' }}>
              <span aria-hidden="true" className="fx-pulse" />
              Agence web &amp; communication · Bordeaux
            </p>
            <h1 className="dc-h" style={{ fontSize: 'clamp(40px, 5.2vw, 60px)', lineHeight: 1.04, fontWeight: 700, color: 'var(--ink)' }}>
              <Words text="Des sites qui inspirent confiance." />
              <span style={{ color: 'var(--green)' }}><Words text="Et qui vous ramènent des clients." from={5} /></span>
            </h1>
            <p className="fx-up" style={{ animationDelay: '450ms', marginTop: '24px', fontSize: '19px', lineHeight: 1.6, color: 'var(--muted)', maxWidth: '540px' }}>
              Sites vitrines, plateformes et applications web codés sur-mesure, avec la communication qui va avec. Un seul interlocuteur, du premier appel à la mise en ligne.
            </p>
            <div className="fx-up" style={{ animationDelay: '560ms', display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '32px' }}>
              <Link href="/devis" className="dc-btn dc-btn-dark">
                Demander un devis gratuit
                <svg className="fx-arrow" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
              <Link href="#realisations" className="dc-btn dc-btn-light">Voir nos réalisations</Link>
            </div>
            <ul className="fx-up" style={{ animationDelay: '670ms', listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '12px 24px', marginTop: '32px', fontSize: '14px', color: 'var(--muted)' }}>
              {['Réponse sous 48 h', 'Paiement en 2 ou 3 fois', 'Code sur-mesure, zéro template'].map(t => (
                <li key={t} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check />{t}</li>
              ))}
            </ul>
          </div>
          <div className="fx-up" style={{ animationDelay: '300ms', flex: '1 1 440px', minWidth: 0 }}>
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* CONFIANCE */}
      <section aria-label="Ils nous ont fait confiance" className="dc-full" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: '#fff' }}>
        <div className="dc-wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px 40px', paddingTop: 28, paddingBottom: 28 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-2)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Ils nous ont fait confiance</span>
          {['ABESS', 'AAED', 'TMS Intérim', 'CLEANATIS'].map((n, i) => (
            <span key={n} data-reveal className="dc-h" style={{ ...delay(i), fontSize: 20, fontWeight: 600, color: '#3A4659' }}>{n}</span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="dc-sec dc-full" style={{ scrollMarginTop: 68 }}>
        <div className="dc-wrap">
          <p className="dc-eyebrow" data-reveal>Services</p>
          <h2 className="dc-h2" data-reveal style={{ marginTop: 10, maxWidth: 720 }}>Tout ce qu&apos;il faut pour exister en ligne, sans multiplier les prestataires.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20, marginTop: 48 }}>
            {services.map((s, i) => (
              <div key={s.t} data-reveal data-spot className="dc-card fx-card" style={{ ...delay(i % 3), padding: 28 }}>
                {icon(s.i)}
                <h3 className="dc-h" style={{ margin: '18px 0 8px', fontSize: 21, fontWeight: 600, color: 'var(--ink)' }}>{s.t}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--muted)' }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANDE DÉFILANTE */}
      <div className="fx-ticker" aria-hidden="true">
        <div>
          {[0, 1].map(k => (
            <span key={k}>{metiers.map(m => <b key={m} className="dc-h">{m}<i /></b>)}</span>
          ))}
        </div>
      </div>

      {/* RÉALISATIONS */}
      <section id="realisations" className="dc-sec dc-full" style={{ background: 'var(--ink)', color: '#fff', scrollMarginTop: 68 }}>
        <div className="dc-wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
            <div>
              <p className="dc-eyebrow" data-reveal style={{ color: 'var(--mint)' }}>Réalisations</p>
              <h2 className="dc-h2" data-reveal style={{ marginTop: 10, maxWidth: 640, color: '#fff' }}>Des projets en ligne, utilisés tous les jours.</h2>
            </div>
            <Link href="/portfolio" style={{ color: 'var(--mint)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>Tout le portfolio →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))', gap: 24, marginTop: 48 }}>
            {projets.map((p, i) => (
              <a key={p.n} href={p.url} target="_blank" rel="noopener noreferrer" data-reveal className="fx-proj" style={delay(i % 2)}>
                <span className="fx-proj-view">
                  <Image src={p.img} alt={`Site ${p.n} réalisé par DevopCom`} width={960} height={2700} sizes="(max-width: 900px) 100vw, 580px" />
                </span>
                <span style={{ display: 'block', padding: 24 }}>
                  <span style={{ display: 'block', fontSize: 13, color: '#A9B8D0' }}>{p.cat}</span>
                  <span className="dc-h" style={{ display: 'block', margin: '6px 0 8px', fontSize: 22, fontWeight: 600 }}>{p.n} <span aria-hidden="true" className="fx-proj-go">↗</span></span>
                  <span style={{ display: 'block', fontSize: 15, lineHeight: 1.6, color: '#C9D4E5' }}>{p.d}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section id="methode" className="dc-sec dc-full" style={{ scrollMarginTop: 68 }}>
        <div className="dc-wrap">
          <p className="dc-eyebrow" data-reveal>Méthode</p>
          <h2 className="dc-h2" data-reveal style={{ marginTop: 10 }}>Quatre étapes, aucune surprise.</h2>
          <div className="fx-line" data-progress aria-hidden="true"><span /></div>
          <ol style={{ listStyle: 'none', marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 20 }}>
            {etapes.map((e, i) => (
              <li key={e.t} data-reveal data-spot className="dc-card fx-card" style={{ ...delay(i), padding: 28 }}>
                <div className="dc-h" style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)' }}>0{i + 1}</div>
                <h3 className="dc-h" style={{ margin: '12px 0 8px', fontSize: 20, fontWeight: 600, color: 'var(--ink)' }}>{e.t}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--muted)' }}>{e.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TARIFS */}
      <section id="tarifs" className="dc-sec dc-full" style={{ background: '#fff', borderTop: '1px solid var(--line)', scrollMarginTop: 68 }}>
        <div className="dc-wrap">
          <p className="dc-eyebrow" data-reveal>Tarifs</p>
          <h2 className="dc-h2" data-reveal style={{ marginTop: 10 }}>Des prix clairs, payables en plusieurs fois.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 20, marginTop: 48 }}>
            {packs.map((p, i) => (
              <div key={p.n} data-reveal className={p.star ? 'fx-card fx-star' : 'dc-card fx-card'} style={{
                ...delay(i), padding: 28, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative',
                ...(p.star ? { background: 'var(--ink)', color: '#fff', borderRadius: 20 } : {}),
              }}>
                {p.star && <span style={{ position: 'absolute', top: 20, right: 20, fontSize: 12, fontWeight: 600, color: 'var(--ink)', background: 'var(--mint)', padding: '5px 10px', borderRadius: 999 }}>Notre conseil</span>}
                <h3 className="dc-h" style={{ fontSize: 20, fontWeight: 600, color: p.star ? '#fff' : 'var(--ink)' }}>{p.n}</h3>
                <div>
                  {p.pre && <span style={{ fontSize: 15, color: 'var(--muted)' }}>{p.pre}</span>}
                  <span className="dc-h" style={{ fontSize: 38, fontWeight: 700 }}>{p.p}</span>
                  {p.suf && <span style={{ fontSize: 15, color: p.star ? '#C9D4E5' : 'var(--muted)' }}>{p.suf}</span>}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: p.star ? '#C9D4E5' : 'var(--muted)' }}>{p.d}</p>
                <ul style={{ paddingLeft: 18, fontSize: 15, lineHeight: 1.9, color: p.star ? '#E2E8F2' : '#3A4659' }}>
                  {p.f.map(f => <li key={f}>{f}</li>)}
                </ul>
                <Link href={`/devis?pack=${encodeURIComponent(p.n)}`} className={`dc-btn ${p.star ? 'dc-btn-mint' : 'dc-btn-light'}`} style={{ marginTop: 'auto' }}>{p.cta}</Link>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24, fontSize: 14, color: 'var(--muted)' }}>50 % à la commande, 50 % à la livraison, ou en 3 fois sur demande. Virement ou carte bancaire.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="dc-sec dc-full">
        <div className="dc-wrap">
          <div data-reveal className="fx-cta" style={{ background: 'var(--ink)', color: '#fff', borderRadius: 28, padding: 'clamp(36px, 5vw, 64px) clamp(24px, 4vw, 48px)', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 420px', minWidth: 0, position: 'relative' }}>
              <h2 className="dc-h2" style={{ color: '#fff' }}>Un projet en tête ?</h2>
              <p style={{ marginTop: 14, fontSize: 18, lineHeight: 1.6, color: '#C9D4E5', maxWidth: 520 }}>Racontez-le en quelques lignes. Vous recevez une première réponse sous 48 h, sans engagement.</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, position: 'relative' }}>
              <Link href="/devis" className="dc-btn dc-btn-mint">Demander un devis gratuit</Link>
              <a href="mailto:mandelathiaw99@gmail.com" className="dc-btn" style={{ color: '#fff', border: '1px solid #3A5580' }}>mandelathiaw99@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
