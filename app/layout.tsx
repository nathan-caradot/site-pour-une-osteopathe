import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ostéopathie à Saint-Jeoire | Refonte étudiante',
  description: 'Projet étudiant de refonte non officielle du site vitrine d’Aurélie Laurençon, ostéopathe à Saint-Jeoire en Faucigny.',
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>
}
