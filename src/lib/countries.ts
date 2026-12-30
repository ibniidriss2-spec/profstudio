import { Subject } from "./types";

export interface CountryConfig {
  code: string;
  name: string;
  flag: string;
  region: "Afrique de l'Ouest" | "Afrique Centrale" | "Maghreb & Océan Indien" | "Europe & Amérique";
  regionBucket: "afrique" | "europe" | "amerique";
  ministry: string;
  exams: string;
  levels: string[];
  defaultLevel: string;
}

export const COUNTRIES: CountryConfig[] = [
  // Afrique de l'Ouest
  {
    code: "SN",
    name: "Sénégal",
    flag: "🇸🇳",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Sénégal)",
    exams: "BFEM • Baccalauréat (S1, S2, L)",
    levels: ["6ème", "5ème", "4ème", "3ème (BFEM)", "Seconde S", "Seconde L", "Première S1", "Première S2", "Première L", "Terminale S1", "Terminale S2", "Terminale L"],
    defaultLevel: "Terminale S2",
  },
  {
    code: "CI",
    name: "Côte d'Ivoire",
    flag: "🇨🇮",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "MENA — Approche Par Compétences (APC)",
    exams: "BEPC • Baccalauréat (C, D, A)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C", "Seconde A", "Première C", "Première D", "Première A", "Terminale C", "Terminale D", "Terminale A"],
    defaultLevel: "Terminale D",
  },
  {
    code: "ML",
    name: "Mali",
    flag: "🇲🇱",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Mali)",
    exams: "DEF • Baccalauréat (TSE, TSEXP, TSS, TLL)",
    levels: ["7ème année", "8ème année", "9ème année (DEF)", "10ème année", "11ème Sciences", "Terminale TSE", "Terminale TSEXP", "Terminale TSS", "Terminale TLL"],
    defaultLevel: "Terminale TSE",
  },
  {
    code: "BF",
    name: "Burkina Faso",
    flag: "🇧🇫",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "MENAPLN — Burkina Faso",
    exams: "BEPC • Baccalauréat (C, D, A)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C", "Seconde A", "Première C", "Première D", "Première A", "Terminale C", "Terminale D", "Terminale A"],
    defaultLevel: "Terminale D",
  },
  {
    code: "BJ",
    name: "Bénin",
    flag: "🇧🇯",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "MEMP / MESTFP — Approche Par Compétences",
    exams: "BEPC • Baccalauréat (C, D, A, B)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C", "Seconde D", "Première C", "Première D", "Terminale C", "Terminale D", "Terminale A", "Terminale B"],
    defaultLevel: "Terminale D",
  },
  {
    code: "TG",
    name: "Togo",
    flag: "🇹🇬",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "MEPSTA — Togo",
    exams: "BEPC • Baccalauréat (C, D, A4)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde S", "Seconde L", "Première D", "Première C", "Terminale C", "Terminale D", "Terminale A4"],
    defaultLevel: "Terminale D",
  },
  {
    code: "NE",
    name: "Niger",
    flag: "🇳🇪",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Niger)",
    exams: "BEPC • Baccalauréat (C, D, A)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C", "Seconde A", "Première C", "Première D", "Terminale C", "Terminale D", "Terminale A"],
    defaultLevel: "Terminale D",
  },
  {
    code: "GN",
    name: "Guinée",
    flag: "🇬🇳",
    region: "Afrique de l'Ouest",
    regionBucket: "afrique",
    ministry: "MEPU-A — Guinée",
    exams: "BEPC • Baccalauréat (SM, SE, SS)",
    levels: ["7ème année", "8ème année", "9ème année", "10ème année (BEPC)", "11ème SM", "11ème SE", "Terminale SM", "Terminale SE", "Terminale SS"],
    defaultLevel: "Terminale SM",
  },

  // Afrique Centrale
  {
    code: "CM",
    name: "Cameroun",
    flag: "🇨🇲",
    region: "Afrique Centrale",
    regionBucket: "afrique",
    ministry: "MINESEC — Approche Par Compétences (APC)",
    exams: "BEPC • Probatoire • Baccalauréat (C, D, A4)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C", "Seconde A", "Première C", "Première D", "Terminale C", "Terminale D", "Terminale E", "Terminale A4"],
    defaultLevel: "Terminale D",
  },
  {
    code: "CD",
    name: "RD Congo",
    flag: "🇨🇩",
    region: "Afrique Centrale",
    regionBucket: "afrique",
    ministry: "EPST — Programme National RDC",
    exams: "TENASOSP • Examen d'État (EXETAT)",
    levels: ["7ème EB", "8ème EB", "1ère Humanités", "2ème Humanités", "3ème Humanités", "4ème Humanités (EXETAT)"],
    defaultLevel: "4ème Humanités (EXETAT)",
  },
  {
    code: "GA",
    name: "Gabon",
    flag: "🇬🇦",
    region: "Afrique Centrale",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Gabon)",
    exams: "BEPC • Baccalauréat (C, D, B, A1)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde S/LE", "Première S/B", "Terminale D/C"],
    defaultLevel: "Terminale D/C",
  },
  {
    code: "CG",
    name: "Congo-Brazzaville",
    flag: "🇨🇬",
    region: "Afrique Centrale",
    regionBucket: "afrique",
    ministry: "MEPSA — Congo",
    exams: "BEPC • Baccalauréat (C, D, A)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde C/A", "Première D/C", "Terminale D/C"],
    defaultLevel: "Terminale D/C",
  },
  {
    code: "TD",
    name: "Tchad",
    flag: "🇹🇩",
    region: "Afrique Centrale",
    regionBucket: "afrique",
    ministry: "MENPC — Tchad",
    exams: "BEF • Baccalauréat (C, D, A4)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEF)", "Seconde S", "Seconde L", "Première C", "Première D", "Première E", "Terminale C", "Terminale D", "Terminale E", "Terminale A4"],
    defaultLevel: "Terminale D",
  },

  // Maghreb & Océan Indien
  {
    code: "MA",
    name: "Maroc",
    flag: "🇲🇦",
    region: "Maghreb & Océan Indien",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Maroc — BIOF)",
    exams: "Brevet (3AC) • Régional (1ère Bac) • National (2ème Bac)",
    levels: ["1ère AC", "2ème AC", "3ème AC", "Tronc Commun Sciences", "1ère Bac (SM / PC / SVT)", "2ème Bac (SM / PC / SVT)"],
    defaultLevel: "2ème Bac (SM / PC / SVT)",
  },
  {
    code: "TN",
    name: "Tunisie",
    flag: "🇹🇳",
    region: "Maghreb & Océan Indien",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation (Tunisie)",
    exams: "9ème de base • Baccalauréat (Maths, Sc. Exp, Tech)",
    levels: ["7ème de base", "8ème de base", "9ème de base", "1ère Secondaire", "2ème Sciences", "3ème Sciences", "4ème Bac Sciences"],
    defaultLevel: "4ème Bac Sciences",
  },
  {
    code: "DZ",
    name: "Algérie",
    flag: "🇩🇿",
    region: "Maghreb & Océan Indien",
    regionBucket: "afrique",
    ministry: "Ministère de l'Éducation nationale (Algérie)",
    exams: "BEM • Baccalauréat (SE, M, TM)",
    levels: ["1AM", "2AM", "3AM", "4AM (BEM)", "1AS Sciences", "2AS Sciences", "3AS (BAC)"],
    defaultLevel: "3AS (BAC)",
  },
  {
    code: "MG",
    name: "Madagascar",
    flag: "🇲🇬",
    region: "Maghreb & Océan Indien",
    regionBucket: "afrique",
    ministry: "MEN — Madagascar",
    exams: "BEPC • Baccalauréat (S, D, C, L)",
    levels: ["6ème", "5ème", "4ème", "3ème (BEPC)", "Seconde", "Première S/L", "Terminale S/D/C"],
    defaultLevel: "Terminale S/D/C",
  },

  // Europe & Amérique Francophone
  {
    code: "FR",
    name: "France",
    flag: "🇫🇷",
    region: "Europe & Amérique",
    regionBucket: "europe",
    ministry: "Ministère de l'Éducation nationale (Éduscol)",
    exams: "DNB (Brevet) • Baccalauréat Général / Techno",
    levels: ["6ème", "5ème", "4ème", "3ème (DNB)", "Seconde", "Première Spécialité", "Terminale Spécialité"],
    defaultLevel: "Terminale Spécialité",
  },
  {
    code: "BE",
    name: "Belgique (FWB)",
    flag: "🇧🇪",
    region: "Europe & Amérique",
    regionBucket: "europe",
    ministry: "Fédération Wallonie-Bruxelles",
    exams: "CE1D • CESS",
    levels: ["1ère Secondaire", "2ème Secondaire (CE1D)", "3ème Secondaire", "4ème Secondaire", "5ème Secondaire", "6ème Secondaire (CESS)"],
    defaultLevel: "6ème Secondaire (CESS)",
  },
  {
    code: "CH",
    name: "Suisse romande",
    flag: "🇨🇭",
    region: "Europe & Amérique",
    regionBucket: "europe",
    ministry: "Plan d'études romand (PER) / Maturité",
    exams: "Certificat d'études • Maturité gymnasiale",
    levels: ["9e CO", "10e CO", "11e CO", "1ère Gymnase", "2ème Gymnase", "3ème/4ème Maturité"],
    defaultLevel: "3ème/4ème Maturité",
  },
  {
    code: "CA",
    name: "Canada (Québec)",
    flag: "🇨🇦",
    region: "Europe & Amérique",
    regionBucket: "amerique",
    ministry: "Ministère de l'Éducation du Québec (PFEQ)",
    exams: "Épreuves ministérielles (Sec. 4 & 5)",
    levels: ["Secondaire 1", "Secondaire 2", "Secondaire 3", "Secondaire 4 (SN/CST)", "Secondaire 5 (Chimie/Physique/Maths)"],
    defaultLevel: "Secondaire 5 (Chimie/Physique/Maths)",
  },
];

