import type { Language } from "@/context/LanguageContext";
import type { ProjectFilterTag } from "@/data/portfolioData";

export const uiStrings = {
  nav: {
    home: { en: "Home", de: "Start" },
    about: { en: "About", de: "Über mich" },
    skills: { en: "Skills", de: "Skills" },
    projects: { en: "Projects", de: "Projekte" },
    education: { en: "Education", de: "Ausbildung" },
    certifications: { en: "Certifications", de: "Zertifikate" },
    contact: { en: "Contact", de: "Kontakt" },
    downloadCv: { en: "Download CV", de: "CV laden" },
  },
  hero: {
    status: {
      en: "Available for opportunities",
      de: "Verfügbar für Einstiegspositionen",
    },
    greeting: {
      en: "Hi, I'm Adarsh.",
      de: "Hallo, ich bin Adarsh.",
    },
    headlineLines: [
      { en: "Data Analytics.", de: "Datenanalyse." },
      { en: "Data Engineering.", de: "Data Engineering." },
      { en: "Applied AI.", de: "Angewandte KI." },
    ],
    intro: {
      en: "M.Sc. Data Science graduate based in Berlin, Germany. I build reliable data pipelines, interactive dashboards and machine learning solutions for business and industrial problems.",
      de: "M.Sc. Data Science-Absolvent aus Berlin. Ich entwickle zuverlässige Datenpipelines, interaktive Dashboards und Machine-Learning-Lösungen für betriebliche und industrielle Fragestellungen.",
    },
    ctaProjects: {
      en: "Explore My Projects",
      de: "Projekte entdecken",
    },
    ctaCv: {
      en: "Download CV",
      de: "Lebenslauf",
    },
    photoAlt: {
      en: "Portrait photograph of Mamidala Adarsh, Data Science graduate based in Berlin",
      de: "Porträtfoto von Mamidala Adarsh, Data-Science-Absolvent aus Berlin",
    },
  },
  metrics: {
    eyebrow: {
      en: "Project Achievements",
      de: "Projektkennzahlen",
    },
    heading: {
      en: "Verified metrics from independent & academic builds.",
      de: "Nachvollziehbare Kennzahlen aus eigenen & akademischen Projekten.",
    },
    disclaimer: {
      en: "All figures reflect individual portfolio project datasets and local benchmarks — not combined production business claims.",
      de: "Alle Zahlen stammen aus einzelnen Portfolio-Datensätzen und lokalen Benchmarks — keine kombinierten Unternehmenskennzahlen.",
    },
  },
  about: {
    eyebrow: { en: "About Me", de: "Über mich" },
    heading: {
      en: "Turning messy operational data into trustworthy systems.",
      de: "Aus komplexen Betriebsdaten verlässliche Systeme entwickeln.",
    },
    paragraphs: [
      {
        en: "I am a Berlin-based M.Sc. Data Science graduate with a background in Electronics and Communication Engineering and a strong interest in data analytics, data engineering and machine learning.",
        de: "Ich bin M.Sc. Data Science-Absolvent mit Standort Berlin, habe einen Hintergrund in Electronics and Communication Engineering und begeistere mich für Datenanalyse, Data Engineering und Machine Learning.",
      },
      {
        en: "My portfolio covers supply chain analytics, predictive maintenance, enterprise data platforms and time-series forecasting.",
        de: "Mein Portfolio umfasst Supply-Chain-Analytik, vorausschauende Instandhaltung, Enterprise-Datenplattformen und Zeitreihenprognosen.",
      },
      {
        en: "I enjoy transforming raw data into reliable reporting systems, exploring operational problems and developing machine learning solutions that support better decisions.",
        de: "Ich verwandle Rohdaten gern in verlässliche Reportingsysteme, untersuche operative Fragestellungen und entwickle Machine-Learning-Lösungen, die fundierte Entscheidungen unterstützen.",
      },
      {
        en: "My academic research focused on traffic speed forecasting using spatio-temporal graph neural networks.",
        de: "Mein akademischer Forschungsschwerpunkt lag auf Verkehrsgeschwindigkeitsprognosen mit Spatio-Temporal Graph Neural Networks.",
      },
      {
        en: "I am currently seeking entry-level opportunities in Data Analytics, Business Intelligence, Data Engineering and Data Science.",
        de: "Aktuell suche ich Einstiegspositionen in den Bereichen Data Analytics, Business Intelligence, Data Engineering und Data Science.",
      },
    ],
    facts: {
      locationLabel: { en: "Location", de: "Standort" },
      educationLabel: { en: "Education", de: "Abschluss" },
      availabilityLabel: { en: "Availability", de: "Verfügbarkeit" },
      languagesLabel: { en: "Languages", de: "Sprachen" },
    },
  },
  skills: {
    eyebrow: { en: "Technical Skills", de: "Technische Kenntnisse" },
    heading: {
      en: "Tools verified across real portfolio repositories.",
      de: "Technologien aus realen Portfolio-Repositories.",
    },
    subtitle: {
      en: "Grouped by function — focused on practical implementation without arbitrary proficiency percentages.",
      de: "Nach Aufgabenbereich gegliedert — mit Fokus auf praktische Anwendung statt willkürlicher Prozentbalken.",
    },
  },
  featured: {
    eyebrow: { en: "Featured Case Studies", de: "Ausgewählte Fallstudien" },
    heading: {
      en: "Three flagship builds, documented end to end.",
      de: "Drei Leitprojekte, durchgängig dokumentiert.",
    },
    subtitle: {
      en: "Explore real Power BI dashboards, Streamlit applications, Airflow pipelines, API docs and reproducible evaluations.",
      de: "Entdecken Sie echte Power BI-Dashboards, Streamlit-Apps, Airflow-Pipelines, API-Dokumentationen und reproduzierbare Auswertungen.",
    },
    viewCaseStudy: { en: "Read Case Study", de: "Fallstudie öffnen" },
    githubBtn: { en: "GitHub Repository", de: "GitHub-Repository" },
    liveDemoBtn: { en: "Live Demo", de: "Live-Demo" },
    architectureTitle: {
      en: "Interactive System Architecture",
      de: "Interaktive Systemarchitektur",
    },
    architectureHint: {
      en: "Click any stage to inspect its verified role in the pipeline.",
      de: "Klicken Sie auf eine Stufe, um ihre Rolle in der Pipeline anzuzeigen.",
    },
    enlargeHint: {
      en: "Click to enlarge",
      de: "Zum Vergrößern klicken",
    },
  },
  additional: {
    eyebrow: { en: "Additional Projects", de: "Weitere Projekte" },
    heading: {
      en: "More analytics, SQL & academic research.",
      de: "Weitere Analyse-, SQL- & Forschungsprojekte.",
    },
    subtitle: {
      en: "Filter across all 7 portfolio projects by discipline.",
      de: "Filtern Sie alle 7 Portfolio-Projekte nach Fachbereich.",
    },
    showingCount: {
      en: "Showing",
      de: "Angezeigt",
    },
    ofLabel: {
      en: "projects",
      de: "Projekte",
    },
    featuredBadge: {
      en: "Featured Case Study",
      de: "Leitprojekt",
    },
    openCaseStudy: {
      en: "Open Case Study",
      de: "Fallstudie öffnen",
    },
    viewRepo: {
      en: "View Repository",
      de: "Repository ansehen",
    },
    liveApp: {
      en: "Live Dashboard",
      de: "Live-Dashboard",
    },
  },
  filters: {
    "All Projects": { en: "All Projects", de: "Alle Projekte" },
    "Data Analytics": { en: "Data Analytics", de: "Datenanalyse" },
    "Data Engineering": { en: "Data Engineering", de: "Data Engineering" },
    "Machine Learning": { en: "Machine Learning", de: "Machine Learning" },
    "Applied AI": { en: "Applied AI", de: "Angewandte KI" },
    "Business Intelligence": { en: "Business Intelligence", de: "Business Intelligence" },
    Research: { en: "Research", de: "Forschung" },
  } satisfies Record<ProjectFilterTag, { en: string; de: string }>,
  caseStudy: {
    businessProblem: { en: "1. Business Problem", de: "1. Problemstellung" },
    projectObjective: { en: "2. Project Objective", de: "2. Projektziel" },
    dataset: { en: "3. Dataset", de: "3. Datensatz" },
    systemArchitecture: { en: "4. System Architecture", de: "4. Systemarchitektur" },
    technologies: { en: "5. Tools & Technologies", de: "5. Tools & Technologien" },
    implementation: { en: "6. Implementation", de: "6. Umsetzung" },
    gallery: { en: "7. Dashboard Gallery", de: "7. Dashboard-Galerie" },
    evaluation: { en: "8. Model / Performance Evaluation", de: "8. Modell- & Leistungsbewertung" },
    findings: { en: "9. Key Findings", de: "9. Zentrale Ergebnisse" },
    limitations: { en: "10. Limitations", de: "10. Grenzen & Einschränkungen" },
    lessons: { en: "11. Lessons Learned", de: "11. Erkenntnisse" },
    close: { en: "Close case study", de: "Fallstudie schließen" },
  },
  education: {
    eyebrow: { en: "Education & Certifications", de: "Ausbildung & Zertifikate" },
    heading: {
      en: "Academic foundation & verified credentials.",
      de: "Akademische Grundlage & Weiterbildungen.",
    },
    certsTitle: {
      en: "IBM Certifications (Coursera)",
      de: "IBM-Zertifikate (Coursera)",
    },
    credentialPending: {
      en: "Verification link to be added",
      de: "Verifizierungslink folgt",
    },
    verifyBtn: {
      en: "Verify Credential",
      de: "Nachweis prüfen",
    },
  },
  cv: {
    eyebrow: { en: "Curriculum Vitae", de: "Lebenslauf" },
    heading: {
      en: "Role-tailored CVs for recruiters.",
      de: "Rollenbezogene Lebensläufe für Recruiter.",
    },
    subtitle: {
      en: "Dedicated PDF versions aligned to Data Analyst, Data Engineer and Data Scientist roles.",
      de: "Gezielte PDF-Versionen für Positionen als Data Analyst, Data Engineer und Data Scientist.",
    },
    missingBadge: {
      en: "PDF pending upload",
      de: "PDF wird ergänzt",
    },
    downloadBtn: {
      en: "Download PDF",
      de: "PDF herunterladen",
    },
    requestEmail: {
      en: "Request via Email",
      de: "Per E-Mail anfragen",
    },
    missingNote: {
      en: "PDF files are not yet placed in public/cv/. No placeholder downloads are linked — request the latest tailored CV directly by email.",
      de: "Die PDF-Dateien liegen noch nicht unter public/cv/. Es sind keine Platzhalter-Downloads verlinkt — fordern Sie die aktuelle Version gerne direkt per E-Mail an.",
    },
  },
  contact: {
    eyebrow: { en: "Contact", de: "Kontakt" },
    heading: {
      en: "Let's Work Together.",
      de: "Lassen Sie uns zusammenarbeiten.",
    },
    subtitle: {
      en: "Based in Berlin, Germany, and available immediately for opportunities in data analytics, business intelligence, data engineering and machine learning.",
      de: "Ansässig in Berlin und ab sofort verfügbar für Einstiegspositionen in Data Analytics, Business Intelligence, Data Engineering und Machine Learning.",
    },
    copyEmail: { en: "Copy email", de: "E-Mail kopieren" },
    copied: { en: "Email copied", de: "Kopiert" },
    sendEmail: { en: "Send email", de: "E-Mail senden" },
    downloadCv: { en: "Download CV", de: "CV ansehen" },
  },
  footer: {
    tagline: {
      en: "Entry-level portfolio supported by academic and independent projects.",
      de: "Einsteiger-Portfolio auf Basis akademischer und eigenständiger Projekte.",
    },
    backToTop: { en: "Back to top", de: "Nach oben" },
  },
};

export function pick(pair: { en: string; de: string }, lang: Language): string {
  return pair[lang] ?? pair.en;
}
