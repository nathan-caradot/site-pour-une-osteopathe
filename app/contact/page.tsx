"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Phone, Mail, MapPin, Clock, Send, NavigationIcon, Car, Bus } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import GoogleMap from "@/components/google-map"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-800 via-stone-700 to-stone-900 text-white">
      <Navigation />

      {/* Hero Section */}
      <section id="contenu" className="pt-32 pb-20 bg-gradient-to-br from-stone-800 to-stone-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Phone className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contactez votre Ostéopathe</h1>
            <p className="text-xl text-stone-300 max-w-3xl mx-auto">
              Prenez rendez-vous pour un accompagnement personnalisé à Saint-Jeoire en Faucigny
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Informations pratiques</h2>

                <div className="space-y-6">
                  {[
                    {
                      icon: MapPin,
                      title: "Adresse",
                      content:
                        "525 Av. des Colombières\nBâtiment Odyssée Ouest - Entrée A\n74490 Saint-Jeoire, France\n\nEntre la caserne des pompiers\net l'ancienne gare",
                    },
                    {
                      icon: Phone,
                      title: "Téléphone",
                      content: "04 50 82 05 41\n06 47 96 25 84",
                    },
                    {
                      icon: Mail,
                      title: "Email",
                      content: "alaurenson.osteo@gmail.com",
                    },
                    {
                      icon: Clock,
                      title: "Horaires d'ouverture",
                      content: "Lundi - Vendredi: 8h00 - 19h00\nSamedi: 8h00 - 12h00\nDimanche: Fermé",
                    },
                  ].map((info, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-stone-300 whitespace-pre-line text-sm">{info.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">Actions rapides</h3>
                <div className="flex flex-col gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="min-h-12 h-auto w-full whitespace-normal bg-sage-700 text-white hover:bg-sage-800 hover:text-white px-4 py-3 text-base rounded-xl"
                  >
                    <a href="tel:0450820541">
                      <Phone className="w-5 h-5 mr-2" />
                      Appeler maintenant
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="min-h-12 h-auto w-full whitespace-normal border-2 border-stone-300 bg-stone-50 text-stone-900 hover:bg-stone-200 hover:text-stone-900 px-4 py-3 text-base rounded-xl"
                  >
                    <a href="mailto:alaurenson.osteo@gmail.com">
                      <Mail className="w-5 h-5 mr-2" />
                      Envoyer un email
                    </a>
                  </Button>

                  <Separator className="bg-white/20 my-4" />

                  <div className="text-center">
                    <p className="text-stone-300 mb-2">Urgences ostéopathiques</p>
                    <p className="text-xl font-bold text-sage-400">24h/24 - 7j/7</p>
                    <p className="text-sm text-stone-400 mt-1">Sur rendez-vous uniquement</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Demande de rendez-vous</h2>
                <p className="text-stone-300 mb-6">
                  Remplissez ce formulaire et je vous recontacterai dans les plus brefs délais pour confirmer votre
                  rendez-vous.
                </p>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Prénom *</label>
                      <Input
                        placeholder="Votre prénom"
                        className="bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Nom *</label>
                      <Input
                        placeholder="Votre nom"
                        className="bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      type="email"
                      placeholder="votre.email@exemple.com"
                      className="bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Téléphone *</label>
                    <Input
                      type="tel"
                      placeholder="06 XX XX XX XX"
                      className="bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="consultation-type" className="block text-sm font-medium mb-2">Type de consultation</label>
                    <select id="consultation-type" name="consultation" className="consultation-select w-full p-3 rounded-lg border border-stone-300 bg-stone-50 text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-300">
                      <option value="">Sélectionnez un type de consultation</option>
                      <option value="generale">Consultation générale</option>
                      <option value="pediatrie">Pédiatrie / Périnatalité</option>
                      <option value="postural">Bilan postural</option>
                      <option value="ktaping">K-Taping</option>
                      <option value="urgence">Urgence</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <Textarea
                      placeholder="Décrivez brièvement votre demande ou vos symptômes..."
                      rows={4}
                      className="bg-stone-50 border-stone-300 text-stone-900 placeholder:text-stone-600"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full min-h-12 h-auto bg-sage-700 text-white hover:bg-sage-800 hover:text-white py-3 text-base rounded-xl transition-colors"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Envoyer la demande
                  </Button>

                  <p className="text-xs text-stone-400 text-center">
                    * Champs obligatoires. Vos données sont protégées et ne seront jamais partagées.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-stone-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Localisation du cabinet</h2>
            <p className="text-stone-300 max-w-2xl mx-auto mb-4">
              Mon cabinet est situé à Saint-Jeoire en Faucigny, entre la caserne des pompiers et l'ancienne gare, à
              proximité de Mieussy et Viuz-en-Sallaz.
            </p>
            <p className="text-stone-400 text-sm">Facilement accessible avec un parking gratuit disponible</p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <GoogleMap className="h-96" />
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-stone-700 rounded-2xl p-6 text-center">
                <Car className="w-12 h-12 text-sage-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">🚗 En voiture</h3>
                <p className="text-stone-300 text-sm mb-2">Parking gratuit disponible</p>
                <p className="text-stone-400 text-xs">
                  Bâtiment Odyssée Ouest - Entrée A<br />
                  Entre caserne des pompiers et ancienne gare
                </p>
              </div>

              <div className="bg-stone-700 rounded-2xl p-6 text-center">
                <Bus className="w-12 h-12 text-sage-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">🚌 Transports</h3>
                <p className="text-stone-300 text-sm mb-2">Arrêt de bus à proximité</p>
                <p className="text-stone-400 text-xs">
                  Lignes desservant Saint-Jeoire
                  <br />
                  Connexions vers Mieussy et Viuz-en-Sallaz
                </p>
              </div>

              <div className="bg-stone-700 rounded-2xl p-6 text-center">
                <NavigationIcon className="w-12 h-12 text-sage-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">📍 Repères</h3>
                <p className="text-stone-300 text-sm mb-2">Localisation facile</p>
                <p className="text-stone-400 text-xs">
                  Entre caserne des pompiers
                  <br />
                  et ancienne gare de Saint-Jeoire
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
