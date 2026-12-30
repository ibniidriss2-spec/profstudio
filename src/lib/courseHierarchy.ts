import { CourseBlock, DiagramId, Subject } from "./types";

export interface LessonInfo {
  id: string;
  number: number;
  title: string;
  summary: string;
  duration: string;
  modelCount: number; // 100 modèles disponibles par leçon
}

export interface StructuredChapter {
  id: string;
  number: number;
  title: string;
  seriesNote: string;
  lessons: LessonInfo[];
}

export interface LessonModelTemplate {
  id: string;
  index: number; // 1..100
  approach: string;
  title: string;
  summary: string;
  blocks: CourseBlock[];
}

const LESSON_COUNT_MODELS = 100;

const APPROACH_STYLES = [
  "Cours Magistral Structuré",
  "Approche Par Compétences (APC)",
  "Activité Découverte + Synthèse",
  "Méthode & Démonstrations Pas à Pas",
  "Cours Condensé + Applications Directes",
  "Préparation Examen / Bac (Approfondissement)",
  "Pédagogie Différenciée (Guidée)",
  "Cours Interactif + Questions Flash",
  "Approche Expérimentale / Contextualisée",
  "Fiche Révision & Erreurs Fréquentes",
];

function makeLessons(
  prefix: string,
  titles: { title: string; summary: string; duration?: string }[]
): LessonInfo[] {
  return titles.map((t, idx) => ({
    id: `${prefix}-l${idx + 1}`,
    number: idx + 1,
    title: t.title,
    summary: t.summary,
    duration: t.duration ?? "2 h 00",
    modelCount: LESSON_COUNT_MODELS,
  }));
}

