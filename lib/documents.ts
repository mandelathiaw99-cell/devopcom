import { supabase } from '@/lib/supabase'

/** Chemin du fichier dans l'espace « documents », à partir de l'adresse enregistrée sur la fiche. */
export const cheminDocument = (url: string) => decodeURIComponent(url.split('/documents/').slice(1).join('/documents/').split('?')[0])

/** Ouvre un document privé avec un lien valable une minute, réservé au client concerné et à l'admin. */
export async function ouvrirDocument(url: string) {
  // La fenêtre s'ouvre tout de suite, sinon Safari la bloque
  const fenetre = window.open('', '_blank')
  const { data, error } = await supabase.storage.from('documents').createSignedUrl(cheminDocument(url), 60)
  if (error || !data) {
    fenetre?.close()
    console.error('Document indisponible :', error?.message)
    alert("Ce document n'a pas pu s'ouvrir. Reconnectez-vous puis réessayez.")
    return
  }
  if (fenetre) {
    fenetre.opener = null
    fenetre.location.href = data.signedUrl
  } else window.location.href = data.signedUrl
}
