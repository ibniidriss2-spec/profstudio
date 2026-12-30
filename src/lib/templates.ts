import { getCountryByCode } from "./countries";
import { CourseBlock, CourseDocument, StudioMode, Subject } from "./types";

function baseDoc(
  subject: Subject,
  mode: StudioMode,
  countryCode: string,
  teacherName: string,
  schoolName: string,
  title: string,
  subtitle: string,
  blocks: CourseBlock[]
): CourseDocument {
  const country = getCountryByCode(countryCode);
  return {
    id: `doc-${subject}-${mode}-${countryCode}`,
    title,
    subtitle,
    subject,
    docType:
      mode === "cours"
        ? "cours"
        : mode === "exercices"
          ? "td"
          : mode === "devoir"
            ? "devoir"
            : "qcm",
    countryCode,
    level: country.defaultLevel,
    duration: mode === "devoir" ? "2 h 00" : mode === "qcm" ? "30 min" : "1 h 30",
    schoolName: schoolName || "Lycée d'Excellence",
    teacherName: teacherName || "Prof. Enseignant",
    className: country.defaultLevel,
    date: "2026-12-30",
    theme: "academique",
    showCorrection: true,
    studentBlankLines: mode === "devoir" || mode === "exercices",
    blocks,
    updatedAt: "2026-12-30T10:00:00Z",
  };
}