export function getStructuredChapters(
  subject: Subject,
  className: string
): StructuredChapter[] {
  const isSeriesCOrE =
    className.includes("C") ||
    className.includes("E") ||
    className.includes("S1") ||
    className.includes("SM") ||
    className.includes("TSE");
  const seriesNote = className.includes("E")
    ? `Programme renforcé (${className} — Sciences & Technique)`
    : isSeriesCOrE
      ? `Programme approfondi (${className})`
      : `Programme officiel (${className})`;

  if (subject === "maths") {
    return [
      {
        id: "math-ch-integrales",
        number: 1,
        title: "Calcul intégral et primitives",
        seriesNote,
        lessons: makeLessons("math-int", [
          {
            title: "Primitives d'une fonction continue sur un intervalle",
            summary: "Définition, unicité à une constante près, tableau des primitives usuelles.",
          },
          {
            title: "Définition de l'intégrale et théorème fondamental",
            summary: "Lien aire sous la courbe, intégrale de a à b et primitive F(b) - F(a).",
          },
          {
            title: "Propriétés algébriques : linéarité, Chasles et positivité",
            summary: "Inégalité de la moyenne, encadrement d'intégrales et parité.",
          },
          {
            title: "Intégration par parties (IPP)",
            summary: "Formule ∫ u·v' = [u·v] - ∫ u'·v, choix judicieux de u et v', applications.",
          },
          {
            title: "Calcul d'aires planes entre deux courbes",
            summary: "Unité d'aire, positions relatives des courbes Cf et Cg.",
          },
          {
            title: "Calcul de volumes de révolution et suites d'intégrales",
            summary: "Volume par rotation autour de l'axe des abscisses et convergence de suites In.",
          },
        ]),
      },
      {
        id: "math-ch-complexes",
        number: 2,
        title: "Nombres complexes et géométrie",
        seriesNote,
        lessons: makeLessons("math-cmp", [
          {
            title: "Forme algébrique, conjugué et opérations dans ℂ",
            summary: "Partie réelle, imaginaire, résolution d'équations du 1er degré.",
          },
          {
            title: "Module, argument et forme trigonométrique",
            summary: "Interprétation géométrique, distance AB et angle orienté.",
          },
          {
            title: "Notation exponentielle et formules de Moivre & d'Euler",
            summary: "Linéarisation trigonométrique et calcul de puissances z^n.",
          },
          {
            title: "Équations du second degré et racines n-ièmes",
            summary: "Discriminant négatif dans ℝ, racines carrées d'un complexe.",
          },
          {
            title: "Transformations du plan complexe (translations, rotations, homothéties)",
            summary: "Écritures complexes z' = az + b et caractérisation géométrique.",
          },
          {
            title: "Similitudes directes et configurations géométriques",
            summary: "Alignement, orthogonalité et lieux géométriques dans le plan.",
          },
        ]),
      },
      {
        id: "math-ch-fonctions",
        number: 3,
        title: "Fonctions exponentielles, logarithmes et dérivation",
        seriesNote,
        lessons: makeLessons("math-fnc", [
          {
            title: "Limites, asymptotes et théorème des valeurs intermédiaires",
            summary: "Formes indéterminées, continuité et bijection.",
          },
          {
            title: "Dérivées successives et fonctions composées",
            summary: "Dérivée de f(u(x)), fonction réciproque et tangentes.",
          },
          {
            title: "Fonction logarithme népérien ln",
            summary: "Propriétés algébriques, limites usuelles et étude complète.",
          },
          {
            title: "Fonction exponentielle exp et puissances réelles",
            summary: "Croissances comparées, équations et inéquations.",
          },
          {
            title: "Étude complète de fonctions et branches infinies",
            summary: "Plan d'étude méthodique, asymptotes obliques et position relative.",
          },
        ]),
      },
      {
        id: "math-ch-probas",
        number: 4,
        title: "Probabilités conditionnelles et lois de probabilité",
        seriesNote,
        lessons: makeLessons("math-prb", [
          {
            title: "Dénombrement, arrangements et combinaisons",
            summary: "Cardinal d'un ensemble, p-listes et coefficients binomiaux.",
          },
          {
            title: "Probabilités conditionnelles et formule des probabilités totales",
            summary: "Arbres pondérés, indépendance de deux événements.",
          },
          {
            title: "Variables aléatoires discrètes, espérance et variance",
            summary: "Loi de probabilité, écart-type et jeux équitables.",
          },
          {
            title: "Schéma de Bernoulli et loi binomiale",
            summary: "Répétition d'épreuves indépendantes et calcul de P(X = k).",
          },
        ]),
      },
    ];
  }

  if (subject === "physique") {
    return [
      {
        id: "phy-ch-meca",
        number: 1,
        title: "Mécanique newtonienne et champs de forces",
        seriesNote,
        lessons: makeLessons("phy-mec", [
          {
            title: "Cinématique du point : position, vitesse et accélération",
            summary: "Repère de Frenet, mouvements rectilignes et circulaires.",
          },
          {
            title: "Les trois lois de Newton et principe fondamental",
            summary: "Référentiels galiléens, bilan des forces et équations horaires.",
          },
          {
            title: "Mouvement d'un projectile dans un champ de pesanteur uniforme",
            summary: "Équation de la trajectoire, portée et flèche.",
          },
          {
            title: "Mouvement des satellites et des planètes (lois de Kepler)",
            summary: "Gravitation universelle, vitesse orbitale et satellite géostationnaire.",
          },
          {
            title: "Oscillateurs mécaniques : pendule élastique et pendule simple",
            summary: "Équation différentielle harmonique et conservation de l'énergie.",
          },
        ]),
      },
      {
        id: "phy-ch-elec",
        number: 2,
        title: "Électricité, dipôles RC, RL et circuit RLC",
        seriesNote,
        lessons: makeLessons("phy-elc", [
          {
            title: "Loi d'Ohm, lois de Kirchhoff et pont diviseur",
            summary: "Mailles, nœuds et caractéristique U = f(I).",
          },
          {
            title: "Charge et décharge d'un condensateur (dipôle RC)",
            summary: "Constante de temps τ = RC et énergie emmagasinée.",
          },
          {
            title: "Établissement et rupture du courant dans une bobine (dipôle RL)",
            summary: "Inductance L, constante τ = L/R et surtension.",
          },
          {
            title: "Oscillations libres et forcées dans un circuit RLC",
            summary: "Régimes périodique, pseudo-périodique et résonance d'intensité.",
          },
        ]),
      },
    ];
  }

  if (subject === "chimie") {
    return [
      {
        id: "chi-ch-acid",
        number: 1,
        title: "Acides, bases et titrages pH-métriques",
        seriesNote,
        lessons: makeLessons("chi-acd", [
          {
            title: "Couples acide/base et autoprotolyse de l'eau (Ke)",
            summary: "Définition de Brønsted, échelle des pH et produit ionique.",
          },
          {
            title: "Acides forts, bases fortes et calcul de pH",
            summary: "Dissociation totale dans l'eau et approximations usuelles.",
          },
          {
            title: "Constante d'acidité Ka, pKa et domaines de prédominance",
            summary: "Relation pH = pKa + log([Base]/[Acide]) et diagrammes.",
          },
          {
            title: "Titrage acido-basique et suivi pH-métrique",
            summary: "Équivalence, méthode des tangentes et choix d'indicateur coloré.",
          },
          {
            title: "Solutions tampons : propriétés et préparation",
            summary: "Pouvoir tampon et rôle biologique.",
          },
        ]),
      },
      {
        id: "chi-ch-cinetique",
        number: 2,
        title: "Cinétique chimique et oxydoréduction",
        seriesNote,
        lessons: makeLessons("chi-cin", [
          {
            title: "Vitesse volumique de réaction et temps de demi-réaction",
            summary: "Facteurs cinétiques : température, concentration, catalyse.",
          },
          {
            title: "Couples oxydant/réducteur et équations bilan",
            summary: "Demi-équations électroniques en milieu acide ou basique.",
          },
          {
            title: "Piles électrochimiques et électrolyse",
            summary: "F.é.m., sens du courant et bilan de matière.",
          },
        ]),
      },
    ];
  }

  if (subject === "svt") {
    return [
      {
        id: "svt-ch-cellule",
        number: 1,
        title: "Biologie cellulaire, génétique et synthèse des protéines",
        seriesNote,
        lessons: makeLessons("svt-cel", [
          {
            title: "Ultrastructure de la cellule eucaryote et organites",
            summary: "Noyau, mitochondries, réticulum, appareil de Golgi.",
          },
          {
            title: "Réplication de l'ADN et cycle cellulaire",
            summary: "Modèle semi-conservatif et phases G1, S, G2.",
          },
          {
            title: "La mitose : division conforme de la cellule",
            summary: "Prophase, métaphase, anaphase, télophase et conservation du caryotype.",
          },
          {
            title: "Transcription et traduction (code génétique)",
            summary: "De l'ADN à l'ARNm puis à la chaîne polypeptidique.",
          },
          {
            title: "Méiose et brassages génétiques",
            summary: "Brassage intrachromosomique et interchromosomique.",
          },
        ]),
      },
      {
        id: "svt-ch-immuno",
        number: 2,
        title: "Immunologie et communication nerveuse",
        seriesNote,
        lessons: makeLessons("svt-imm", [
          {
            title: "Le soi, le non-soi et l'immunité innée",
            summary: "Réaction inflammatoire et phagocytose.",
          },
          {
            title: "Réponse immunitaire adaptative humorale et cellulaire",
            summary: "Lymphocytes B, anticorps, lymphocytes T8 cytotoxiques.",
          },
          {
            title: "Dysfonctionnements immunitaires (VIH) et vaccination",
            summary: "Mémoire immunitaire et sérothérapie.",
          },
        ]),
      },
    ];
  }

  if (subject === "anglais") {
    return [
      {
        id: "ang-ch-1",
        number: 1,
        title: "Unit 1: Education, Youth & Sustainable Development",
        seriesNote,
        lessons: makeLessons("ang-u1", [
          {
            title: "Reading Comprehension: Youth Innovation in Africa",
            summary: "Skimming, scanning and answering inferential questions.",
          },
          {
            title: "Grammar: Conditional Sentences (Types 1, 2 & 3)",
            summary: "If-clauses, unless, wish / if only.",
          },
          {
            title: "Grammar: Passive Voice & Reported Speech",
            summary: "Tense backshift and reporting verbs.",
          },
          {
            title: "Vocabulary & Linkers: Cause, Contrast & Purpose",
            summary: "Despite, although, whereas, in order to.",
          },
          {
            title: "Writing Workshop: Opinion Essay & Formal Letter",
            summary: "Topic sentences, cohesion and conclusion.",
          },
        ]),
      },
    ];
  }

  if (subject === "histoire") {
    return [
      {
        id: "his-ch-1",
        number: 1,
        title: "Décolonisation et construction des États africains",
        seriesNote,
        lessons: makeLessons("his-dec", [
          {
            title: "Les facteurs de la décolonisation après 1945",
            summary: "Impact de la Seconde Guerre mondiale, ONU et conférence de Bandung.",
          },
          {
            title: "L'Afrique noire francophone : de Brazzaville (1944) à 1960",
            summary: "Loi-Cadre Defferre, RDA et marche vers les indépendances.",
          },
          {
            title: "Les défis politiques et économiques post-indépendance",
            summary: "Construction nationale, OUA/UA et intégration régionale.",
          },
          {
            title: "Méthodologie de la dissertation et du commentaire de document",
            summary: "Problématisation, critique interne/externe des sources.",
          },
        ]),
      },
    ];
  }

  if (subject === "francais") {
    return [
      {
        id: "fra-ch-1",
        number: 1,
        title: "Commentaire composé, dissertation et littératures francophones",
        seriesNote,
        lessons: makeLessons("fra-lit", [
          {
            title: "Les figures de style et registres littéraires",
            summary: "Métaphore, métonymie, antithèse, ironie, lyrisme.",
          },
          {
            title: "Méthodologie du commentaire composé",
            summary: "Relevé d'indices, problématique et plan en axes.",
          },
          {
            title: "Le mouvement de la Négritude et le roman africain",
            summary: "Césaire, Senghor, Cheikh Hamidou Kane, Mariama Bâ.",
          },
          {
            title: "Dissertation littéraire : argumentation et exemples",
            summary: "Introduction, transitions et conclusion.",
          },
        ]),
      },
    ];
  }

  // Philosophie
  return [
    {
      id: "phi-ch-1",
      number: 1,
      title: "Le sujet, la liberté et l'État",
      seriesNote,
      lessons: makeLessons("phi-suj", [
        {
          title: "La conscience et l'inconscient (Descartes, Freud)",
          summary: "Cogito, doute méthodique et critique freudienne.",
        },
        {
          title: "Liberté, déterminisme et responsabilité (Spinoza, Sartre)",
          summary: "Libre arbitre et existence qui précède l'essence.",
        },
        {
          title: "L'État, le droit et la justice (Rousseau, Montesquieu)",
          summary: "Contrat social, souveraineté et séparation des pouvoirs.",
        },
        {
          title: "Méthodologie de la dissertation et de l'explication de texte",
          summary: "Analyse du sujet, problématique et progression dialectique.",
        },
      ]),
    },
  ];
}

