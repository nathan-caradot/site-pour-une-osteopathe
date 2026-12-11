"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Users, Heart, CheckCircle, Star, Award, GraduationCap, ArrowRight, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function AurelieLaurenconPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-sage-50">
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
            <div className="w-20 h-20 bg-gradient-to-br from-sage-600 to-sage-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-sage-600 to-sage-600 bg-clip-text text-transparent">
              Aurélie Laurençon
            </h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Ostéopathe D.O. passionnée, je vous accompagne avec bienveillance dans votre parcours de santé
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl mb-8">
                <Image
                  src="/profil-de-aurelie.webp"
                  alt="Aurélie Laurençon, Ostéopathe"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <Card className="p-8 shadow-2xl bg-gradient-to-br from-white to-sage-50/50 border-0 -mt-20 relative z-10 mx-4">
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-sage-600 to-sage-600 rounded-full flex items-center justify-center">
                      <Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-stone-800">Aurélie Laurençon</h3>
                      <p className="text-sage-600 font-medium">Ostéopathe D.O.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Users, text: "Tous âges" },
                      { icon: Heart, text: "Approche douce" },
                      { icon: CheckCircle, text: "Écoute attentive" },
                      { icon: Star, text: "Expertise reconnue" },
                    ].map((item, index) => (
                      <motion.div key={index} className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
                        <item.icon className="w-5 h-5 text-sage-600" />
                        <span className="text-stone-700">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-3xl font-bold text-stone-800 mb-6">Mon parcours</h2>
                <div className="space-y-4 text-stone-700 leading-relaxed">
                  <p>
                    Diplômée en ostéopathie, je vous accueille dans mon cabinet à Saint-Jeoire en Faucigny pour vous
                    accompagner dans votre parcours de santé. Mon approche globale et personnalisée s'adapte à chaque
                    patient, du nourrisson à la personne âgée.
                  </p>
                  <p>
                    Passionnée par mon métier, je me forme continuellement pour vous offrir les meilleurs soins. Mes
                    spécialisations en pédiatrie, périnatalité et K-taping me permettent de répondre aux besoins
                    spécifiques de chaque patient.
                  </p>
                </div>
              </div>

              <Card className="p-6 bg-gradient-to-br from-sage-600 to-sage-600 text-white shadow-2xl">
                <CardContent>
                  <h4 className="text-xl font-bold mb-4">Ma philosophie</h4>
                  <p className="leading-relaxed">
                    "L'ostéopathie est un art qui consiste à redonner au corps sa capacité d'auto-guérison en libérant
                    les tensions et en restaurant la mobilité. Chaque patient est unique et mérite une approche
                    personnalisée."
                  </p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Expérience", value: "8+ ans", icon: Award },
                  { title: "Patients", value: "2000+", icon: Users },
                  { title: "Formations", value: "15+", icon: GraduationCap },
                  { title: "Satisfaction", value: "98%", icon: Star },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-lg text-center"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <stat.icon className="w-8 h-8 text-sage-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-stone-800">{stat.value}</div>
                    <div className="text-stone-600 text-sm">{stat.title}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-sage-600 to-sage-600 hover:from-sage-700 hover:to-sage-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Prendre rendez-vous
                  </Button>
                </Link>
                <Link href="/diplomes-formations">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-sage-600 text-sage-600 hover:bg-sage-600 hover:text-white px-8 py-3 rounded-full transition-all duration-300"
                  >
                    Voir mes formations
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 text-stone-800">Mes Spécialisations</h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Des domaines d'expertise pour répondre à tous vos besoins
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Pédiatrie & Périnatalité",
                desc: "Accompagnement des futures mamans et soins spécialisés pour les nourrissons et enfants",
                href: "/pediatrie-perinatalite",
                gradient: "from-clay-500 to-clay-500",
              },
              {
                title: "Bilan Postural",
                desc: "Analyse complète de votre posture et correction des déséquilibres musculo-squelettiques",
                href: "/bilan-postural",
                gradient: "from-sage-500 to-sage-500",
              },
              {
                title: "K-Taping",
                desc: "Technique de bandage thérapeutique pour soutenir, soulager et améliorer la récupération",
                href: "/k-taping",
                gradient: "from-sage-500 to-sage-500",
              },
            ].map((spec, index) => (
              <Link key={index} href={spec.href}>
                <motion.div
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${spec.gradient} rounded-full flex items-center justify-center mb-4`}
                  >
                    <ArrowRight className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-800 mb-3">{spec.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{spec.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
