"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/lib/language-context"

const experiences = [
  {
    period: "2023 — 2024",
    role: "Stagiaire Sécurité Informatique",
    roleEn: "IT Security Intern",
    company: "CIDST",
    location: "Tsimbazaza",
    description:
      "Sécurisation des serveurs web, analyse de vulnérabilités, déploiement d'IDS/IPS (Snort), recommandations de durcissement et rapport final.",
    descriptionEn:
      "Web server security, vulnerability analysis, IDS/IPS (Snort) deployment, hardening recommendations and final report.",
    tech: ["Apache", "OpenVAS", "Snort", "Linux", "HTTPS"],
  },
  {
    period: "2022 — 2023",
    role: "Projet de fin d'année Master 1",
    roleEn: "Master 1 Final Year Project",
    company: "ENI Fianarantsoa",
    location: "Fianarantsoa",
    description:
      "Conception et réalisation d'une application web pour signalisation et suivi des incidents de sécurité dans les quartiers.",
    descriptionEn:
      "Design and development of a web application for reporting and monitoring security incidents in neighborhoods.",
    tech: ["Web App", "Signalisation", "Sécurité", "Base de données"],
  },
  {
    period: "3 mois",
    periodEn: "3 months",
    role: "Stagiaire SIG",
    roleEn: "GIS Intern",
    company: "Leesotech",
    location: "",
    description: "Travaux sur SIG (Systèmes d'Information Géographique), collecte et traitement de données spatiales.",
    descriptionEn: "Work on GIS (Geographic Information Systems), collection and processing of spatial data.",
    tech: ["SIG", "Données spatiales"],
  },
  {
    period: "En cours",
    periodEn: "Ongoing",
    role: "Freelance / Missions courtes",
    roleEn: "Freelance / Short Missions",
    company: "Indépendant",
    companyEn: "Independent",
    location: "",
    description: "Maintenance PC & mobile, installation de réseaux LAN, diagnostics et réparations.",
    descriptionEn: "PC & mobile maintenance, LAN network installation, diagnostics and repairs.",
    tech: ["Hardware", "LAN", "Diagnostic"],
  },
]

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t, language } = useLanguage()

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono text-sm">04.</span>
            <h2 className="text-3xl font-bold text-foreground">{t.experience.title}</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-8 border-l-2 border-border hover:border-primary/50 transition-colors"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />

                <div className="glass p-6 rounded-xl">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                    <span className="text-sm font-mono text-primary">
                      {language === "en" && exp.periodEn ? exp.periodEn : exp.period}
                    </span>
                    {exp.location && <span className="text-xs text-muted-foreground">• {exp.location}</span>}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {language === "en" ? exp.roleEn : exp.role}{" "}
                    <span className="text-primary">
                      @ {language === "en" && exp.companyEn ? exp.companyEn : exp.company}
                    </span>
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                    {language === "en" ? exp.descriptionEn : exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tech.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