const SUBJECT_DIAGRAM: Partial<Record<Subject, DiagramId>> = {
  maths: "maths_fonction",
  physique: "physique_circuit",
  chimie: "chimie_titrage",
  svt: "biologie_cellule",
};

function buildCoreFormula(subject: Subject, lessonTitle: string): string {
  const lower = lessonTitle.toLowerCase();
  if (subject === "maths") {
    if (lower.includes("partie")) {
      return "\\int_{a}^{b} u(x)v'(x)\\,dx = \\Big[u(x)v(x)\\Big]_{a}^{b} - \\int_{a}^{b} u'(x)v(x)\\,dx";
    }
    if (lower.includes("intégrale") || lower.includes("primitive")) {
      return "\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) \\quad \\text{avec } F'(x) = f(x)";
    }
    if (lower.includes("complexe")) {
      return "z = a + ib = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}";
    }
    return "y = f'(a)(x - a) + f(a)";
  }
  if (subject === "physique") {
    if (lower.includes("rc")) return "u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad \\text{avec } \\tau = RC";
    if (lower.includes("newton")) return "\\sum \\vec{F}_{\\text{ext}} = m \\vec{a}_G";
    return "U = R \\cdot I";
  }
  if (subject === "chimie") {
    if (lower.includes("pka") || lower.includes("acid")) {
      return "\\text{pH} = \\text{p}K_a + \\log\\left(\\frac{[\\text{Base}]}{[\\text{Acide}]}\\right)";
    }
    return "\\ce{H3O+(aq) + HO-(aq) -> 2 H2O(l)} \\quad ; \\quad C_A V_A = C_B V_E";
  }
  return "\\ce{C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O} \\text{ (ATP)}";
}

