import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: "Sintonia Energética | Radiestesia Terapêutica",
  description:
    "Energia, Equilíbrio e Cura - Serviços de Radiestesia Terapêutica, harmonização de chakras, cristais e Reiki em São Paulo.",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#1b0f2e",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
