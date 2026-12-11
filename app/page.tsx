import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const services = [
  { number: "01", title: "Pédiatrie & périnatalité", text: "Un accompagnement adapté aux nourrissons, aux enfants et aux futures mamans.", href: "/pediatrie-perinatalite" },
  { number: "02", title: "Bilan postural", text: "Prendre le temps de comprendre votre posture et les déséquilibres du corps.", href: "/bilan-postural" },
  { number: "03", title: "K-Taping", text: "Une technique de bandage thérapeutique en complément de la prise en charge.", href: "/k-taping" },
]

export default function HomePage() {
  return (
    <div className="home-page">
      <Navigation />
      <main id="contenu">
        <section className="home-hero site-width">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Ostéopathe D.O. · Saint-Jeoire en Faucigny</p>
            <h1>À votre écoute,<br />à chaque étape<br /><em>de la vie.</em></h1>
            <p className="hero-intro">Je suis Aurélie Laurençon, ostéopathe spécialisée en pédiatrie et périnatalité. Je vous accueille au cabinet pour une prise en charge attentive et adaptée à chacun.</p>
            <Link href="/contact" className="appointment-link">Prendre rendez-vous <ArrowUpRight size={18} /></Link>
            <a href="#accompagnements" className="discover-link"><ArrowDown size={16} /> Découvrir les accompagnements</a>
          </div>
          <figure className="hero-photo">
            <div className="hero-photo-frame"><Image src="/profil-de-aurelie.webp" alt="Portrait professionnel d’Aurélie Laurençon" fill priority sizes="(max-width: 760px) 100vw, 52vw" /></div>
            <figcaption><span>Portrait d’Aurélie Laurençon</span><span>Le Regard de Nicole</span></figcaption>
          </figure>
        </section>
        <div className="practice-strip"><div className="site-width"><span><MapPin size={16} /> Saint-Jeoire en Faucigny, Haute-Savoie</span><span>Nourrissons · Enfants · Adultes</span><Link href="/contact">Consultations sur rendez-vous <ArrowUpRight size={15} /></Link></div></div>
        <section id="accompagnements" className="services-section site-width">
          <div className="section-heading"><div><p className="eyebrow">Les accompagnements</p><h2>Une approche adaptée<br />à votre histoire.</h2></div><p>Chaque patient arrive avec un besoin différent.<br />La consultation commence par vous écouter.</p></div>
          <div className="service-list">{services.map(service => <Link className="service-item" href={service.href} key={service.number}><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><ArrowUpRight size={22} /></Link>)}</div>
        </section>
        <section className="about-section"><div className="site-width about-grid">
          <div className="about-photo"><Image src="/galerie-pieds-bebe.webp" alt="Photo en noir et blanc des pieds d’un nourrisson" width={600} height={750} sizes="(max-width: 760px) 100vw, 40vw" /></div>
          <div className="about-copy"><p className="eyebrow">Votre ostéopathe</p><h2>Aurélie Laurençon</h2><p className="about-subtitle">Ostéopathe D.O.</p><p>Du nourrisson à la personne âgée, je vous accompagne avec une approche douce, attentive à vos besoins et à votre quotidien.</p><p>Ma pratique accorde une place particulière à la pédiatrie et à la périnatalité, et s’enrichit au fil de mes formations.</p><Link className="text-link" href="/aurelie-laurencon">Découvrir mon parcours <ArrowUpRight size={18} /></Link><Link className="about-training" href="/diplomes-formations">Consulter mes diplômes et formations</Link></div>
        </div></section>
        <section className="parents-section site-width"><div><p className="eyebrow">Pour les parents</p><h2>Prolonger l’accompagnement<br />à la maison.</h2></div><div><p>Retrouvez les ressources et conseils disponibles pour accompagner le quotidien de votre enfant.</p><Link href="/ressources-parents" className="text-link">Consulter les ressources <ArrowUpRight size={18} /></Link></div></section>
      </main>
      <Footer />
    </div>
  )
}