function buildLessonExample(subject: Subject, lessonTitle: string, variantIdx: number): {
  content: string;
  solution: string;
} {
  const k = (variantIdx % 5) + 1;
  if (subject === "maths" && lessonTitle.toLowerCase().includes("partie")) {
    return {
      content: `Calculer par intégration par parties : $I_${k} = \\int_{0}^{1} ${k}x e^{x}\\,dx$.`,
      solution: `On pose $u(x) = ${k}x$ ($u'(x) = ${k}$) et $v'(x) = e^x$ ($v(x) = e^x$).\n$I_${k} = [${k}x e^x]_0^1 - \\int_0^1 ${k} e^x\\,dx = ${k}e - ${k}(e - 1) = ${k}$.`,
    };
  }
  if (subject === "maths") {
    return {
      content: `Calculer $J_${k} = \\int_{0}^{2} (${k}x^2 + 2x)\\,dx$.`,
      solution: `Une primitive est $F(x) = \\frac{${k}}{3}x^3 + x^2$. Ainsi $J_${k} = F(2) - F(0) = \\frac{${8 * k}}{3} + 4$.`,
    };
  }
  if (subject === "physique") {
    return {
      content: `Un système de masse $m = ${k}\\text{ kg}$ subit une force résultante $F = ${k * 4}\\text{ N}$. Déterminer son accélération $a$.`,
      solution: `D'après la 2e loi de Newton : $a = \\frac{F}{m} = \\frac{${k * 4}}{${k}} = 4{,}0\\text{ m}\\cdot\\text{s}^{-2}$.`,
    };
  }
  if (subject === "chimie") {
    return {
      content: `On dose $V_A = ${k * 10}\\text{ mL}$ d'acide fort par $C_B = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$ de soude. L'équivalence est obtenue à $V_E = ${k * 8}\\text{ mL}$. Calculer $C_A$.`,
      solution: `$C_A = \\frac{C_B \\cdot V_E}{V_A} = \\frac{0{,}10 \\times ${k * 8}}{${k * 10}} = 0{,}080\\text{ mol}\\cdot\\text{L}^{-1}$.`,
    };
  }
  return {
    content: `Application directe sur **${lessonTitle}** (variante #${variantIdx + 1}) adaptée au niveau de la classe.`,
    solution: `Corrigé structuré : 1. Identifier la notion clé ; 2. Rédiger le raisonnement ; 3. Conclure rigoureusement.`,
  };
}

