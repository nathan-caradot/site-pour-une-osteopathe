"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  { href: "/", label: "Accueil" },
  { href: "/aurelie-laurencon", label: "Votre ostéopathe" },
  { href: "/pediatrie-perinatalite", label: "Pédiatrie & périnatalité" },
  { href: "/bilan-postural", label: "Bilan postural" },
  { href: "/k-taping", label: "K-Taping" },
  { href: "/galerie", label: "Galerie photos" },
  { href: "/ressources-parents", label: "Ressources parents" },
  { href: "/diplomes-formations", label: "Diplômes & formations" },
  { href: "/contact", label: "Contact" },
]
export default function Navigation() {
  const pathname = usePathname()
  return <NavigationContent key={pathname} pathname={pathname} />
}

function NavigationContent({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus() } }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open])
  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header"><div className="site-width header-inner">
      <Link href="/" className="wordmark" aria-label="Aurélie Laurençon — Accueil"><span>Aurélie Laurençon<span className="brand-dot">.</span></span><small>Refonte étudiante · non officielle</small></Link>
      <nav className="desktop-nav" aria-label="Navigation principale">
        <Link href="/aurelie-laurencon" aria-current={pathname === "/aurelie-laurencon" ? "page" : undefined}>Votre ostéopathe</Link>
        <Link href="/pediatrie-perinatalite" aria-current={pathname === "/pediatrie-perinatalite" ? "page" : undefined}>Pédiatrie & périnatalité</Link>
        <Link href="/ressources-parents" aria-current={pathname === "/ressources-parents" ? "page" : undefined}>Ressources</Link>
      </nav>
      <div className="header-actions"><Link className="header-appointment" href="/contact">Rendez-vous <ArrowUpRight size={16} /></Link><button ref={toggle} className="menu-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="all-navigation" onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}<span>Menu</span></button></div>
    </div>
    {open && <nav id="all-navigation" className="expanded-nav" aria-label="Toutes les pages"><div className="site-width">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}<ArrowUpRight size={16} /></Link>)}</div></nav>}
    </header>
  </>
}
