"use client"

import { X } from "lucide-react"
import Image from "next/image"
import { useEffect } from "react"

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description: string
  fullDescription: string
  images: string[]
}

export function ServiceModal({ isOpen, onClose, title, description, fullDescription, images }: ServiceModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  const formatDescription = (text: string) => {
    return text.split("\n").map((line, index) => {
      if (line.startsWith("•")) {
        return (
          <li key={index} className="ml-4 list-none">
            {line}
          </li>
        )
      }
      if (line.trim() === "") {
        return <br key={index} />
      }
      return (
        <p key={index} className="mb-2">
          {line}
        </p>
      )
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md" onClick={onClose} />

      {/* Modal */}
      <div className="relative glass rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto animate-fade-in-up">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-medium mb-4 text-gradient pr-10">{title}</h2>
          <p className="text-primary text-sm mb-6">{description}</p>

          {/* Images Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden glow-purple">
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`${title} - Imagem ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* Full Description */}
          <div className="space-y-2 text-muted-foreground leading-relaxed">{formatDescription(fullDescription)}</div>

          {/* CTA Button */}
          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/5511986772808?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20o%20serviço%20de%20${encodeURIComponent(title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 glow-purple"
            >
              Agendar Sessão à Distância
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