/**
 * Génère les 100 modèles pédagogiques distincts pour n'importe quelle leçon.
 */
export function getLessonModels({
  subject,
  className,
  lesson,
  page = 1,
  pageSize = 6,
  search = "",
}: {
  subject: Subject;
  className: string;
  lesson: LessonInfo;
  page?: number;
  pageSize?: number;
  search?: string;
}): {
  models: LessonModelTemplate[];
  totalModels: number;
  totalPages: number;
} {
  const q = search.trim().toLowerCase();
  const all: LessonModelTemplate[] = [];

  for (let i = 0; i < LESSON_COUNT_MODELS; i++) {
    const approach = APPROACH_STYLES[i % APPROACH_STYLES.length];
    const variantNum = Math.floor(i / APPROACH_STYLES.length) + 1;
    const title = `Modèle ${i + 1} — ${approach} (Série ${variantNum})`;
    const summary = `${lesson.title} • Version adaptée ${className} — ${approach.toLowerCase()}.`;

    if (
      q &&
      !title.toLowerCase().includes(q) &&
      !approach.toLowerCase().includes(q) &&
      !summary.toLowerCase().includes(q)
    ) {
      continue;
    }

    const ex = buildLessonExample(subject, lesson.title, i);
    const diagram = SUBJECT_DIAGRAM[subject];

    const blocks: CourseBlock[] = [
      {
        id: `mod-${lesson.id}-${i}-1`,
        type: "objectif",
        title: "Objectifs de la leçon",
        content: `- ${lesson.summary}\n- Adapter la méthode (${approach}) aux exigences de **${className}**.`,
      },
      {
        id: `mod-${lesson.id}-${i}-2`,
        type: "theorie",
        title: `1. ${lesson.title}`,
        content: `**Approche pédagogique : ${approach} (Modèle #${i + 1})**\n\n${lesson.summary} Dans cette séquence pour la classe de **${className}**, on met l'accent sur la rigueur de rédaction, la compréhension des hypothèses et la mise en pratique immédiate.`,
      },
    ];

    if (
      subject === "maths" ||
      subject === "physique" ||
      subject === "chimie" ||
      subject === "svt"
    ) {
      blocks.push({
        id: `mod-${lesson.id}-${i}-3`,
        type: "formule",
        title: "Propriété / Formule centrale",
        formula: buildCoreFormula(subject, lesson.title),
        content: "À connaître parfaitement avant de passer aux applications.",
      });
    }

    if (diagram && i % 2 === 0) {
      blocks.push({
        id: `mod-${lesson.id}-${i}-4`,
        type: "schema",
        title: "Support visuel / Schéma",
        content: `Illustration associée à **${lesson.title}**.`,
        diagramId: diagram,
        diagramCaption: `Figure : ${lesson.title} (${className}).`,
      });
    }

    blocks.push({
      id: `mod-${lesson.id}-${i}-5`,
      type: "exemple",
      title: `Exemple résolu (Modèle #${i + 1})`,
      content: ex.content,
      solution: ex.solution,
    });

    if (i % 3 === 0) {
      blocks.push({
        id: `mod-${lesson.id}-${i}-6`,
        type: "attention",
        title: "Point méthode & piège d'examen",
        content:
          "Vérifiez systématiquement les conditions d'application du théorème et précisez les unités ou intervalles de validité.",
      });
    }

    all.push({
      id: `tpl-${lesson.id}-${i + 1}`,
      index: i + 1,
      approach,
      title,
      summary,
      blocks,
    });
  }

  const totalModels = all.length;
  const totalPages = Math.max(1, Math.ceil(totalModels / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    models: all.slice(start, start + pageSize),
    totalModels,
    totalPages,
  };
}
