import { NextResponse } from 'next/server'

// Ancien « outil gratuit » retiré lors de la refonte 2026.
export async function POST() {
  return NextResponse.json({ error: 'Cet outil a été retiré.' }, { status: 410 })
}
