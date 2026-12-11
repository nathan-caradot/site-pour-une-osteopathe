"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, CheckCircle } from "lucide-react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

export default function BilanPosturalPage() {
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
              <Activity className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">Bilan Postural</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Une analyse complète de votre posture pour optimiser votre équilibre et prévenir les douleurs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Introduction à la posturologie */}
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-stone-800 mb-6">Qu'est-ce que la posturologie ?</h2>
                <p className="text-lg text-stone-600 leading-relaxed max-w-4xl mx-auto">
                  La posturologie est une discipline médicale et paramédicale pluridisciplinaire qui étudie les
                  mécanismes biomécaniques et neuro-physiologiques qui régulent les grands aplombs de l'être humain. La
                  pathologie posturale est un déséquilibre de ces grands aplombs qui génère un excès de contraintes
                  responsables de pathologies musculo-articulaires et d'une modification du schéma moteur.
                </p>
              </div>
            </motion.div>

            {/* Capteurs posturaux */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-8 text-center">Les capteurs posturaux</h2>
              <p className="text-lg text-stone-600 text-center mb-8 max-w-3xl mx-auto">
                Le déséquilibre postural est causé par l'asynchronisme d'un ou de plusieurs capteurs posturaux
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Capteurs podaux", desc: "Récepteurs au niveau des pieds", icon: "🦶" },
                  { title: "Capteurs mandibulaires", desc: "Système de la mâchoire", icon: "🦷" },
                  { title: "Capteurs visuels", desc: "Système oculaire", icon: "👁️" },
                  { title: "Capteurs proprioceptifs", desc: "Récepteurs articulaires", icon: "🦴" },
                  { title: "Capteurs cutanés", desc: "Récepteurs de la peau", icon: "✋" },
                  { title: "Capteurs vestibulaires", desc: "Système de l'équilibre", icon: "👂" },
                ].map((capteur, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="text-4xl mb-4 text-center">{capteur.icon}</div>
                    <h3 className="font-bold text-stone-800 mb-2 text-center">{capteur.title}</h3>
                    <p className="text-stone-600 text-sm text-center">{capteur.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Causes de décompensation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 bg-gradient-to-br from-sage-600 to-sage-600 text-white shadow-2xl h-full">
                  <CardContent>
                    <h3 className="text-2xl font-bold mb-6">Causes de décompensation</h3>
                    <p className="leading-relaxed mb-4">
                      Nous sommes tous asymétriques, résultat de notre constitution, de nos habitudes, de notre mode de
                      vie. Certains compensent cette situation et ne présentent pas de trouble.
                    </p>
                    <div className="space-y-3">
                      {[
                        "Mauvaises postures prolongées et répétées",
                        "Conditions de travail inadaptées",
                        "Traumatismes physiques",
                        "Séquelles de certaines chirurgies",
                      ].map((cause, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-sage-200 flex-shrink-0" />
                          <span className="text-sm">{cause}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex items-center justify-center"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="/therapie2.webp"
                    alt="Bilan postural avec K-taping"
                    width={400}
                    height={500}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-600/20 to-transparent" />
                </div>
              </motion.div>
            </div>

            {/* Symptômes */}
            <motion.div
              className="bg-gradient-to-br from-stone-50 to-gray-100 rounded-3xl p-8 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-6 text-center">
                Symptômes d'un déséquilibre postural
              </h2>
              <p className="text-lg text-stone-600 text-center mb-8 max-w-4xl mx-auto">
                Une symptomatologie très variée est la conséquence d'un déséquilibre postural. Aux fréquentes plaintes
                musculo-squelettiques peuvent s'ajouter des symptômes de déficit perceptif et des troubles cognitifs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-clay-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🦴</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Troubles musculo-squelettiques</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Cervicalgies et céphalées</li>
                    <li>• Lombalgies chroniques</li>
                    <li>• Sciatalgies récurrentes</li>
                    <li>• Dorsalgies et torticolis</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Déficits perceptifs</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Vertiges et déséquilibres</li>
                    <li>• Troubles de la coordination</li>
                    <li>• Maladresse gestuelle</li>
                    <li>• Syndromes vertigineux</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Troubles cognitifs</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Difficultés de concentration</li>
                    <li>• Troubles dyslexiques</li>
                    <li>• Fatigue chronique</li>
                    <li>• Dysgraphie</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Pathologies associées */}
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-8 text-center">
                Pathologies en relation avec un déséquilibre postural
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4">Pathologies courantes</h3>
                  <div className="space-y-3">
                    {[
                      "Lombalgies chroniques, sciatalgies récurrentes",
                      "Hernies discales",
                      "Gonalgie, scapulalgies, coxalgies asymétriques",
                      "Blessures musculaires récidivantes",
                      "Polyalgies et tableaux fibromyalgiques",
                      "Tendinopathies récidivantes",
                      "Entorses récidivantes",
                      "Hypertonies musculaires résistantes",
                    ].map((pathologie, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-4 h-4 text-sage-600 flex-shrink-0 mt-0.5" />
                        <span className="text-stone-700 text-sm">{pathologie}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4">Pathologies spécialisées</h3>
                  <div className="space-y-3">
                    {[
                      "Scolioses",
                      "Épines irritatives calcanéennes",
                      "Syndrome de Morton",
                      "Halux valgus",
                      "Aponévrosites plantaires",
                      "Perte de performance sportive",
                      "Persistance de douleurs après prothèses",
                      '"Mon ostéopathe me remet en place 5-6 fois par an"',
                    ].map((pathologie, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-4 h-4 text-sage-600 flex-shrink-0 mt-0.5" />
                        <span className="text-stone-700 text-sm">{pathologie}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Traitement */}
            <motion.div
              className="bg-gradient-to-br from-sage-600 to-sage-600 text-white rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 text-center">Le traitement postural</h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg leading-relaxed mb-6 text-center">
                  Le traitement postural vise à modifier les entrées du système par manipulation des capteurs posturaux
                  dans le but de reprogrammer au mieux le tonus musculaire. Le but est de soulager les pathologies de
                  contraintes et d'améliorer la performance des capteurs afin d'optimiser le schéma moteur.
                </p>

                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <h3 className="text-xl font-bold mb-4">Approche pluridisciplinaire</h3>
                  <p className="leading-relaxed">
                    La prise en charge du patient postural est le plus souvent pluridisciplinaire, combinant
                    ostéopathie, podologie, orthoptie et autres spécialités selon les besoins spécifiques de chaque
                    patient.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Process Section - garder la section existante */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  step: "1",
                  title: "Évaluation complète",
                  desc: "Analyse posturale globale et identification des capteurs défaillants",
                },
                {
                  step: "2",
                  title: "Traitement personnalisé",
                  desc: "Manipulation des capteurs posturaux et reprogrammation du tonus musculaire",
                },
                {
                  step: "3",
                  title: "Suivi pluridisciplinaire",
                  desc: "Coordination avec d'autres spécialistes si nécessaire pour un traitement optimal",
                },
              ].map((process, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-bold text-stone-800 mb-3">{process.title}</h3>
                  <p className="text-stone-600">{process.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Section */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Besoin d'un bilan postural ?</h3>
              <p className="text-stone-600 mb-8 max-w-2xl mx-auto">
                Si vous souffrez de douleurs chroniques, de troubles de l'équilibre ou de pathologies récidivantes, un
                bilan postural pourrait vous aider à identifier et traiter la cause de vos symptômes.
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
        </div>
      </section>

      <Footer />
    </div>
  )
}
