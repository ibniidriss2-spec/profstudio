import { PlanId, Subject } from "./types";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceLabel: string;
  badge?: string;
  highlight?: boolean;
  limits: {
    maxSavedCourses: number | null;
    maxPdfExportsPerMonth: number | null;
    maxAiGenerationsPerMonth: number | null;
    maxBankImportsPerDay: number | null;
    watermarkOnPdf: boolean;
    customHeaderAndLogo: boolean;
    svgDiagrams: boolean;
    dualStudentTeacherExport: boolean;
    variantGeneratorAB: boolean;
    premiumThemes: boolean;
  };
  features: string[];
}

export const PLANS: Record<PlanId, PlanDefinition> = {
  gratuit: {
    id: "gratuit",
    name: "Gratuit",
    tagline: "Pour découvrir ProfStudio et tester la banque",
    priceMonthly: 0,
    priceLabel: "0 FCFA / 0 €",
    limits: {
      maxSavedCourses: 3,
      maxPdfExportsPerMonth: 5,
      maxAiGenerationsPerMonth: 3,
      maxBankImportsPerDay: 10,
      watermarkOnPdf: true,
      customHeaderAndLogo: false,
      svgDiagrams: false,
      dualStudentTeacherExport: false,
      variantGeneratorAB: false,
      premiumThemes: false,
    },
    features: [
      "Accès au programme officiel de votre pays",
      "Jusqu'à 3 fiches sauvegardées & 5 PDF/mois",
      "10 insertions/jour depuis la banque d'exercices",
      "Éditeur LaTeX, formules chimiques & QCM",
      "3 générations Assistant IA / mois",
    ],
  },
  pro: {
    id: "pro",
    name: "Pro",
    tagline: "Pour les professeurs qui préparent chaque semaine",
    priceMonthly: 12,
    priceLabel: "12 € (7 800 FCFA) / mois",
    badge: "Populaire",
    highlight: true,
    limits: {
      maxSavedCourses: null,
      maxPdfExportsPerMonth: null,
      maxAiGenerationsPerMonth: 50,
      maxBankImportsPerDay: null,
      watermarkOnPdf: false,
      customHeaderAndLogo: true,
      svgDiagrams: true,
      dualStudentTeacherExport: false,
      variantGeneratorAB: false,
      premiumThemes: false,
    },
    features: [
      "Banque complète illimitée (milliers d'exercices & QCM)",
      "Cours, devoirs et exports PDF illimités sans filigrane",
      "En-tête établissement, classe & logo personnalisé",
      "Bibliothèque de schémas scientifiques SVG",
      "50 générations Assistant IA / mois",
    ],
  },
  enseignant_pro: {
    id: "enseignant_pro",
    name: "Enseignant Pro",
    tagline: "Suite complète avec corrigés, variantes A/B & QCM pro",
    priceMonthly: 24,
    priceLabel: "24 € (15 500 FCFA) / mois",
    badge: "Tout inclus",
    limits: {
      maxSavedCourses: null,
      maxPdfExportsPerMonth: null,
      maxAiGenerationsPerMonth: null,
      maxBankImportsPerDay: null,
      watermarkOnPdf: false,
      customHeaderAndLogo: true,
      svgDiagrams: true,
      dualStudentTeacherExport: true,
      variantGeneratorAB: true,
      premiumThemes: true,
    },
    features: [
      "Tout le plan Pro inclus",
      "Assistant IA illimité (Cours, Exercices, Devoirs, QCM)",
      "Double export : Sujet Élève + Corrigé Professeur",
      "Générateur de sujets A / B (contrôles anti-triche)",
      "Thèmes PDF Premium (Académique, Moderne, Minimaliste)",
    ],
  },
};

export const SUBJECT_META: Record<
  Subject,
  {
    label: string;
    shortLabel: string;
    accentColor: string;
    softBg: string;
    borderColor: string;
    badgeText: string;
    description: string;
  }
> = {
  maths: {
    label: "Mathématiques",
    shortLabel: "Maths",
    accentColor: "#2563eb",
    softBg: "#eff6ff",
    borderColor: "#bfdbfe",
    badgeText: "#1d4ed8",
    description: "Analyse, algèbre, géométrie, probabilités & LaTeX",
  },
  physique: {
    label: "Physique",
    shortLabel: "Physique",
    accentColor: "#7c3aed",
    softBg: "#f5f3ff",
    borderColor: "#ddd6fe",
    badgeText: "#6d28d9",
    description: "Mécanique, électricité, optique, ondes & schémas",
  },
  chimie: {
    label: "Chimie",
    shortLabel: "Chimie",
    accentColor: "#0d9488",
    softBg: "#f0fdfa",
    borderColor: "#99f6e4",
    badgeText: "#0f766e",
    description: "Stœchiométrie, pH, oxydoréduction & verrerie",
  },
  svt: {
    label: "SVT / Biologie",
    shortLabel: "SVT / Bio",
    accentColor: "#16a34a",
    softBg: "#f0fdf4",
    borderColor: "#bbf7d0",
    badgeText: "#15803d",
    description: "Cellule, génétique, immunologie, géologie & écologie",
  },
  anglais: {
    label: "Anglais",
    shortLabel: "Anglais",
    accentColor: "#ea580c",
    softBg: "#fff7ed",
    borderColor: "#fed7aa",
    badgeText: "#c2410c",
    description: "Reading comprehension, grammar, vocabulary & essay writing",
  },
  histoire: {
    label: "Histoire-Géographie",
    shortLabel: "Histoire-Géo",
    accentColor: "#b45309",
    softBg: "#fffbeb",
    borderColor: "#fde68a",
    badgeText: "#92400e",
    description: "Histoire africaine & mondiale, géopolitique et cartes",
  },
  francais: {
    label: "Français",
    shortLabel: "Français",
    accentColor: "#db2777",
    softBg: "#fdf2f8",
    borderColor: "#fbcfe8",
    badgeText: "#be185d",
    description: "Commentaire composé, dissertation, grammaire & littérature",
  },
  philosophie: {
    label: "Philosophie",
    shortLabel: "Philo",
    accentColor: "#4f46e5",
    softBg: "#eef2ff",
    borderColor: "#c7d2fe",
    badgeText: "#4338ca",
    description: "Dissertation, explication de texte & repères conceptuels",
  },
};

export const ALL_SUBJECTS: Subject[] = [
  "maths",
  "physique",
  "chimie",
  "svt",
  "anglais",
  "histoire",
  "francais",
  "philosophie",
];
