"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Baby, CheckCircle, Calendar, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function PediatriePerinatalitePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-clay-50 via-white to-clay-50">
      <Navigation />

      {/* Hero Section */}
      <section id="contenu" className="pt-32 pb-20 bg-gradient-to-br from-clay-50 to-clay-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-clay-500 to-clay-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Baby className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">Pédiatrie et Périnatalité</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Un accompagnement spécialisé et bienveillant pour les futures mamans et les plus petits
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-3xl font-bold text-stone-800 mb-6">Mes services en pédiatrie</h2>
                  <div className="space-y-4">
                    {[
                      "Suivi de grossesse et préparation à l'accouchement",
                      "Troubles du sommeil et coliques du nourrisson",
                      "Plagiocéphalie et torticolis congénital",
                      "Accompagnement post-partum",
                      "Troubles de la succion et de la déglutition",
                      "Reflux gastro-œsophagien du nourrisson",
                      "Troubles du développement psychomoteur",
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-5 h-5 text-clay-600 flex-shrink-0" />
                        <span className="text-stone-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <motion.div
                    className="relative overflow-hidden rounded-2xl shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Image
                      src="/pediadrie.webp"
                      alt="Suivi de grossesse"
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-clay-600/20 to-transparent" />
                  </motion.div>
                  <motion.div
                    className="relative overflow-hidden rounded-2xl shadow-xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Image
                      src="/galerie-pieds-bebe.webp"
                      alt="Photo en noir et blanc des pieds d’un nourrisson"
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-clay-600/20 to-transparent" />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Approach Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-gradient-to-br from-clay-600 to-clay-600 text-white shadow-2xl h-full">
                  <CardContent>
                    <h3 className="text-2xl font-bold mb-6">Mon approche en périnatalité</h3>
                    <div className="space-y-4">
                      <p className="leading-relaxed">
                        L'accompagnement ostéopathique pendant la grossesse permet de soulager les tensions et douleurs
                        liées aux changements corporels, tout en préparant le corps à l'accouchement.
                      </p>
                      <p className="leading-relaxed">
                        Je propose un suivi personnalisé qui s'adapte à chaque trimestre de grossesse, avec des
                        techniques douces et sécurisées.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-gradient-to-br from-clay-600 to-clay-600 text-white shadow-2xl h-full">
                  <CardContent>
                    <h3 className="text-2xl font-bold mb-6">Ostéopathie pédiatrique</h3>
                    <div className="space-y-4">
                      <p className="leading-relaxed">
                        Les nouveau-nés et enfants peuvent présenter des tensions liées à la grossesse ou à
                        l'accouchement. L'ostéopathie pédiatrique utilise des techniques très douces pour libérer ces
                        tensions.
                      </p>
                      <p className="leading-relaxed">
                        Mon approche respectueuse et adaptée permet de traiter efficacement les troubles fonctionnels du
                        nourrisson dans un environnement sécurisant.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* CTA Section */}
            <motion.div
              className="text-center mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Besoin d'un accompagnement spécialisé ?</h3>
              <p className="text-stone-600 mb-8 max-w-2xl mx-auto">
                N'hésitez pas à me contacter pour discuter de vos besoins spécifiques. Je serai ravie de vous
                accompagner dans cette période importante.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-clay-600 to-clay-600 hover:from-clay-700 hover:to-clay-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Prendre rendez-vous
                  </Button>
                </Link>
                <Link href="/aurelie-laurencon">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-clay-600 text-clay-600 hover:bg-clay-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300"
                  >
                    En savoir plus sur mon approche
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