export function getCountryByCode(code: string): CountryConfig {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}

export interface CurriculumChapter {
  id: string;
  title: string;
  competencies: string[];
  hours: string;
  keyNotions: string[];
}

export const COUNTRY_CURRICULUM_OVERRIDES: Partial<
  Record<string, Partial<Record<Subject, CurriculumChapter[]>>>
> = {
  SN: {
    histoire: [
      {
        id: "sn-hist-1",
        title: "Les civilisations négro-africaines et les grands empires (Ghana, Mali, Songhaï)",
        competencies: [
          "Analyser l'organisation politique et économique des empires ouest-africains",
          "Exploiter des sources historiques (Al-Bakri, Ibn Battuta, Tarikh es-Soudan)",
        ],
        hours: "4 h",
        keyNotions: ["Soundiata Keïta", "Kankou Moussa", "Tombouctou", "Commerce transsaharien"],
      },
      {
        id: "sn-hist-2",
        title: "La traite négrière et l'esclavage : conséquences en Afrique et dans le monde",
        competencies: [
          "Distinguer traite transatlantique, traite transsaharienne et traite orientale",
          "Mesurer l'impact démographique, économique et culturel sur le Sénégal et l'Afrique",
        ],
        hours: "4 h",
        keyNotions: ["Commerce triangulaire", "Île de Gorée", "Abolitions", "Résistances"],
      },
      {
        id: "sn-hist-3",
        title: "Décolonisation et indépendances en Afrique noire francophone (1945–1960)",
        competencies: [
          "Expliquer le rôle de la Conférence de Brazzaville, de la Loi-Cadre et de la Communauté",
          "Comparer les voies d'accès à l'indépendance (Sénégal, Guinée, Mali)",
        ],
        hours: "6 h",
        keyNotions: ["Léopold Sédar Senghor", "Fédération du Mali", "Loi-Cadre 1956", "Négritude"],
      },
    ],
    svt: [
      {
        id: "sn-svt-1",
        title: "Le système nerveux et la communication nerveuse",
        competencies: [
          "Identifier les structures de l'arc réflexe médullaire",
          "Expliquer la genèse et la propagation du potentiel d'action",
        ],
        hours: "6 h",
        keyNotions: ["Neurone", "Synapse", "Potentiel de repos", "Potentiel d'action"],
      },
      {
        id: "sn-svt-2",
        title: "Immunologie : le soi, le non-soi et la réponse immunitaire",
        competencies: [
          "Décrire le mécanisme de la réponse immunitaire à médiation humorale et cellulaire",
          "Expliquer le mode d'action du VIH sur les lymphocytes T4",
        ],
        hours: "6 h",
        keyNotions: ["Antigène", "Anticorps", "Lymphocytes B & T", "Vaccination"],
      },
    ],
    anglais: [
      {
        id: "sn-ang-1",
        title: "Education, Youth Employment & Entrepreneurship in West Africa",
        competencies: [
          "Read and analyze newspaper articles on youth innovation",
          "Master Conditional sentences (Type 1, 2, 3) and Passive Voice",
        ],
        hours: "4 h",
        keyNotions: ["Vocational training", "If-clauses", "Passive voice", "Opinion essay"],
      },
      {
        id: "sn-ang-2",
        title: "Environment, Climate Change & Green Economy",
        competencies: [
          "Discuss coastal erosion and renewable energy challenges",
          "Use modal verbs of obligation and probability accurately",
        ],
        hours: "4 h",
        keyNotions: ["Coastal erosion", "Great Green Wall", "Modals", "Cause & consequence linkers"],
      },
    ],
  },
  CI: {
    histoire: [
      {
        id: "ci-hist-1",
        title: "La Côte d'Ivoire précoloniale : peuplement et aires culturelles",
        competencies: [
          "Localiser les grands groupes culturels (Akan, Krou, Mandé, Voltaïque)",
          "Décrire l'organisation sociale des royaumes (Sanwi, Abron, Kong)",
        ],
        hours: "4 h",
        keyNotions: ["Aires culturelles", "Royaume du Sanwi", "Empire de Kong"],
      },
      {
        id: "ci-hist-2",
        title: "La marche vers l'indépendance de la Côte d'Ivoire (1944–1960)",
        competencies: [
          "Analyser le rôle du SAA et du PDCI-RDA dans l'émancipation politique",
          "Expliquer la portée de la proclamation d'indépendance du 7 août 1960",
        ],
        hours: "5 h",
        keyNotions: ["Félix Houphouët-Boigny", "PDCI-RDA", "Loi Houphouët-Boigny 1946", "7 août 1960"],
      },
    ],
    anglais: [
      {
        id: "ci-ang-1",
        title: "Women Empowerment & Human Rights (APC)",
        competencies: [
          "Extract main ideas from an authentic text on gender equality",
          "Express wishes and regrets (I wish / If only) and reported speech",
        ],
        hours: "4 h",
        keyNotions: ["Empowerment", "Reported speech", "I wish / If only", "Paragraph writing"],
      },
    ],
  },
  CM: {
    histoire: [
      {
        id: "cm-hist-1",
        title: "Le Cameroun sous tutelle et la marche vers l'indépendance et la réunification",
        competencies: [
          "Distinguer les statuts du Cameroun oriental (France) et occidental (Royaume-Uni)",
          "Expliquer le plébiscite de 1961 et l'État fédéral",
        ],
        hours: "5 h",
        keyNotions: ["SDN / ONU", "Ruben Um Nyobè", "Ahmadou Ahidjo", "Réunification 1961"],
      },
    ],
    svt: [
      {
        id: "cm-svt-1",
        title: "Géodynamique interne et ressources minières du Cameroun",
        competencies: [
          "Expliquer la formation de la ligne volcanique du Cameroun (Mont Cameroun)",
          "Identifier les risques géologiques (lacs Nyos et Monoun)",
        ],
        hours: "4 h",
        keyNotions: ["Ligne du Cameroun", "Tectonique des plaques", "Volcanisme", "Prévention"],
      },
    ],
  },
  MA: {
    maths: [
      {
        id: "ma-math-1",
        title: "Limites, continuité et dérivation des fonctions (2ème Bac BIOF)",
        competencies: [
          "Appliquer le théorème des valeurs intermédiaires (TVI)",
          "Étudier les branches infinies et la convexité d'une courbe",
        ],
        hours: "8 h",
        keyNotions: ["TVI", "Fonction réciproque", "Théorème de Rolle", "Branches infinies"],
      },
      {
        id: "ma-math-2",
        title: "Nombres complexes et géométrie dans le plan",
        competencies: [
          "Passer de la forme algébrique à la forme trigonométrique et exponentielle",
          "Résoudre des équations du second degré dans ℂ et interpréter géométriquement",
        ],
        hours: "8 h",
        keyNotions: ["Module & argument", "Formule de Moivre", "Formule d'Euler", "Transformations"],
      },
    ],
  },
};

