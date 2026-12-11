"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Download, Baby, Shield, Heart, BookOpen, ExternalLink } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"

export default function RessourcesParentsPage() {
  const ressources = [
    {
      title: "Informations aux parents - Syndrome du bébé secoué",
      description:
        "Guide essentiel de prévention sur les dangers du syndrome du bébé secoué. Document informatif destiné aux maternités et aux parents.",
      icon: Shield,
      type: "PDF - Guide de prévention",
      url: "https://de.cdn-website.com/97922916ad484c67a7606a2fbb4ea5af/files/uploaded/infos-maternites_depliant_secouerbebe.pdf",
      color: "from-red-500 to-clay-500",
      category: "Sécurité",
    },
    {
      title: "Conseils postures et confort du bébé",
      description:
        "Guide pratique avec conseils pour assurer le confort et adopter les bonnes postures pour votre bébé au quotidien.",
      icon: Baby,
      type: "PDF - Guide pratique",
      url: "https://de.cdn-website.com/97922916ad484c67a7606a2fbb4ea5af/files/uploaded/Conseils-aux-parents.pdf",
      color: "from-sage-500 to-sage-500",
      category: "Confort",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-sage-50">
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
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">Ressources pour les Parents</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Guides pratiques et documents informatifs pour accompagner les parents dans le bien-être de leur bébé
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stone-800 mb-6">Information et prévention</h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              En tant qu'ostéopathe spécialisée en pédiatrie, je considère l'information et la prévention comme des
              piliers essentiels de mon accompagnement. Ces ressources vous aideront à mieux comprendre les besoins de
              votre bébé et à adopter les bons gestes au quotidien.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ressources Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-6">Documents à télécharger</h2>
              <p className="text-lg text-stone-600">Guides pratiques élaborés par des professionnels de santé</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {ressources.map((ressource, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <CardContent className="p-0">
                      <div className={`bg-gradient-to-br ${ressource.color} p-6 text-white relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-4">
                            <ressource.icon className="w-12 h-12" />
                            <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium">
                              {ressource.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-2">{ressource.title}</h3>
                          <p className="text-sm opacity-90">{ressource.type}</p>
                        </div>
                      </div>

                      <div className="p-6">
                        <p className="text-stone-600 leading-relaxed mb-6">{ressource.description}</p>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <a href={ressource.url} target="_blank" rel="noopener noreferrer" className="flex-1">
                            <Button
                              className={`w-full bg-gradient-to-r ${ressource.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Télécharger le PDF
                            </Button>
                          </a>
                          <a href={ressource.url} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" className="border-2 hover:bg-stone-50">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Ouvrir
                            </Button>
                          </a>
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

      {/* Conseils Section */}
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
              <Heart className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl font-bold mb-6">L'importance de l'information</h2>
              <p className="text-lg leading-relaxed mb-8">
                Ces documents sont le fruit de l'expertise de professionnels de santé. Ils vous accompagnent dans votre
                rôle de parent en vous donnant les clés pour comprendre et répondre aux besoins de votre enfant. La
                prévention et l'information sont essentielles pour le bien-être de toute la famille.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <Shield className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Prévention</h4>
                  <p>Informations cruciales pour la sécurité de votre bébé</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <Baby className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Confort</h4>
                  <p>Conseils pratiques pour le bien-être quotidien</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                  <Heart className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Accompagnement</h4>
                  <p>Soutien dans votre parcours de parent</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stone-800 mb-6">Besoin de conseils personnalisés ?</h2>
            <p className="text-lg text-stone-600 mb-8">
              Ces ressources complètent un accompagnement personnalisé. N'hésitez pas à me contacter pour toute question
              spécifique concernant votre enfant.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-sage-600 to-sage-600 hover:from-sage-700 hover:to-sage-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Me contacter
                </Button>
              </Link>
              <Link href="/pediatrie-perinatalite">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300"
                >
                  En savoir plus sur la pédiatrie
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
