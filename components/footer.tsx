"use client"

import { Briefcase } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <Briefcase className="w-5 h-5" />
            <span className="font-medium">Portfolio</span>
          </Link>

          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Fabien Elyote RANDRIAKAMAMY. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
