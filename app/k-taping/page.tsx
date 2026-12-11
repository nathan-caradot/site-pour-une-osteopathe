"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Award, Calendar, ArrowRight, Heart, Zap, Shield, Droplets } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function KTapingPage() {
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
              <Award className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">La thérapie de K-Taping®</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Une thérapie sans médicament à Saint-Jeoire en Faucigny, dans la Haute-Savoie
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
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
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-stone-800 mb-6">Qu'est-ce que le K-Taping® ?</h2>
                <p className="text-lg text-stone-600 leading-relaxed max-w-4xl mx-auto">
                  Le <strong>K-Taping®</strong> est une <strong>thérapie sans médicament</strong> qui accompagne la
                  guérison de nombreuses maladies et qui soulage les douleurs. L'éventail de possibilités comporte entre
                  autres le soin des contractions musculaires, de l'instabilité articulaire, des œdèmes lymphatiques, de
                  l'incontinence et des douleurs de règles.
                </p>
              </div>

              {/* Images showcase */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  className="relative overflow-hidden rounded-2xl shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src="/therapie.webp"
                    alt="K-taping sportif - Tennis"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-600/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold">Sport & Performance</h3>
                    <p className="text-sm opacity-90">Soutien articulaire</p>
                  </div>
                </motion.div>

                <motion.div
                  className="relative overflow-hidden rounded-2xl shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src="/therapie2.webp"
                    alt="K-taping périnatal"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-clay-600/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold">Périnatalité</h3>
                    <p className="text-sm opacity-90">Soutien pendant la grossesse</p>
                  </div>
                </motion.div>

                <motion.div
                  className="relative overflow-hidden rounded-2xl shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src="/therapie3.webp"
                    alt="K-taping thérapeutique"
                    width={300}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-600/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold">Récupération</h3>
                    <p className="text-sm opacity-90">Thérapie de soutien</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Évolution du K-Taping */}
            <motion.div
              className="bg-gradient-to-br from-sage-600 to-sage-600 text-white rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 text-center">Une thérapie moderne en pleine évolution</h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg leading-relaxed mb-6">
                  Le K-Taping® est devenu rapidement un pilier important de la thérapie moderne. Un exemple parmi
                  beaucoup d'autres est le soin post-opératoire de l'ablation mammaire. L'application lymphatique
                  soutient ici efficacement la thérapie entre les séances de drainage lymphatique.
                </p>
                <p className="text-lg leading-relaxed">
                  Ce concept efficace a sa place dans le sport de haut niveau. Le patient garde son entière mobilité, la
                  qualité de vie augmente. L'entraînement reste possible malgré les blessures et les phases de
                  réhabilitation sont réduites. Rares sont les disciplines sportives n'utilisant pas le K-Taping® pour
                  accompagner le sportif pendant l'entraînement, la prévention et la réhabilitation.
                </p>
              </div>
            </motion.div>

            {/* Applications thérapeutiques */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-8 text-center">
                Applications thérapeutiques variées
              </h2>
              <p className="text-lg text-stone-600 text-center mb-8 max-w-3xl mx-auto">
                Les différentes applications du K-Taping® permettent des utilisations thérapeutiques très variées.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: Heart,
                    title: "Amélioration de la fonction musculaire",
                    desc: "En fonction de l'application, un effet tonifiant ou détonifiant est obtenu",
                    color: "from-red-500 to-clay-500",
                  },
                  {
                    icon: Shield,
                    title: "Soutien de l'articulation",
                    desc: "En stimulant les propriocepteurs, le mouvement de l'articulation est amélioré, les applications ligamentaires la stabilisent passivement",
                    color: "from-sage-500 to-sage-500",
                  },
                  {
                    icon: Zap,
                    title: "Réduction de la douleur",
                    desc: "Une diminution de la douleur est obtenue en activant le système antalgique endogène et en stimulant les mécanorécepteurs",
                    color: "from-clay-500 to-clay-500",
                  },
                  {
                    icon: Droplets,
                    title: "Activation du système lymphatique",
                    desc: "Lors d'une rétention de lymphe, le K-Taping® aide à la décongestion en créant plus d'espace entre la peau et la partie lésée",
                    color: "from-sage-500 to-sage-500",
                  },
                ].map((application, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${application.color} rounded-full flex items-center justify-center mb-4`}
                    >
                      <application.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-stone-800 mb-3">{application.title}</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">{application.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Utilisations les plus fréquentes */}
            <motion.div
              className="bg-gradient-to-br from-stone-50 to-gray-100 rounded-3xl p-8 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-8 text-center">
                Les utilisations les plus fréquentes
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
                    <Heart className="w-6 h-6 text-red-500 mr-2" />
                    Amélioration de la fonction musculaire
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    En fonction de l'application, un effet tonifiant ou détonifiant est obtenu. Cette technique permet
                    d'optimiser la performance musculaire et de favoriser la récupération.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
                    <Shield className="w-6 h-6 text-sage-500 mr-2" />
                    Soutien de l'articulation
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    En stimulant les propriocepteurs, le mouvement de l'articulation est amélioré, les applications
                    ligamentaires la stabilisent passivement tout en préservant la mobilité.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
                    <Zap className="w-6 h-6 text-clay-500 mr-2" />
                    Réduction de la douleur
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    Une diminution de la douleur est obtenue en activant le système antalgique endogène et en stimulant
                    les mécanorécepteurs, offrant un soulagement naturel et durable.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center">
                    <Droplets className="w-6 h-6 text-sage-500 mr-2" />
                    Activation du système lymphatique
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    Lors d'une rétention de lymphe, le K-Taping® aide à la décongestion en créant plus d'espace entre la
                    peau et la partie lésée et favorise ainsi une meilleure circulation de la lymphe.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Domaines d'application */}
            <motion.div
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-stone-800 mb-8 text-center">Domaines d'application</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏃‍♂️</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Sport & Performance</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Prévention des blessures</li>
                    <li>• Amélioration des performances</li>
                    <li>• Récupération accélérée</li>
                    <li>• Soutien pendant l'entraînement</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-clay-500 to-clay-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤱</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Périnatalité</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Soutien pendant la grossesse</li>
                    <li>• Soulagement des tensions</li>
                    <li>• Amélioration du confort</li>
                    <li>• Post-partum</li>
                  </ul>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-3">Thérapeutique</h3>
                  <ul className="text-sm text-stone-600 space-y-1">
                    <li>• Contractions musculaires</li>
                    <li>• Instabilité articulaire</li>
                    <li>• Œdèmes lymphatiques</li>
                    <li>• Douleurs chroniques</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-stone-800 mb-6">Découvrez les bienfaits du K-Taping®</h3>
              <p className="text-stone-600 mb-8 max-w-2xl mx-auto">
                Cette technique moderne et efficace peut vous aider à soulager vos douleurs, améliorer vos performances
                et accélérer votre récupération, le tout sans médicament.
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