export function createStarterDocument(
  subject: Subject,
  mode: StudioMode,
  countryCode = "SN",
  teacherName = "Prof. Nadia Diallo",
  schoolName = "Lycée Mariama Bâ"
): CourseDocument {
  if (mode === "qcm") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      `Évaluation QCM — ${
        subject === "maths"
          ? "Analyse & Dérivation"
          : subject === "physique"
            ? "Électricité & Mécanique"
            : subject === "chimie"
              ? "Acides, Bases & Stœchiométrie"
              : subject === "svt"
                ? "Cellule & Immunologie"
                : subject === "anglais"
                  ? "Grammar & Comprehension"
                  : subject === "histoire"
                    ? "Histoire & Géopolitique"
                    : subject === "francais"
                      ? "Langue & Littérature"
                      : "Concepts philosophiques"
      }`,
      "Cochez la seule bonne réponse pour chaque question (1 bonne réponse = 2 pts)",
      [
        {
          id: "qcm-1",
          type: "qcm",
          title: "Question 1",
          points: 2,
          content:
            subject === "maths"
              ? "Soit $f(x) = 3x^2 - 4x + 1$. Quelle est l'expression de $f'(x)$ ?"
              : subject === "physique"
                ? "Quelle est l'unité de la résistance électrique $R$ dans le Système International ?"
                : subject === "chimie"
                  ? "Quelle est l'équation support du dosage d'un acide fort par une base forte ?"
                  : subject === "svt"
                    ? "Quel organite produit la majeure partie de l'ATP par respiration cellulaire ?"
                    : subject === "anglais"
                      ? "Complete the sentence: *If I ___ harder last term, I would have passed with honours.*"
                      : subject === "histoire"
                        ? "En quelle année a eu lieu la Conférence de Bandung (naissance du non-alignement) ?"
                        : subject === "francais"
                          ? "Quel écrivain est l'un des pères fondateurs du mouvement de la Négritude ?"
                          : "Quel philosophe est l'auteur du *Discours de la méthode* ?",
          qcmChoices:
            subject === "maths"
              ? [
                  { id: "A", label: "A", text: "$6x - 4$", isCorrect: true },
                  { id: "B", label: "B", text: "$3x - 4$", isCorrect: false },
                  { id: "C", label: "C", text: "$6x^2 - 4$", isCorrect: false },
                  { id: "D", label: "D", text: "$6x + 1$", isCorrect: false },
                ]
              : subject === "physique"
                ? [
                    { id: "A", label: "A", text: "L'Ohm ($\\Omega$)", isCorrect: true },
                    { id: "B", label: "B", text: "Le Volt ($\\text{V}$)", isCorrect: false },
                    { id: "C", label: "C", text: "L'Ampère ($\\text{A}$)", isCorrect: false },
                    { id: "D", label: "D", text: "Le Watt ($\\text{W}$)", isCorrect: false },
                  ]
                : subject === "chimie"
                  ? [
                      { id: "A", label: "A", text: "$\\ce{H3O+ + HO- -> 2 H2O}$", isCorrect: true },
                      { id: "B", label: "B", text: "$\\ce{H2O -> H2 + O2}$", isCorrect: false },
                      { id: "C", label: "C", text: "$\\ce{Na+ + Cl- -> NaCl}$", isCorrect: false },
                      { id: "D", label: "D", text: "$\\ce{CO2 + H2O -> H2CO3}$", isCorrect: false },
                    ]
                  : subject === "svt"
                    ? [
                        { id: "A", label: "A", text: "La mitochondrie", isCorrect: true },
                        { id: "B", label: "B", text: "Le ribosome", isCorrect: false },
                        { id: "C", label: "C", text: "L'appareil de Golgi", isCorrect: false },
                        { id: "D", label: "D", text: "Le centrosome", isCorrect: false },
                      ]
                    : subject === "anglais"
                      ? [
                          { id: "A", label: "A", text: "had studied", isCorrect: true },
                          { id: "B", label: "B", text: "studied", isCorrect: false },
                          { id: "C", label: "C", text: "would study", isCorrect: false },
                          { id: "D", label: "D", text: "have studied", isCorrect: false },
                        ]
                      : subject === "histoire"
                        ? [
                            { id: "A", label: "A", text: "1955", isCorrect: true },
                            { id: "B", label: "B", text: "1945", isCorrect: false },
                            { id: "C", label: "C", text: "1960", isCorrect: false },
                            { id: "D", label: "D", text: "1973", isCorrect: false },
                          ]
                        : subject === "francais"
                          ? [
                              { id: "A", label: "A", text: "Aimé Césaire & Léopold Sédar Senghor", isCorrect: true },
                              { id: "B", label: "B", text: "Victor Hugo", isCorrect: false },
                              { id: "C", label: "C", text: "Émile Zola", isCorrect: false },
                              { id: "D", label: "D", text: "Molière", isCorrect: false },
                            ]
                          : [
                              { id: "A", label: "A", text: "René Descartes", isCorrect: true },
                              { id: "B", label: "B", text: "Platon", isCorrect: false },
                              { id: "C", label: "C", text: "Jean-Jacques Rousseau", isCorrect: false },
                              { id: "D", label: "D", text: "Friedrich Nietzsche", isCorrect: false },
                            ],
          solution: "La bonne réponse est **A**.",
        },
      ]
    );
  }

  if (mode === "devoir") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      `Devoir Surveillé N°1 — ${subject.toUpperCase()}`,
      "Sujet officiel avec barème détaillé — La qualité de la rédaction sera prise en compte",
      [
        {
          id: "dev-1",
          type: "attention",
          title: "Consignes aux candidats",
          content:
            "- Durée : 2 heures. Toute réponse doit être soigneusement justifiée.\n- Utilisez la banque d'exercices à droite pour ajouter d'autres exercices jusqu'à atteindre 20 points.",
        },
        {
          id: "dev-2",
          type: "exercice",
          title: "Exercice 1 — Maîtrise des notions fondamentales",
          points: 8,
          content:
            subject === "maths"
              ? "Soit $f(x) = x^3 - 3x + 2$ sur $\\mathbb{R}$.\n1. Calculer $f'(x)$ et dresser le tableau de variations de $f$.\n2. Déterminer l'équation de la tangente en $a = 2$."
              : subject === "anglais"
                ? "Read the prompt and write a well-structured paragraph (120 words): *How can renewable energy transform rural communities in Africa?*"
                : subject === "histoire"
                  ? "Dissertation : *Montrez comment la Seconde Guerre mondiale a accéléré les mouvements d'émancipation en Afrique.*"
                  : "Répondez de manière structurée aux questions du programme en justifiant vos résultats avec les unités ou repères exacts.",
          solution:
            "Barème indicatif : démarche rigoureuse (4 pts), exactitude des calculs/arguments (3 pts), présentation et unités (1 pt).",
        },
      ]
    );
  }

  if (mode === "exercices") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      `Série d'Exercices (TD) — ${subject.toUpperCase()}`,
      "Fiches d'entraînement progressives — Piochez des milliers d'exercices dans la banque",
      [
        {
          id: "td-1",
          type: "objectif",
          title: "Compétences travaillées",
          content:
            "- Appliquer directement les définitions et théorèmes du chapitre.\n- Gagner en autonomie avant le devoir surveillé.",
        },
        {
          id: "td-2",
          type: "exercice",
          title: "Exercice 1 — Application directe",
          points: 4,
          content:
            subject === "maths"
              ? "Résoudre dans $\\mathbb{R}$ : $x^2 - 5x + 6 = 0$, puis étudier le signe du polynôme."
              : subject === "chimie"
                ? "Calculer la quantité de matière contenue dans $18{,}0\\text{ g}$ d'eau $\\ce{H2O}$ ($M = 18{,}0\\text{ g}\\cdot\\text{mol}^{-1}$)."
                : "Cliquez sur « + Ajouter » dans la Banque de ressources pour insérer d'autres exercices gradués.",
          solution:
            subject === "maths"
              ? "$\\Delta = 1 > 0$, racines $x_1 = 2$ et $x_2 = 3$."
              : subject === "chimie"
                ? "$n = \\frac{18{,}0}{18{,}0} = 1{,}0\\text{ mol}$."
                : "Corrigé détaillé inclus automatiquement avec chaque exercice de la banque.",
        },
      ]
    );
  }

  // Mode 'cours' par défaut
  if (subject === "maths") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      "Dérivation et étude des variations d'une fonction",
      "Chapitre complet — Nombre dérivé, tangente et extremums",
      [
        {
          id: "m-1",
          type: "objectif",
          title: "Objectifs pédagogiques",
          content:
            "- Calculer le nombre dérivé $f'(a)$ et l'équation de la tangente.\n- Relier le signe de $f'(x)$ aux variations de $f$.",
        },
        {
          id: "m-2",
          type: "theorie",
          title: "1. Nombre dérivé et interprétation graphique",
          content:
            "Graphiquement, $f'(a)$ correspond au **coefficient directeur de la tangente** $\\mathcal{T}_a$ à la courbe $\\mathcal{C}_f$ au point $A(a ; f(a))$.",
        },
        {
          id: "m-3",
          type: "formule",
          title: "Équation de la tangente",
          formula: "y = f'(a)(x - a) + f(a)",
          content: "Valable en tout point où $f$ est dérivable.",
        },
        {
          id: "m-4",
          type: "schema",
          title: "Illustration : courbe et tangente",
          content: "La droite $\\mathcal{T}_a$ effleure $\\mathcal{C}_f$ au point $A$.",
          diagramId: "maths_fonction",
          diagramCaption: "Figure 1 : Courbe représentative et tangente en A.",
        },
      ]
    );
  }

  if (subject === "physique") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      "Lois de l'électricité et caractéristique d'un dipôle",
      "Loi d'Ohm, loi des mailles et loi des nœuds",
      [
        {
          id: "p-1",
          type: "objectif",
          title: "Compétences attendues",
          content:
            "- Exploiter la loi d'Ohm pour un conducteur ohmique.\n- Appliquer les lois de Kirchhoff dans un circuit.",
        },
        {
          id: "p-2",
          type: "formule",
          title: "Loi d'Ohm",
          formula: "U = R \\cdot I",
          content: "$U$ en Volts ($\\text{V}$), $R$ en Ohms ($\\Omega$), $I$ en Ampères ($\\text{A}$).",
        },
        {
          id: "p-3",
          type: "schema",
          title: "Schéma normalisé du circuit",
          content: "Montage de mesure avec ampèremètre en série et voltmètre en dérivation.",
          diagramId: "physique_circuit",
          diagramCaption: "Figure 1 : Circuit d'étude de U = f(I).",
        },
      ]
    );
  }

  if (subject === "chimie") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      "Titrage acido-basique et suivi pH-métrique",
      "Réaction support et détermination de l'équivalence",
      [
        {
          id: "c-1",
          type: "objectif",
          title: "Objectifs du chapitre",
          content:
            "- Écrire l'équation support du titrage (rapide et totale).\n- Calculer la concentration inconnue à l'équivalence.",
        },
        {
          id: "c-2",
          type: "formule",
          title: "Relation à l'équivalence",
          formula: "\\ce{H3O+(aq) + HO-(aq) -> 2 H2O(l)} \\quad \\text{et} \\quad C_A V_A = C_B V_E",
          content: "À l'équivalence, les réactifs sont introduits dans les proportions stœchiométriques.",
        },
        {
          id: "c-3",
          type: "schema",
          title: "Montage expérimental de titrage",
          content: "Burette graduée, bécher et agitateur magnétique.",
          diagramId: "chimie_titrage",
          diagramCaption: "Figure 1 : Dispositif de titrage pH-métrique.",
        },
      ]
    );
  }

  if (subject === "svt") {
    return baseDoc(
      subject,
      mode,
      countryCode,
      teacherName,
      schoolName,
      "Organisation de la cellule eucaryote et cycle cellulaire",
      "Biologie cellulaire — Organites, ADN et mitose",
      [
        {
          id: "s-1",
          type: "objectif",
          title: "Objectifs d'apprentissage",
          content:
            "- Identifier les organites cellulaires et leurs fonctions.\n- Décrire les 4 phases de la mitose (PMAT).",
        },
        {
          id: "s-2",
          type: "schema",
          title: "Cellule eucaryote animale annotée",
          content: "Noyau, mitochondrie (ATP), réticulum et membrane plasmique.",
          diagramId: "biologie_cellule",
          diagramCaption: "Figure 1 : Ultrastructure simplifiée de la cellule eucaryote.",
        },
      ]
    );
  }

  // Anglais, Histoire-Géo, Français, Philosophie
  const titleMap: Record<string, string> = {
    anglais: "Global Challenges & Youth Entrepreneurship",
    histoire: "Décolonisation et indépendances en Afrique francophone",
    francais: "Méthodologie du commentaire composé & Littérature francophone",
    philosophie: "La conscience, l'inconscient et la liberté humaine",
  };
  return baseDoc(
    subject,
    mode,
    countryCode,
    teacherName,
    schoolName,
    titleMap[subject] || "Cours structuré",
    `Aligné sur le programme officiel (${getCountryByCode(countryCode).name})`,
    [
      {
        id: "h-1",
        type: "objectif",
        title: "Objectifs de la séance",
        content:
          "- Maîtriser les notions et repères essentiels du programme officiel.\n- Mobiliser les connaissances dans des exercices de type examen.",
      },
      {
        id: "h-2",
        type: "theorie",
        title: "1. Développement structuré du cours",
        content:
          "Utilisez l'Assistant IA ou la **Banque de ressources** à droite pour enrichir automatiquement ce chapitre avec des synthèses, QCM et sujets types.",
      },
    ]
  );
}
