import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function Footer() {
  return <footer className="site-footer">
    <div className="site-width footer-cta"><div><p className="eyebrow">Au cabinet, à Saint-Jeoire</p><h2>Prenons le temps<br />de vous écouter.</h2></div><Link href="/contact" className="appointment-link">Prendre rendez-vous <ArrowUpRight size={18} /></Link></div>
    <div className="site-width footer-main"><div><Link href="/" className="wordmark"><span>Aurélie Laurençon.</span><small>Ostéopathe D.O.</small></Link><p>Pédiatrie, périnatalité et accompagnement<br />à chaque étape de la vie.</p></div><div><h3>Le cabinet</h3><p>Saint-Jeoire en Faucigny<br />Haute-Savoie</p><Link href="/contact">Coordonnées & accès <ArrowUpRight size={14} /></Link></div><div><h3>À découvrir</h3><Link href="/bilan-postural">Bilan postural</Link><Link href="/k-taping">K-Taping</Link><Link href="/galerie">Galerie photos</Link></div><div><h3>Pour aller plus loin</h3><Link href="/ressources-parents">Ressources parents</Link><Link href="/diplomes-formations">Diplômes & formations</Link><Link href="/aurelie-laurencon">Mon parcours</Link></div></div>
    <div className="site-width footer-bottom"><span>© {new Date().getFullYear()} Aurélie Laurençon</span><span>Ostéopathe D.O. · Saint-Jeoire en Faucigny</span></div>
  </footer>
}
