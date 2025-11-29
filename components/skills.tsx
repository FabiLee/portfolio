"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Server,
  Shield,
  Network,
  Code,
  Database,
  Wrench,
  BarChart3,
  Brain,
  Laptop,
  Megaphone,
  Bot,
  Users,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  const skillCategories = [
    {
      icon: Server,
      title: t.skills.systems,
      skills: ["Linux (Debian/Ubuntu)", "Windows Server", "Apache", "Nginx"],
    },
    {
      icon: Shield,
      title: t.skills.security,
      skills: ["OpenVAS", "Nessus", "Snort (IDS/IPS)", "Durcissement Apache", "HTTPS/Certificats"],
    },
    {
      icon: Network,
      title: t.skills.networks,
      skills: ["VLAN", "Routage", "NAT", "VPN", "DHCP", "DNS", "VoIP"],
    },
    {
      icon: Code,
      title: t.skills.devTools,
      skills: ["PHP", "Python", "Java (Hibernate, Maven)", "React + TypeScript", "Node.js", "Git", "Docker"],
    },
    {
      icon: Database,
      title: t.skills.databases,
      skills: ["PostgreSQL", "MySQL / MariaDB", "phpMyAdmin"],
    },
    {
      icon: BarChart3,
      title: t.skills.dataAnalysis,
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly / Dash"],
    },
    {
      icon: Brain,
      title: t.skills.machineLearning,
      skills: ["scikit-learn", "XGBoost", "LightGBM", "Régression", "Random Forest", "KNN / SVM", "K-means / PCA"],
    },
    {
      icon: Laptop,
      title: t.skills.dataTools,
      skills: ["Jupyter Notebook", "Google Colab", "VS Code / PyCharm", "Excel", "Git / GitHub"],
    },
    {
      icon: Megaphone,
      title: t.skills.marketingDigital,
      skills: ["SEO / SEA", "Google Ads", "Facebook Ads", "Email Marketing", "Content Strategy", "Analytics"],
    },
    {
      icon: Bot,
      title: t.skills.agentAI,
      skills: ["ChatGPT / GPT-4", "Claude AI", "Prompt Engineering", "Automatisation IA", "Chatbots", "LangChain"],
    },
    {
      icon: Users,
      title: t.skills.communityManager,
      skills: [
        "Gestion réseaux sociaux",
        "Création de contenu",
        "Engagement",
        "Planification",
        "Analytics Social",
        "Modération",
      ],
    },
    {
      icon: Wrench,
      title: t.skills.other,
      skills: ["Maintenance mobile", "Hardware", "Diagnostic"],
    },
  ]

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="flex items-center gap-4 mb-12 max-w-4xl mx-auto">
            <span className="text-primary font-mono text-sm">02.</span>
            <h2 className="text-3xl font-bold text-foreground">{t.skills.title}</h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <category.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
