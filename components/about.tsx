"use client"

import { useState } from "react"
import { Sparkles, Heart, Zap } from "lucide-react"
import Image from "next/image"
import { ServiceModal } from "./service-modal"

const features = [
  {
    iconName: "sparkles",
    title: "Energia",
    description: "Trabalho com as energias sutis do corpo para promover o bem-estar integral.",
    image: "/images/gemini-generated-image-74k4wi74k4wi74k4.png",
    fullDescription:
      "A energia vital permeia todos os aspectos da nossa existência. Através de técnicas especializadas de radiestesia, trabalhamos com as energias sutis do corpo físico, emocional e espiritual. Nosso trabalho identifica bloqueios energéticos, pontos de desequilíbrio e áreas que necessitam de atenção especial. Utilizando pêndulos, cristais e gráficos radiônicos, promovemos a circulação saudável da energia vital (prana, chi ou ki) por todo o seu sistema, restaurando a vitalidade e o bem-estar integral. Este processo ajuda a liberar padrões energéticos estagnados, limpar influências negativas e fortalecer seu campo áurico. Nosso atendimento é realizado à distância, permitindo que você receba o tratamento no conforto da sua casa.",
    images: [
      "/images/gemini-generated-image-74k4wi74k4wi74k4.png",
      "/pendulum-energy-reading-spiritual-healing.jpg",
      "/aura-energy-field-colors-healing.jpg",
    ],
  },
  {
    iconName: "heart",
    title: "Equilíbrio",
    description: "Restauração do fluxo energético natural através de técnicas milenares.",
    image: "/balanced-chakras-meditation-harmony-peace.jpg",
    fullDescription:
      "O equilíbrio energético é fundamental para a saúde física, emocional e mental. Quando nossos chakras e meridianos estão em harmonia, experimentamos paz interior, clareza mental e vitalidade. Nossas técnicas milenares de radiestesia terapêutica trabalham para restaurar o fluxo natural de energia em todo o seu ser. Identificamos quais centros energéticos estão hiperativos, bloqueados ou desequilibrados e aplicamos correções específicas através de atendimento à distância. O resultado é uma sensação profunda de bem-estar, redução do estresse e ansiedade, melhora na qualidade do sono e maior conexão consigo mesmo.",
    images: [
      "/balanced-chakras-meditation-harmony-peace.jpg",
      "/yin-yang-balance-energy-spiritual.jpg",
      "/energy-flow-body-meridians-healing.jpg",
    ],
  },
  {
    iconName: "zap",
    title: "Cura",
    image: "/images/aura-20-20capa.jpeg",
    description: "Harmonização profunda dos centros vitais para uma vida mais plena.",
    fullDescription:
      "A verdadeira cura acontece quando harmonizamos todos os níveis do nosso ser - físico, emocional, mental e espiritual. Através da radiestesia terapêutica à distância, acessamos as causas raiz dos desequilíbrios e promovemos uma transformação profunda e duradoura. Trabalhamos com os sete chakras principais e os centros secundários, utilizando cristais programados, gráficos radiônicos e técnicas de canalização de energia universal. Esta harmonização profunda dos centros vitais promove a autocura natural do corpo, libera traumas energéticos armazenados e abre caminho para uma vida mais plena, consciente e alinhada com seu propósito.",
    images: [
      "/images/aura-20-20capa.jpeg",
      "/crystal-healing-spiritual-therapy.jpg",
      "/spiritual-transformation-light-healing.jpg",
    ],
  },
]

function FeatureIcon({ name }: { name: string }) {
  switch (name) {
    case "sparkles":
      return <Sparkles className="w-8 h-8 text-primary" />
    case "heart":
      return <Heart className="w-8 h-8 text-primary" />
    case "zap":
      return <Zap className="w-8 h-8 text-primary" />
    default:
      return <Sparkles className="w-8 h-8 text-primary" />
  }
}

export function About() {
  const [selectedFeature, setSelectedFeature] = useState<(typeof features)[0] | null>(null)

  return (
    <section id="sobre" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-widest uppercase mb-4 block">Sobre Nós</span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6 text-balance">
            O Caminho para o <span className="text-gradient">Equilíbrio Interior</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto text-pretty leading-relaxed">
            A Radiestesia Terapêutica é uma prática milenar que utiliza instrumentos como o pêndulo e cristais para
            identificar e corrigir desequilíbrios energéticos no corpo. Nossa missão é guiá-lo em uma jornada de
            autoconhecimento e cura através da harmonização dos chakras e do campo energético. Todos os atendimentos são
            realizados à distância.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              onClick={() => setSelectedFeature(feature)}
              className="glass rounded-3xl p-8 text-center hover:bg-white/5 transition-all duration-500 hover:-translate-y-2 group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl overflow-hidden relative">
                <Image
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-medium mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              <span className="inline-block mt-4 text-primary text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Clique para saber mais
              </span>
            </div>
          ))}
        </div>
      </div>

      {selectedFeature && (
        <ServiceModal
          isOpen={!!selectedFeature}
          onClose={() => setSelectedFeature(null)}
          title={selectedFeature.title}
          description={selectedFeature.description}
          fullDescription={selectedFeature.fullDescription}
          images={selectedFeature.images}
        />
      )}
    </section>
  )
}
