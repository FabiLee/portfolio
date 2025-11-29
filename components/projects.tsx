"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, Folder } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

const projects = [
  {
    title: "Sécurisation avancée des serveurs web CIDST",
    titleEn: "Advanced CIDST Web Servers Security",
    period: "Stage 2023–2024",
    periodEn: "Internship 2023–2024",
    description:
      "Audit complet des serveurs web, identification des vulnérabilités avec OpenVAS, configuration et règles Snort pour détection d'attaques, migration d'HTTP vers HTTPS avec Let's Encrypt.",
    descriptionEn:
      "Complete web server audit, vulnerability identification with OpenVAS, Snort configuration and rules for attack detection, HTTP to HTTPS migration with Let's Encrypt.",
    tech: ["Apache", "OpenVAS", "Snort", "Certbot", "Linux"],
    featured: true,
  },
  {
    title: "Client de streaming vidéo avec cache",
    titleEn: "Video Streaming Client with Cache",
    period: "Projet académique",
    periodEn: "Academic Project",
    description:
      "Client/serveur pour streaming vidéo avec cache local côté client pour réduire la latence et la consommation réseau.",
    descriptionEn:
      "Client/server for video streaming with local client-side cache to reduce latency and network consumption.",
    tech: ["Python", "JavaScript", "Sockets", "LRU Cache"],
    github: "#",
  },
  {
    title: "Application Java Desktop (Hibernate + Maven)",
    titleEn: "Java Desktop Application (Hibernate + Maven)",
    period: "Projet universitaire",
    periodEn: "University Project",
    description:
      "Application de gestion (CRUD) utilisant Hibernate pour la persistance et Maven pour la gestion de dépendances.",
    descriptionEn: "Management application (CRUD) using Hibernate for persistence and Maven for dependency management.",
    tech: ["Java", "Hibernate", "Maven", "MySQL"],
    github: "#",
  },
  {
    title: "flox-max.py — Algorithme de flot maximal",
    titleEn: "flox-max.py — Maximum Flow Algorithm",
    period: "Recherche Opérationnelle",
    periodEn: "Operations Research",
    description:
      "Implémentation et démonstration pratique d'un algorithme de flot maximum (Edmonds-Karp) avec interface console et tests.",
    descriptionEn:
      "Implementation and practical demonstration of a maximum flow algorithm (Edmonds-Karp) with console interface and tests.",
    tech: ["Python"],
    github: "#",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t, language } = useLanguage()

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="flex items-center gap-4 mb-12 max-w-4xl mx-auto">
            <span className="text-primary font-mono text-sm">03.</span>
            <h2 className="text-3xl font-bold text-foreground">{t.projects.title}</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Featured Project */}
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-4xl mx-auto mb-12"
              >
                <div className="glass p-8 rounded-xl border-primary/20 hover:border-primary/40 transition-all duration-300">
                  <span className="text-primary font-mono text-sm mb-2 block">{t.projects.featured}</span>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {language === "en" ? project.titleEn : project.title}
                  </h3>
                  <span className="text-muted-foreground text-sm mb-4 block">
                    {language === "en" ? project.periodEn : project.period}
                  </span>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {language === "en" ? project.descriptionEn : project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

          {/* Other Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects
              .filter((p) => !p.featured)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="glass p-6 rounded-xl hover:border-primary/30 transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Folder className="w-10 h-10 text-primary" />
                    <div className="flex items-center gap-3">
                      {project.github && (
                        <Link
                          href={project.github}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Github className="w-5 h-5" />
                        </Link>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {language === "en" ? project.titleEn : project.title}
                  </h3>
                  <span className="text-xs text-muted-foreground/70 mb-3">
                    {language === "en" ? project.periodEn : project.period}
                  </span>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {language === "en" ? project.descriptionEn : project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs font-mono text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