export const DEFAULT_CURRICULUM_BY_SUBJECT: Record<Subject, CurriculumChapter[]> = {
  maths: [
    {
      id: "def-m-1",
      title: "Dérivation, tangentes et étude complète de fonctions",
      competencies: [
        "Calculer des dérivées de fonctions composées, produits et quotients",
        "Dresser le tableau de variations et déterminer les extremums",
      ],
      hours: "6 h",
      keyNotions: ["Nombre dérivé", "Tangente", "Signe de f'(x)", "Extremums"],
    },
    {
      id: "def-m-2",
      title: "Suites numériques (arithmétiques, géométriques et récurrence)",
      competencies: [
        "Démontrer une propriété par récurrence",
        "Étudier la convergence et calculer la limite d'une suite",
      ],
      hours: "6 h",
      keyNotions: ["Raisonnement par récurrence", "Suite géométrique", "Limite", "Somme des termes"],
    },
    {
      id: "def-m-3",
      title: "Probabilités conditionnelles et lois de probabilité",
      competencies: [
        "Construire un arbre pondéré et appliquer la formule des probabilités totales",
        "Calculer l'espérance et la variance d'une variable aléatoire",
      ],
      hours: "5 h",
      keyNotions: ["Arbre pondéré", "Indépendance", "Loi binomiale", "Espérance"],
    },
  ],
  physique: [
    {
      id: "def-p-1",
      title: "Lois de l'électricité : Loi d'Ohm, mailles et nœuds",
      competencies: [
        "Tracer la caractéristique U = f(I) d'un dipôle ohmique",
        "Appliquer les lois de Kirchhoff dans un circuit mixte",
      ],
      hours: "4 h",
      keyNotions: ["Tension", "Intensité", "Résistance", "Effet Joule"],
    },
    {
      id: "def-p-2",
      title: "Mécanique : Lois de Newton et énergie mécanique",
      competencies: [
        "Réaliser le bilan des forces et appliquer le principe fondamental de la dynamique",
        "Exploiter la conservation de l'énergie mécanique",
      ],
      hours: "6 h",
      keyNotions: ["Référentiel galiléen", "2e loi de Newton", "Travail d'une force", "Énergie cinétique"],
    },
    {
      id: "def-p-3",
      title: "Ondes mécaniques, sonores et optique géométrique",
      competencies: [
        "Relier célérité, longueur d'onde et fréquence (λ = v · T)",
        "Construire l'image d'un objet à travers une lentille convergente",
      ],
      hours: "5 h",
      keyNotions: ["Longueur d'onde", "Période", "Lentille mince", "Relation de conjugaison"],
    },
  ],
  chimie: [
    {
      id: "def-c-1",
      title: "Quantité de matière, stœchiométrie et tableau d'avancement",
      competencies: [
        "Équilibrer une équation de réaction chimique",
        "Identifier le réactif limitant et déterminer l'avancement maximal xmax",
      ],
      hours: "4 h",
      keyNotions: ["Mole", "Masse molaire", "Concentration", "Tableau d'avancement"],
    },
    {
      id: "def-c-2",
      title: "Titrages acido-basiques et suivi pH-métrique",
      competencies: [
        "Écrire l'équation support du titrage et justifier le caractère total et rapide",
        "Déterminer le volume équivalent VE et la concentration inconnue",
      ],
      hours: "5 h",
      keyNotions: ["pH", "Couple acide/base", "Équivalence", "Burette graduée"],
    },
    {
      id: "def-c-3",
      title: "Oxydoréduction et piles électrochimiques",
      competencies: [
        "Écrire les demi-équations électroniques et l'équation bilan",
        "Déterminer la polarité d'une pile et le sens de circulation des électrons",
      ],
      hours: "5 h",
      keyNotions: ["Oxydant", "Réducteur", "Nombre d'oxydation", "Pont salin"],
    },
  ],
  svt: [
    {
      id: "def-s-1",
      title: "Organisation cellulaire, métabolisme et mitose",
      competencies: [
        "Identifier les organites de la cellule eucaryote et leurs fonctions",
        "Décrire les étapes de la mitose et le cycle cellulaire",
      ],
      hours: "5 h",
      keyNotions: ["Noyau", "Mitochondrie", "Phase S", "Chromosomes"],
    },
    {
      id: "def-s-2",
      title: "Expression du patrimoine génétique et synthèse des protéines",
      competencies: [
        "Expliquer la transcription de l'ADN en ARNm et la traduction",
        "Utiliser le tableau du code génétique pour déterminer une séquence polypeptidique",
      ],
      hours: "5 h",
      keyNotions: ["ADN", "ARNm", "Codon", "Ribosome"],
    },
    {
      id: "def-s-3",
      title: "Immunité de l'organisme, vaccination et santé publique",
      competencies: [
        "Distinguer immunité innée et immunité adaptative",
        "Argumenter sur l'intérêt collectif de la vaccination",
      ],
      hours: "4 h",
      keyNotions: ["Phagocytose", "Anticorps", "Mémoire immunitaire", "Vaccin"],
    },
  ],
  anglais: [
    {
      id: "def-a-1",
      title: "Global Challenges, Environment & Sustainable Development",
      competencies: [
        "Understand and summarize an authentic press article",
        "Use conditional structures, cause/consequence linkers and modals",
      ],
      hours: "4 h",
      keyNotions: ["Climate action", "If-clauses", "Passive voice", "Essay structure"],
    },
    {
      id: "def-a-2",
      title: "Science, Digital Technology & Modern Society",
      competencies: [
        "Express nuanced opinions in structured paragraphs",
        "Master tense consistency (Present Perfect vs Past Simple)",
      ],
      hours: "4 h",
      keyNotions: ["AI & Ethics", "Present Perfect", "Relative clauses", "Debate phrases"],
    },
  ],
  histoire: [
    {
      id: "def-h-1",
      title: "Décolonisation, mouvements d'indépendance et construction des États",
      competencies: [
        "Analyser les facteurs internes et externes de la décolonisation",
        "Comparer les trajectoires politiques d'après-indépendance",
      ],
      hours: "5 h",
      keyNotions: ["Conférence de Bandung", "Non-alignement", "Souveraineté", "Intégration régionale"],
    },
    {
      id: "def-h-2",
      title: "Le monde de 1945 à nos jours : Guerre froide et monde multipolaire",
      competencies: [
        "Expliquer les crises majeures de la Guerre froide",
        "Analyser les défis géopolitiques et démographiques contemporains",
      ],
      hours: "6 h",
      keyNotions: ["Bipolarisation", "ONU", "Mondialisation", "Émergence économique"],
    },
  ],
  francais: [
    {
      id: "def-f-1",
      title: "Méthodologie du commentaire composé et de la dissertation",
      competencies: [
        "Formuler une problématique littéraire et bâtir un plan détaillé",
        "Analyser les figures de style, registres et procédés d'écriture",
      ],
      hours: "6 h",
      keyNotions: ["Problématique", "Champ lexical", "Figures de style", "Registres"],
    },
    {
      id: "def-f-2",
      title: "Littérature africaine et francophone : négritude et engagement",
      competencies: [
        "Situer les œuvres majeures dans leur contexte historique et culturel",
        "Rédiger une analyse critique argumentée",
      ],
      hours: "5 h",
      keyNotions: ["Aimé Césaire", "Senghor", "Cheikh Hamidou Kane", "Mariama Bâ"],
    },
  ],
  philosophie: [
    {
      id: "def-ph-1",
      title: "La conscience, l'inconscient et la liberté",
      competencies: [
        "Problématiser une question philosophique à l'aide de repères conceptuels",
        "Mobiliser des auteurs classiques et contemporains dans une dissertation",
      ],
      hours: "5 h",
      keyNotions: ["Descartes", "Freud", "Sartre", "Déterminisme"],
    },
    {
      id: "def-ph-2",
      title: "L'État, la justice, le droit et la citoyenneté",
      competencies: [
        "Distinguer légalité et légitimité",
        "Analyser le contrat social et les fondements de la démocratie",
      ],
      hours: "5 h",
      keyNotions: ["Rousseau", "Montesquieu", "Justice distributive", "État de droit"],
    },
  ],
};

export function getCurriculumForCountry(
  countryCode: string,
  subject: Subject
): CurriculumChapter[] {
  const override = COUNTRY_CURRICULUM_OVERRIDES[countryCode]?.[subject];
  if (override && override.length > 0) {
    return [...override, ...DEFAULT_CURRICULUM_BY_SUBJECT[subject]];
  }
  return DEFAULT_CURRICULUM_BY_SUBJECT[subject];
}
