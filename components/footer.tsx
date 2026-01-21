import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-serif text-xl">✦</span>
            </div>
            <span className="font-serif text-xl font-medium">Sintonia Energética</span>
          </div>

          <p className="text-muted-foreground text-sm flex items-center gap-1.5">
            © 2025 Sintonia Energética • Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> em São Paulo
          </p>

          <div className="flex items-center gap-6">
            <a href="#servicos" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Serviços
            </a>
            <a href="#contato" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Contato
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
