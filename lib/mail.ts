import { Resend } from 'resend'

/** Adresse qui reçoit les demandes du site. */
export const ADMIN_EMAIL = process.env.CONTACT_TO_EMAIL || 'mandelathiaw99@gmail.com'

/**
 * Expéditeur. Tant que le domaine devopcom.fr n'est pas vérifié dans Resend,
 * on garde l'adresse de test ; une fois vérifié, définir RESEND_FROM
 * (ex. "DevopCom <contact@devopcom.fr>") dans Vercel.
 */
export const FROM = process.env.RESEND_FROM || 'DevopCom <onboarding@resend.dev>'

export function getResend() {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY manquante')
  return new Resend(key)
}

/** Échappe le texte saisi par un visiteur avant de l'insérer dans un mail HTML. */
export function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Texte court, sans retours à la ligne (pour les sujets de mail). */
export function oneLine(value: unknown, max = 120): string {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
}

/** Texte libre limité en longueur. */
export function clip(value: unknown, max: number): string {
  return String(value ?? '').trim().slice(0, max)
}

const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i
export function isEmail(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 254 && EMAIL_RE.test(value.trim())
}

/**
 * Limite simple : 5 envois par adresse IP toutes les 10 minutes.
 * Elle vit dans la mémoire de chaque instance serveur : elle freine le spam
 * basique, pas une attaque organisée.
 */
const hits = new Map<string, number[]>()
export function tooMany(request: Request, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'inconnu'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter(t => now - t < windowMs)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > limit
}

/** Mise en page commune des mails envoyés à DevopCom. */
export function layout(title: string, rows: [string, string][], replyTo?: string): string {
  const body = rows
    .map(([k, v]) => `<tr style="border-bottom:1px solid #E3E7EE"><td style="padding:10px;font-weight:bold;color:#4A5568;width:30%;vertical-align:top">${esc(k)}</td><td style="padding:10px;color:#0B1B33;white-space:pre-wrap">${esc(v) || '—'}</td></tr>`)
    .join('')
  const reply = replyTo
    ? `<p style="margin-top:20px">Pour répondre, utilisez simplement « Répondre » : la réponse ira à ${esc(replyTo)}.</p>`
    : ''
  return `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
<div style="background:#0B1B33;padding:28px;border-bottom:3px solid #2EE6A6"><h1 style="color:#fff;font-size:22px;margin:0">${esc(title)}</h1></div>
<div style="background:#F6F7F9;padding:28px"><table style="width:100%;border-collapse:collapse">${body}</table>${reply}</div>
<div style="background:#0B1B33;padding:16px;text-align:center"><p style="color:#C9D4E5;font-size:12px;margin:0">DevopCom · Bordeaux</p></div>
</div>`
}
