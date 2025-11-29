"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, MapPin, Briefcase } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section Title */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono text-sm">01.</span>
            <h2 className="text-3xl font-bold text-foreground">{t.about.title}</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4 flex justify-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative group"
              >
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-lg overflow-hidden">
                  <Image
                    src="/images/profile.png"
                    alt="Fabien Elyote RANDRIAKAMAMY"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute inset-0 border-2 border-primary rounded-lg translate-x-4 translate-y-4 -z-10 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-5 space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                {t.about.p1}
                <span className="text-primary">{t.about.school}</span>
                {t.about.p1End}
              </p>
              <p className="text-muted-foreground leading-relaxed">{t.about.p2}</p>
              <p className="text-muted-foreground leading-relaxed">
                {t.about.p3Start}
                <span className="text-primary">{t.about.p3Highlight}</span>
                {t.about.p3}
              </p>
            </div>

            {/* Info Cards */}
            <div className="md:col-span-3 space-y-4">
              <div className="glass p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{t.about.formation}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t.about.master}</p>
                <p className="text-xs text-muted-foreground/70">ENI Fianarantsoa</p>
              </div>

              <div className="glass p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{t.about.location}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t.about.country}</p>
              </div>

              <div className="glass p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">{t.about.status}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t.about.available}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
