"use client"

import { useState } from "react"
import Image from "next/image"
import { ServiceModal } from "./service-modal"

const services = [
  {
    image: "/images/gemini-generated-image-74k4wi74k4wi74k4.png",
    title: "Radiestesia Terapêutica",
    description: "Harmonização energética profunda dos centros vitais através de técnicas especializadas à distância.",
    fullDescription:
      "A Radiestesia Terapêutica oferece uma abordagem completa para o equilíbrio energético. Utilizamos pêndulos calibrados e técnicas específicas para avaliar cada um dos sete chakras principais, identificando bloqueios, desequilíbrios e áreas de estagnação energética. O tratamento inclui limpeza energética, desbloqueio dos centros vitais, harmonização entre os chakras e fortalecimento do campo áurico. Esta terapia promove bem-estar físico, emocional e espiritual, ajudando a liberar padrões limitantes e restaurar o fluxo natural de energia vital. Todos os atendimentos são realizados à distância.",
    images: [
      "/images/gemini-generated-image-74k4wi74k4wi74k4.png",
      "/images/chakras-healing-2.jpg",
      "/images/chakras-healing-3.jpg",
    ],
  },
  {
    image: "/images/equilibrio-chakras-com.jpeg",
    title: "Alinhamento e Equilíbrio dos Chakras",
    description: "Integração corpo, mente e espírito com restauração do fluxo energético natural.",
    fullDescription:
      "O Alinhamento e Equilíbrio dos Chakras é uma terapia completa que une duas abordagens essenciais: o equilíbrio energético e o alinhamento espiritual.\n\nQuando os chakras estão equilibrados, a energia vital flui livremente, promovendo saúde, vitalidade e bem-estar em todos os níveis. Este trabalho vai além, buscando alinhar todos os chakras em uma frequência harmônica que potencializa o bem-estar e a evolução espiritual.\n\nO tratamento utiliza pêndulo, cristais e gráficos radiônicos para:\n• Identificar e corrigir desequilíbrios energéticos\n• Corrigir o eixo energético central (sushumna)\n• Alinhar os chakras com a coluna vertebral\n• Harmonizar os chakras com os corpos sutis\n• Promover integração entre corpo, mente e espírito\n\nO resultado é uma sensação profunda de paz interior, clareza emocional, estabilidade mental e conexão espiritual.",
    images: [
      "/images/equilibrio-chakras-com.jpeg",
      "/images/equilibrio-chakras-sem.png",
      "/images/alinhamento-20dos-20chakras-203.jpg",
    ],
  },
  {
    image: "/images/reiki.png",
    title: "Reiki",
    description: "Cura energética através da canalização de energia universal.",
    fullDescription:
      "O Reiki é uma técnica milenar japonesa de cura através da canalização de energia universal. A palavra Reiki significa 'energia vital universal' e esta terapia trabalha para restaurar o fluxo natural desta energia no corpo do paciente. O tratamento promove relaxamento profundo, alívio do estresse, equilíbrio emocional e aceleração dos processos naturais de cura do corpo. O Reiki pode ser combinado com outras técnicas de radiestesia para potencializar os resultados. Atendimento realizado à distância.",
    images: ["/images/reiki.png", "/images/alinhamento-20dos-20chakras-202.png", "/images/cura-202.png"],
  },
  {
    image: "/images/grafico-202.png",
    title: "Gráficos Radiônicos",
    description: "Ferramentas avançadas para emissão e correção energética personalizada.",
    fullDescription:
      "Os Gráficos Radiônicos são ferramentas avançadas de geometria sagrada utilizadas para emissão, captação e correção de energias. Cada gráfico possui um padrão vibracional específico que interage com o campo energético do paciente. Utilizamos diversos gráficos como o Decágono, Anti-Magia, Proteção, Limpeza de Chakras, entre muitos outros. Estas ferramentas permitem trabalhos de limpeza profunda, proteção energética, desbloqueio de situações, harmonização de ambientes e potencialização de objetivos.",
    images: ["/images/grafico-202.png", "/images/cristais-20naturais-203.png", "/images/cura-202.png"],
  },
  {
    image: "/images/crystals-natural.jpg",
    title: "Cristais Naturais",
    description: "Amplificação e equilíbrio das vibrações sutis com pedras energizadas.",
    fullDescription:
      "Os Cristais Naturais são poderosos aliados na terapia energética, cada um com propriedades vibracionais únicas. Quartzo, ametista, turmalina, citrino e muitas outras pedras são utilizadas para amplificar, direcionar e equilibrar as energias do corpo. Os cristais atuam como transformadores e amplificadores energéticos, ajudando a limpar bloqueios, proteger contra energias negativas e potencializar a cura.",
    images: [
      "/images/crystals-natural.jpg",
      "/images/cristais-20naturais-202.png",
      "/images/cristais-20naturais-203.png",
    ],
  },
  {
    image: "/couple-healing-energy-spiritual-relationship-harmo.jpg",
    title: "Harmonização de Relacionamentos",
    description: "Desembaraço de situações, limpeza energética e proteção espiritual do casal.",
    fullDescription:
      "A Harmonização de Relacionamentos trabalha a energia do casal para promover uma conexão mais profunda e saudável. Este tratamento inclui:\n\n• Desembaraço de alguma situação específica\n• Limpeza de pensamentos e sentimentos negativos do campo\n• Perdão\n• Proteção Espiritual do Casal\n• Acelerar atingimento de objetivos materiais\n• Aumentar a vitalidade do Casal",
    images: [
      "/couple-healing-energy-spiritual-relationship-harmo.jpg",
      "/heart-chakra-love-healing-couple-spiritual.jpg",
      "/spiritual-protection-couple-golden-light-energy.jpg",
    ],
  },
  {
    image: "/images/harmoniza-c3-a7-c3-a3o-20familiar.png",
    title: "Harmonização Familiar",
    description: "Harmonização da família para aumentar a sintonia e reduzir conflitos.",
    fullDescription:
      "A Harmonização Familiar trabalha a energia de toda a família para promover paz e união. Este tratamento inclui:\n\n• Harmonização da Família\n• Aumentar a Sintonia entre a Família\n• Reduzir ou eliminar brigas e discussões\n• Harmonizar a Prosperidade\n• Limpeza de pensamentos, sentimentos e crenças negativas do campo\n• Harmonização do Ambiente",
    images: [
      "/images/harmoniza-c3-a7-c3-a3o-20familiar.png",
      "/family-harmony-peace-home-spiritual-healing.jpg",
      "/home-energy-cleansing-spiritual-light-protection.jpg",
    ],
  },
  {
    image: "/home-environment-energy-cleansing-spiritual-space-.jpg",
    title: "Harmonização de Ambientes",
    description: "Limpeza e harmonização energética de espaços físicos.",
    fullDescription:
      "A Harmonização de Ambientes é indicada quando:\n\n• As pessoas se sentem mais cansadas depois que chegam em casa\n• Dormindo mal ou sonhos ruins com frequência\n• Brigas frequentes\n• Quando o ambiente parece mais escuro, mais pesado ou com sensação de que está menor\n• Quando objetos começam a quebrar, lâmpadas queimando\n• Plantas murchas ou morrendo",
    images: [
      "/home-environment-energy-cleansing-spiritual-space-.jpg",
      "/sage-smudging-home-cleansing-spiritual-ritual.jpg",
      "/peaceful-home-light-energy-harmonious-space.jpg",
    ],
  },
  {
    image: "/images/aura-20-20capa.jpeg",
    title: "Aura",
    description: "O envoltório energético que conecta chakras, campo mental, emocional e espiritual.",
    fullDescription:
      "O que é Aura?\n\nÉ o envoltório energético que faz a ligação entre Chakras, campo mental, campo emocional, campo espiritual e corpo físico.\n\nSopro de vida. Sem ela o corpo físico não funciona.\n\nO trabalho com a Aura envolve limpeza, fortalecimento e harmonização deste campo energético vital que nos protege e conecta com todas as dimensões do nosso ser.",
    images: [
      "/images/aura-20-20capa.jpeg",
      "/aura-colors-energy-field-human-body-spiritual.jpg",
      "/aura-cleansing-healing-light-spiritual-therapy.jpg",
    ],
  },
  {
    image: "/images/crencas-limitantes-2.png",
    title: "Tratamento de Crenças Limitantes",
    description: "Ressignificar os padrões invisíveis que travam sua vida.",
    fullDescription:
      "Tratando Crenças Limitantes.\n\nRessignificar os padrões invisíveis que travam sua vida.\n\nOs pensamentos não são só ideias, eles são frequências elétricas e químicas no nosso cérebro e essas frequências moldam o nosso campo energético.\n\nEste tratamento trabalha para identificar e transformar crenças limitantes que impedem seu crescimento e evolução pessoal.",
    images: ["/images/crencas-limitantes-2.png", "/images/crencas-limitantes-3.jpeg", "/images/cura-202.png"],
  },
  {
    image: "/images/divorcio-energetico-1.png",
    title: "Divórcio Energético",
    description: "Capacidade de cortar laços energéticos em todas as áreas da vida.",
    fullDescription:
      "Divórcio Energético é a capacidade que nós temos de cortar laços energéticos.\n\nPodemos realizar o tratamento em todas as áreas da vida:\n\n• Relacionamentos passados\n• Vínculos familiares tóxicos\n• Conexões profissionais negativas\n• Padrões repetitivos de comportamento\n• Ligações energéticas que drenam sua energia\n\nEste processo libera você de conexões que já não servem ao seu bem maior.",
    images: ["/images/divorcio-energetico-1.png", "/images/divorcio-energetico-2.jpeg", "/images/divorcio-energetico-3.jpeg"],
  },
  {
    image: "/images/ansiedade.jpeg",
    title: "Ansiedade",
    description: "Ansiedade é uma emoção que precisa ser tratada de forma integral.",
    fullDescription:
      "Ansiedade é uma emoção.\n\nE emoções não são 'Curadas' por comprimidos.\n\nA Ansiedade não é apenas mental. É corporal.\n\nNosso tratamento aborda a ansiedade de forma integral, trabalhando:\n\n• O campo energético que carrega as emoções\n• Os chakras relacionados ao sistema nervoso\n• Os padrões de pensamento que geram ansiedade\n• A harmonização do corpo físico com o emocional",
    images: ["/images/ansiedade.jpeg", "/images/ansiedade-202.png", "/images/ansiedade-203.png"],
  },
]

export function Services() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)

  return (
    <section
      id="servicos"
      className="py-24 md:py-32 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-widest uppercase mb-4 block">Nossos Serviços</span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6 text-balance">
            Terapias para <span className="text-gradient">Transformação</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubra nossos serviços especializados em harmonização energética - todos realizados à distância
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              onClick={() => setSelectedService(service)}
              className="glass rounded-2xl p-6 cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:bg-white/5 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 transition-colors overflow-hidden bg-primary/20 group-hover:bg-primary/30 relative">
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-medium text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                    {service.description}
                  </p>
                  <span className="inline-block mt-3 text-primary text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    Clique para saber mais
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedService && (
        <ServiceModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={selectedService.title}
          description={selectedService.description}
          fullDescription={selectedService.fullDescription}
          images={selectedService.images}
        />
      )}
    </section>
  )
}
