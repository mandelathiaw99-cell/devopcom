import { NextResponse } from 'next/server'
import { ADMIN_EMAIL, FROM, clip, getResend, isEmail, layout, oneLine, tooMany } from '@/lib/mail'

export async function POST(request: Request) {
  try {
    if (tooMany(request)) {
      return NextResponse.json({ error: 'Trop de messages envoyés. Réessayez dans quelques minutes.' }, { status: 429 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Requête invalide' }, { status: 400 })
    }

    // Champ piège invisible : un humain ne le remplit jamais.
    if (body.website) return NextResponse.json({ success: true })

    const name = oneLine(body.name, 80)
    const email = String(body.email ?? '').trim()
    const subject = oneLine(body.subject, 120)
    const message = clip(body.message, 5000)

    if (!name || !message || !isEmail(email)) {
      return NextResponse.json({ error: 'Nom, email valide et message sont obligatoires.' }, { status: 400 })
    }

    await getResend().emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `Nouveau message : ${subject || 'Contact DevopCom'} (${name})`,
      html: layout('DevopCom · Nouveau message', [
        ['Nom', name],
        ['Email', email],
        ['Sujet', subject],
        ['Message', message],
      ], email),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact error:', error)
    return NextResponse.json({ error: "Erreur lors de l'envoi" }, { status: 500 })
  }
}
