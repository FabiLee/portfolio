"use client"

import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4" />
      <span className="uppercase">{language}</span>
    </button>
  )
}
