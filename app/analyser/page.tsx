import { redirect } from 'next/navigation'

// Ancien « outil gratuit » retiré lors de la refonte 2026 : on renvoie vers le devis.
export default function RetiredTool() {
  redirect('/devis')
}
