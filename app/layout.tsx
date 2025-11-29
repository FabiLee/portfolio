import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fabien Elyote RANDRIAKAMAMY | Ingénieur Informatique",
  description:
    "Ingénieur informatique — Sécurité des serveurs web, administration systèmes & réseaux, Data Science, développeur Java/React. Je sécurise, automatise et documente les infrastructures.",
  keywords: [
    "cybersécurité",
    "administration système",
    "réseaux",
    "développement",
    "Java",
    "React",
    "Linux",
    "Data Science",
  ],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
