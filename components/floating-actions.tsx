"use client"

import { MessageCircle, Instagram, Mail } from "lucide-react"

const actions = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/5511986772808?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta",
    color: "bg-green-600 hover:bg-green-500",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/radiestesia",
    color: "bg-pink-600 hover:bg-pink-500",
  },
  {
    icon: Mail,
    label: "E-mail",
    href: "mailto:sintoniaenergetica11@gmail.com",
    color: "bg-primary hover:bg-primary/90",
  },
]

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          target={action.href.startsWith("http") ? "_blank" : undefined}
          rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={`w-14 h-14 rounded-full ${action.color} text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all group`}
          aria-label={action.label}
        >
          <action.icon className="w-6 h-6" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-card text-card-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {action.label}
          </span>
        </a>
      ))}
    </div>
  )
}
