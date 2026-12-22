import { NextResponse } from 'next/server'
import { ADMIN_EMAIL, FROM, getResend, isEmail, layout, oneLine, tooMany } from '@/lib/mail'

export async function POST(request: Request) {
  try {
    if (tooMany(request)) {
      return NextResponse.json({ error: 'Trop de demandes. Réessayez dans quelques minutes.' }, { status: 429 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Requête invalide' }, { status: 400 })
    }

    const name = oneLine(body.name, 80)
    const email = String(body.email ?? '').trim()
    const projectName = oneLine(body.projectName, 120)
    const projectType = oneLine(body.projectType, 80)
    const budgetRaw = oneLine(body.budget, 20)
    const budget = budgetRaw ? `${budgetRaw} €` : ''

    if (!name || !isEmail(email)) {
      return NextResponse.json({ error: 'Nom et email valide obligatoires.' }, { status: 400 })
    }

    await getResend().emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `Nouveau client inscrit : ${name}`,
      html: layout('DevopCom · Nouveau client', [
        ['Nom', name],
        ['Email', email],
        ['Projet', projectName],
        ['Type', projectType],
        ['Budget', budget],
      ], email),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json({ error: "Erreur lors de l'envoi" }, { status: 500 })
  }
}
