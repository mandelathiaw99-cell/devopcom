import Link from 'next/link'
import { Logo } from '@/components/layout/Navbar'

const cols = [
  {
    title: 'Services',
    links: [
      { label: 'Sites & applications web', href: '/#services' },
      { label: 'E-commerce & paiements', href: '/#services' },
      { label: 'Identité visuelle', href: '/#services' },
      { label: 'Communication digitale', href: '/#services' },
      { label: 'Maintenance', href: '/#services' },
    ],
  },
  {
    title: 'DevopCom',
    links: [
      { label: 'Réalisations', href: '/portfolio' },
      { label: 'Tarifs', href: '/#tarifs' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'Demander un devis', href: '/devis' },
    ],
  },
  {
    title: 'Informations légales',
    links: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'CGV', href: '/cgv' },
      { label: 'CGU', href: '/cgu' },
      { label: 'Données personnelles', href: '/rgpd' },
    ],
  },
]

export default function Footer() {
  return (
    <footer style={{ background: '#fff', borderTop: '1px solid var(--line)', color: 'var(--muted)' }}>
      <div className="dc-wrap footer-top" style={{
        display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '40px', padding: '64px 24px 40px',
      }}>
        <div>
          <Logo />
          <p style={{ marginTop: '16px', fontSize: '15px', lineHeight: 1.6, maxWidth: '300px' }}>
            Agence web et communication à Bordeaux. Sites, plateformes et contenus sur-mesure.
          </p>
          <a href="mailto:mandelathiaw99@gmail.com" style={{ display: 'inline-block', marginTop: '16px', fontSize: '15px', fontWeight: 600, color: 'var(--green)', textDecoration: 'none' }}>
            mandelathiaw99@gmail.com
          </a>
        </div>
        {cols.map(col => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="dc-h" style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', marginBottom: '16px' }}>{col.title}</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {col.links.map(l => (
                <li key={l.label}>
                  <Link href={l.href} style={{ fontSize: '14px', color: 'var(--muted)', textDecoration: 'none' }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="dc-wrap" style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px',
        padding: '20px 24px 32px', borderTop: '1px solid var(--line)', fontSize: '13px',
      }}>
        <span>© 2026 DevopCom · Entrepreneur individuel · SIREN 107 384 620 · Bordeaux</span>
        <a href="https://github.com/mandelathiaw99-cell" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none' }}>GitHub</a>
      </div>
    </footer>
  )
}
