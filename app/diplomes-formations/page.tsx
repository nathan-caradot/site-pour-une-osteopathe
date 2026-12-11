"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GraduationCap, Award, Calendar, ArrowRight, Eye } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function DiplomesFormationsPage() {

  const formations = [
    {
      title: "Diplôme d'Ostéopathe D.O.",
      institution: "Institut Supérieur d'Ostéopathie Lyon - Limonest",
      year: "2008",
      date: "6 septembre 2008",
      type: "Diplôme principal",
      image: "/diplome-osteopathe.webp",
      description:
        "Formation complète de 5 ans en ostéopathie, agréée par le Ministère de la Santé, de la Jeunesse et des Sports. Enseignement supérieur privé reconnu.",
      color: "from-sage-500 to-sage-500",
      details: "Diplôme obtenu selon les décrets N° 2007-435 et N° 2007-437 du 25 Mars 2007",
    },
    {
      title: "Certificat d'Ostéopathie Périnatale & Pédiatrique",
      institution: "OPP Formation - Paris",
      year: "2013",
      date: "17 avril 2013",
      type: "Spécialisation",
      image: "/certificat-perinatal-pediatrique.webp",
      description:
        "Formation spécialisée de 132 heures sur l'abord clinique du crâne en ostéopathie périnatale et pédiatrique.",
      color: "from-clay-500 to-clay-500",
      details: "Formation en ostéopathie périnatale et pédiatrique avec focus sur l'abord clinique du crâne",
    },
    {
      title: "Certification K-Taping® Thérapeute",
      institution: "K-Taping International Academy",
      year: "2016",
      date: "19 novembre 2016",
      type: "Certification",
      image: "/certification-k-taping.webp",
      description:
        "Certification officielle de Thérapeute de K-Taping® délivrée par l'Académie Internationale K-Taping.",
      color: "from-sage-500 to-sage-500",
      details: "Autorisation d'utiliser le titre de Thérapeute de K-Taping Ostéo de l'Académie de K-Taping®",
    },
    {
      title: "Formation en Posturologie",
      institution: "Posturopole Formation - Annecy",
      year: "2016",
      date: "8, 9 et 10 avril 2016",
      type: "Formation spécialisée",
      image: "/formation-posturologie.webp",
      description:
        "Formation sur la méthode de prise en charge des déséquilibres posturaux dirigée par le Dr Gérard Vallier.",
      color: "from-sage-500 to-violet-500",
      details: "Méthode de prise en charge des déséquilibres posturaux",
    },
    {
      title: "Formation Posturologie de l'Enfant",
      institution: "Posturopole Formation - Lyon",
      year: "2015",
      date: "6 et 7 mars 2015",
      type: "Formation spécialisée",
      image: "/formation-posturologie-enfant.webp",
      description: "Formation spécialisée sur la prise en charge du déficit postural de l'enfant et de l'adolescent.",
      color: "from-clay-500 to-red-500",
      details: "Prise en charge du déficit postural de l'enfant et de l'adolescent",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-sage-100">
      <Navigation />

      {/* Hero Section */}
      <section id="contenu" className="pt-32 pb-20 bg-gradient-to-br from-sage-50 to-sage-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">Diplômes et Formations</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Une formation continue et rigoureuse pour vous offrir les meilleurs soins ostéopathiques
            </p>
          </motion.div>
        </div>
      </section>

      {/* Formations Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-6">Mon parcours de formation certifié</h2>
              <p className="text-lg text-stone-600">
                Découvrez mes diplômes et certifications officiels qui garantissent la qualité de mes soins
              </p>
            </motion.div>

            <div className="space-y-8">
              {formations.map((formation, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row">
                        <div
                          className={`bg-gradient-to-br ${formation.color} p-6 lg:w-1/3 flex flex-col items-center justify-center text-white`}
                        >
                          <Award className="w-12 h-12 mb-4" />
                          <div className="text-2xl font-bold mb-2">{formation.year}</div>
                          <div className="text-sm opacity-90 text-center">{formation.date}</div>
                        </div>

                        <div className="p-6 lg:w-2/3 flex flex-col justify-between">
                          <div>
                            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                              <div className="flex-1">
                                <Badge className="mb-3 bg-sage-100 text-sage-800 hover:bg-sage-100">
                                  {formation.type}
                                </Badge>
                                <h3 className="text-xl font-bold text-stone-800 mb-2">{formation.title}</h3>
                                <p className="text-sage-600 font-medium mb-3">{formation.institution}</p>
                              </div>

                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" className="w-fit">
                                    <Eye aria-hidden="true" />
                                    Voir la fiche
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>{formation.title}</DialogTitle>
                                    <DialogDescription>{formation.institution} · {formation.date}</DialogDescription>
                                  </DialogHeader>
                                  <p className="text-sm leading-relaxed text-foreground">{formation.description}</p>
                                  <p className="text-sm text-muted-foreground">{formation.details}</p>
                                  <figure>
                                    <div className="relative h-[min(48dvh,26rem)] overflow-hidden rounded-md bg-muted">
                                      <Image
                                        src={formation.image}
                                        alt={`Aperçu flouté : ${formation.title}`}
                                        fill
                                        sizes="(max-width: 640px) 90vw, 40rem"
                                        className="object-contain"
                                      />
                                    </div>
                                    <figcaption className="mt-2 text-sm text-muted-foreground">
                                      Document flouté pour la version publique.
                                    </figcaption>
                                  </figure>
                                </DialogContent>
                              </Dialog>
                            </div>

                            <p className="text-stone-600 leading-relaxed mb-3">{formation.description}</p>
                            {formation.details && <p className="text-sm text-stone-500 italic">{formation.details}</p>}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stone-800 mb-6">Une expertise reconnue</h2>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto">
              Mon engagement envers l'excellence se traduit par une formation initiale solide et une spécialisation
              continue dans mes domaines d'expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "2008", label: "Diplôme d'Ostéopathe D.O.", icon: "🎓" },
              { number: "5", label: "Certifications spécialisées", icon: "📜" },
              { number: "16+", label: "Années d'expérience", icon: "⏰" },
              { number: "132h", label: "Formation pédiatrie", icon: "👶" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center bg-white rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold text-stone-800 mb-2">{stat.number}</div>
                <div className="text-stone-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications officielles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-gradient-to-br from-sage-600 to-sage-600 text-white rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">Certifications officielles</h2>
              <p className="text-lg leading-relaxed mb-8">
                Tous mes diplômes et certifications sont délivrés par des organismes reconnus et agréés. Mon diplôme
                d'ostéopathe D.O. est conforme aux décrets ministériels de 2007 régissant la profession d'ostéopathe en
                France.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🏛️ Agréments officiels</h4>
                  <p>Formations reconnues par les autorités compétentes</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">📋 Conformité réglementaire</h4>
                  <p>Respect des décrets de 2007 sur l'ostéopathie</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">🔄 Formation continue</h4>
                  <p>Mise à jour régulière des compétences</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stone-800 mb-6">Une expertise au service de votre santé</h2>
            <p className="text-lg text-stone-600 mb-8">
              Grâce à ma formation rigoureuse et mes spécialisations certifiées, je peux vous offrir des soins
              ostéopathiques de qualité, adaptés à vos besoins spécifiques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-sage-600 to-sage-600 hover:from-sage-700 hover:to-sage-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Prendre rendez-vous
                </Button>
              </Link>
              <Link href="/aurelie-laurencon">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300"
                >
                  En savoir plus sur mon approche
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
