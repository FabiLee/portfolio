export const translations = {
  fr: {
    // Navigation
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Expériences",
      contact: "Contact",
    },
    // Hero
    hero: {
      badge: "~/fabien-elyote",
      title:
        "Ingénieur Informatique — Systèmes & Réseaux, Cybersécurité, Développement, Data Science, Marketing Digital, Agent IA & Community Manager",
      description:
        "Ingénieur en informatique spécialisé en administration système et sécurité des serveurs web. J'aide les organisations à durcir leurs infrastructures, détecter les intrusions et produire des applications robustes et maintenables.",
      discover: "Découvrir",
      downloadCV: "Télécharger CV",
    },
    // About
    about: {
      title: "À propos",
      p1: "Ingénieur en informatique diplômé de l'",
      school: "École Nationale d'Informatique de Fianarantsoa",
      p1End:
        " avec un Master 2. Passionné par la cybersécurité, l'administration système et le développement applicatif.",
      p2: "J'ai mené des missions concrètes : sécurisation de serveurs Apache, analyse de vulnérabilités, déploiement de services réseau (DNS, DHCP, VPN) et développement d'applications Java/TypeScript.",
      p3Highlight: "rigueur opérationnelle",
      p3: " et approche orientée résultats pour produire des solutions efficaces et documentées.",
      p3Start: "Je combine ",
      formation: "Formation",
      master: "Master 2 Informatique",
      location: "Localisation",
      country: "Madagascar",
      status: "Statut",
      available: "Disponible",
    },
    // Skills
    skills: {
      title: "Compétences",
      systems: "Systèmes & Serveurs",
      security: "Sécurité & Audit",
      networks: "Réseaux",
      devTools: "Dev & Outils",
      databases: "Bases de données",
      other: "Autres",
      dataAnalysis: "Data Analysis",
      machineLearning: "Machine Learning",
      dataTools: "Outils Data Science",
      marketingDigital: "Marketing Digital",
      agentAI: "Agent IA",
      communityManager: "Community Manager",
    },
    // Projects
    projects: {
      title: "Projets",
      featured: "Projet Principal",
    },
    // Experience
    experience: {
      title: "Expériences",
    },
    // Contact
    contact: {
      title: "Contact",
      subtitle: "Discutons de votre projet",
      description:
        "Vous avez un projet de sécurisation, de développement ou d'administration système ? N'hésitez pas à me contacter. Je serai ravi d'échanger avec vous.",
      email: "Email",
      phone: "Téléphone",
      name: "Nom",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "votre@email.com",
      message: "Message",
      messagePlaceholder: "Votre message...",
      send: "Envoyer",
      sent: "Message envoyé !",
    },
    // Footer
    footer: {
      rights: "Tous droits réservés.",
    },
  },
  en: {
    // Navigation
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    // Hero
    hero: {
      badge: "~/fabien-elyote",
      title:
        "IT Engineer — Systems & Networks, Cybersecurity, Development, Data Science, Digital Marketing, AI Agent & Community Manager",
      description:
        "IT engineer specialized in system administration and web server security. I help organizations harden their infrastructures, detect intrusions and produce robust, maintainable applications.",
      discover: "Discover",
      downloadCV: "Download CV",
    },
    // About
    about: {
      title: "About",
      p1: "IT engineer graduated from ",
      school: "National School of Computer Science of Fianarantsoa",
      p1End:
        " with a Master's degree. Passionate about cybersecurity, system administration and application development.",
      p2: "I have carried out concrete missions: securing Apache servers, vulnerability analysis, deploying network services (DNS, DHCP, VPN) and developing Java/TypeScript applications.",
      p3Highlight: "operational rigor",
      p3: " and results-oriented approach to produce effective and documented solutions.",
      p3Start: "I combine ",
      formation: "Education",
      master: "Master's in Computer Science",
      location: "Location",
      country: "Madagascar",
      status: "Status",
      available: "Available",
    },
    // Skills
    skills: {
      title: "Skills",
      systems: "Systems & Servers",
      security: "Security & Audit",
      networks: "Networks",
      devTools: "Dev & Tools",
      databases: "Databases",
      other: "Other",
      dataAnalysis: "Data Analysis",
      machineLearning: "Machine Learning",
      dataTools: "Data Science Tools",
      marketingDigital: "Digital Marketing",
      agentAI: "AI Agent",
      communityManager: "Community Manager",
    },
    // Projects
    projects: {
      title: "Projects",
      featured: "Featured Project",
    },
    // Experience
    experience: {
      title: "Experience",
    },
    // Contact
    contact: {
      title: "Contact",
      subtitle: "Let's discuss your project",
      description:
        "Do you have a security, development or system administration project? Feel free to contact me. I would be happy to discuss with you.",
      email: "Email",
      phone: "Phone",
      name: "Name",
      namePlaceholder: "Your name",
      emailPlaceholder: "your@email.com",
      message: "Message",
      messagePlaceholder: "Your message...",
      send: "Send",
      sent: "Message sent!",
    },
    // Footer
    footer: {
      rights: "All rights reserved.",
    },
  },
}

export type Language = "fr" | "en"
export type Translations = typeof translations.fr
