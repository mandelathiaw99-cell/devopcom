import { NextResponse } from 'next/server'
import { ADMIN_EMAIL, FROM, clip, getResend, isEmail, layout, oneLine, tooMany } from '@/lib/mail'

export async function POST(request: Request) {
  try {
    if (tooMany(request)) {
      return NextResponse.json({ error: 'Trop de demandes envoyées. Réessayez dans quelques minutes.' }, { status: 429 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Requête invalide' }, { status: 400 })
    }

    // Champ piège invisible : un humain ne le remplit jamais.
    if (body.website) return NextResponse.json({ success: true })

    const name = oneLine(body.name, 80)
    const email = String(body.email ?? '').trim()
    const message = clip(body.message, 5000)
    const pack = oneLine(body.pack, 40)
    const a = (body.answers && typeof body.answers === 'object') ? body.answers : {}
    const answer = (k: string) => Array.isArray(a[k]) ? a[k].map((x: unknown) => oneLine(x, 80)).join(', ') : oneLine(a[k], 200)

    if (!name || !isEmail(email)) {
      return NextResponse.json({ error: 'Nom et email valide obligatoires.' }, { status: 400 })
    }

    await getResend().emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `Nouveau devis : pack ${pack || '?'} (${name})`,
      html: layout(`DevopCom · Nouveau devis (pack ${pack || '?'})`, [
        ['Nom', name],
        ['Email', email],
        ['Type de projet', answer('type')],
        ['Budget', answer('budget')],
        ['Délai', answer('delai')],
        ['Services', answer('services')],
        ['Structure', answer('structure')],
        ['Message', message],
      ], email),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Devis error:', error)
    return NextResponse.json({ error: "Erreur lors de l'envoi" }, { status: 500 })
  }
}
