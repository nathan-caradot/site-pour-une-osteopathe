"use client"

import { motion } from "framer-motion"
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState } from "react"

export default function GaleriePage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      src: "/galerie-portrait-aurelie.webp",
      title: "Portrait professionnel",
      desc: "Aurélie Laurençon, Ostéopathe D.O.",
      category: "Portrait",
    },
    {
      src: "/galerie-pieds-bebe.webp",
      title: "Douceur et délicatesse",
      desc: "L'art de l'ostéopathie pédiatrique en image",
      category: "Pédiatrie",
    },
    {
      src: "/galerie-schema-postural.webp",
      title: "Schémas des déséquilibres posturaux",
      desc: "Illustration médicale des différents types de déséquilibres posturaux",
      category: "Posturologie",
    },
    {
      src: "/galerie-analyse-posturale.webp",
      title: "Analyse posturale technique",
      desc: "Diagramme professionnel d'analyse posturale chez l'enfant",
      category: "Posturologie",
    },
    {
      src: "/galerie-brochure-ktaping.webp",
      title: "Matériel K-Taping®",
      desc: "Brochure officielle de présentation de la technique K-Taping®",
      category: "K-Taping",
    },
    {
      src: "/galerie-plagiocephalie.webp",
      title: "Prévention plagiocéphalie",
      desc: "Sensibilisation et conseils pour protéger la tête des enfants",
      category: "Prévention",
    },
    {
      src: "/galerie-plagiocephalie-oeufs.webp",
      title: "Comprendre la plagiocéphalie",
      desc: "Illustration pédagogique des déformations crâniennes avec statistiques",
      category: "Prévention",
    },
    {
      src: "/galerie-plagiocephalie-mains.webp",
      title: "Protection et prévention",
      desc: "Message de sensibilisation sur l'importance de la prévention",
      category: "Prévention",
    },
    {
      src: "/galerie-developpement-moteur.webp",
      title: "Développement moteur",
      desc: "Les étapes importantes du développement de l'enfant",
      category: "Prévention",
    },
    {
      src: "/galerie-trotteur-danger.webp",
      title: "Prévention des risques",
      desc: "Information sur les dangers du trotteur pour le développement",
      category: "Prévention",
    },
    {
      src: "/galerie-logo-main.webp",
      title: "Symbole de bienveillance",
      desc: "Logo représentant l'accompagnement et le soin",
      category: "Branding",
    },
  ]

  const categories = [
    "Tous",
    "Portrait",
    "Pédiatrie",
    "Posturologie",
    "K-Taping",
    "Prévention",
    "Branding",
  ]
  const [selectedCategory, setSelectedCategory] = useState("Tous")

  const filteredImages =
    selectedCategory === "Tous" ? galleryImages : galleryImages.filter((image) => image.category === selectedCategory)

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1)
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Portrait: "from-sage-500 to-sage-500",
      Pédiatrie: "from-clay-500 to-clay-500",
      Posturologie: "from-sage-500 to-sage-500",
      "K-Taping": "from-sage-500 to-sage-500",
      Prévention: "from-clay-500 to-red-500",
      Artistique: "from-sage-500 to-violet-500",
      Branding: "from-gray-500 to-stone-500",
    }
    return colors[category as keyof typeof colors] || "from-gray-500 to-stone-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-gray-100">
      <Navigation />

      {/* Hero Section */}
      <section id="contenu" className="pt-32 pb-20 bg-gradient-to-br from-sage-50 to-clay-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-sage-500 to-clay-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Camera className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-stone-800">Galerie Photos</h1>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Découvrez mon univers professionnel, mes techniques de soins, mes outils d'analyse et mon approche
              éducative de l'ostéopathie
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-sage-600 to-clay-600 text-white shadow-lg"
                    : "border-sage-300 text-sage-600 hover:bg-sage-50"
                }`}
              >
                {category}
                <span className="ml-2 text-xs bg-white/20 rounded-full px-2 py-1">
                  {category === "Tous"
                    ? galleryImages.length
                    : galleryImages.filter((img) => img.category === category).length}
                </span>
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg bg-white cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(index)}
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="mb-2">
                      <span
                        className={`inline-block bg-gradient-to-r ${getCategoryColor(image.category)} text-white rounded-full px-3 py-1 text-xs font-medium`}
                      >
                        {image.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.desc}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2">
                    <span
                      className={`inline-block bg-gradient-to-r ${getCategoryColor(image.category)} text-white rounded-full px-3 py-1 text-xs font-medium`}
                    >
                      {image.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-stone-800 mb-2">{image.title}</h3>
                  <p className="text-stone-600 text-sm">{image.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal pour afficher les images en grand */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-6xl max-h-[90vh] w-full">
            {/* Boutons de navigation */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
            >
              <X className="w-4 h-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={filteredImages[selectedImage]?.src || "/placeholder.svg"}
                alt={filteredImages[selectedImage]?.title || ""}
                width={1200}
                height={800}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>

            {/* Informations sur l'image */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-2">
                    <span
                      className={`inline-block bg-gradient-to-r ${getCategoryColor(filteredImages[selectedImage]?.category || "")} text-white rounded-full px-3 py-1 text-xs font-medium`}
                    >
                      {filteredImages[selectedImage]?.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{filteredImages[selectedImage]?.title}</h3>
                  <p className="text-sm opacity-90">{filteredImages[selectedImage]?.desc}</p>
                </div>
                <span className="bg-white/20 rounded-full px-3 py-1 text-xs font-medium">
                  {selectedImage + 1} / {filteredImages.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Info Section */}
      <section className="py-20 bg-gradient-to-br from-white to-sage-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-stone-800 mb-6">Une approche complète et documentée</h2>
              <p className="text-lg text-stone-600 leading-relaxed mb-8">
                Cette galerie témoigne de l'étendue de mon expertise : de l'ostéopathie pédiatrique aux bilans
                posturaux, en passant par la prévention et l'éducation. Chaque image reflète mon engagement à offrir des
                soins de qualité et à sensibiliser sur l'importance de la prévention.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-clay-500 to-clay-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👶</span>
                  </div>
                  <h3 className="font-semibold text-stone-800 mb-2">Pédiatrie spécialisée</h3>
                  <p className="text-stone-600 text-sm">Soins adaptés aux nourrissons et enfants</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📐</span>
                  </div>
                  <h3 className="font-semibold text-stone-800 mb-2">Analyse posturale</h3>
                  <p className="text-stone-600 text-sm">Bilans techniques et corrections personnalisées</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-clay-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <h3 className="font-semibold text-stone-800 mb-2">Prévention active</h3>
                  <p className="text-stone-600 text-sm">Sensibilisation et conseils préventifs</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sage-500 to-sage-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="font-semibold text-stone-800 mb-2">Techniques avancées</h3>
                  <p className="text-stone-600 text-sm">K-Taping et méthodes innovantes</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
