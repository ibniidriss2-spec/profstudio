import { BankItem, DifficultyLevel, StudioMode, Subject } from "./types";

/**
 * Moteur de banque pédagogique multi-matières.
 * Combine des ressources de référence et un générateur paramétrique déterministe
 * offrant plus de 4 800 ressources structurées (Cours, Exercices, Devoirs, QCM)
 * couvrant les 8 matières et les programmes d'Afrique francophone & francophonie.
 */

const TOTAL_PER_SUBJECT_PER_MODE = 150; // 150 * 8 matières * 4 modes = 4 800 ressources indexées

const DIFFICULTIES: DifficultyLevel[] = ["facile", "moyen", "difficile"];

function makeMathsItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const a = (idx % 5) + 1;
  const b = ((idx * 3) % 9) + 2;
  const c = ((idx * 7) % 11) + 1;
  const level = idx % 3 === 0 ? "3ème (BFEM/BEPC)" : idx % 3 === 1 ? "Première" : "Terminale";

  if (mode === "qcm") {
    const derivCoeff = 2 * a;
    const x0 = (idx % 4) + 1;
    const val = derivCoeff * x0 + b;
    return {
      id: `bank-maths-qcm-${idx}`,
      mode,
      subject: "maths",
      level,
      chapter: "Dérivation & fonctions polynômes",
      difficulty: diff,
      title: `QCM #${idx + 1} — Nombre dérivé de f(x) = ${a}x² + ${b}x + ${c}`,
      points: 2,
      preview: `Calculer f'(${x0}) pour f(x) = ${a}x² + ${b}x + ${c}.`,
      regions: ["tous"],
      block: {
        id: `b-m-qcm-${idx}`,
        type: "qcm",
        title: `Question QCM — Dérivation (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: `Soit la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = ${a}x^2 + ${b}x + ${c}$. Quelle est la valeur de $f'(${x0})$ ?`,
        qcmChoices: [
          { id: "A", label: "A", text: `$${val}$`, isCorrect: true },
          { id: "B", label: "B", text: `$${val + b}$`, isCorrect: false },
          { id: "C", label: "C", text: `$${a * x0 + b}$`, isCorrect: false },
          { id: "D", label: "D", text: `$${val - 2}$`, isCorrect: false },
        ],
        solution: `On a $f'(x) = ${2 * a}x + ${b}$, donc $f'(${x0}) = ${2 * a}(${x0}) + ${b} = ${val}$. Bonne réponse : **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-maths-cours-${idx}`,
      mode,
      subject: "maths",
      level,
      chapter: idx % 2 === 0 ? "Équations & Trinôme" : "Suites numériques",
      difficulty: diff,
      title: `Fiche notion #${idx + 1} — ${idx % 2 === 0 ? "Étude du trinôme" : "Suites géométriques"}`,
      points: 0,
      preview: `Propriété clé et formule prête à insérer dans votre cours.`,
      regions: ["tous"],
      block: {
        id: `b-m-c-${idx}`,
        type: "formule",
        title: idx % 2 === 0 ? `Discriminant et racines (#${idx + 1})` : `Terme général d'une suite géométrique (#${idx + 1})`,
        formula:
          idx % 2 === 0
            ? `\\Delta = b^2 - 4ac \\quad ; \\quad x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}`
            : `u_n = u_0 \\cdot q^n \\quad ; \\quad S_n = u_0 \\frac{1 - q^{n+1}}{1 - q}`,
        content: `Application directe sur l'exemple $P(x) = ${a}x^2 + ${b}x - ${c}$.`,
      },
    };
  }

  const x1 = (idx % 4) + 1;
  const x2 = x1 + ((idx % 3) + 2);
  const sum = x1 + x2;
  const prod = x1 * x2;

  // Varier entre Trinôme (0), Calcul intégral par parties (1) et Nombres complexes (2)
  if (idx % 3 === 1) {
    const k = (idx % 5) + 1;
    const borne = (idx % 2) + 1;
    return {
      id: `bank-maths-${mode}-${idx}`,
      mode,
      subject: "maths",
      level: "Terminale",
      chapter: "Calcul intégral — Intégration par parties",
      difficulty: diff,
      title: `${mode === "devoir" ? "Problème" : "Exercice"} #${idx + 1} — Calcul intégral par parties`,
      points: mode === "devoir" ? 5 : 3,
      preview: `Calculer I = ∫₀^${borne} ${k}x·e^x dx par intégration par parties.`,
      regions: ["tous"],
      block: {
        id: `b-m-ipp-${idx}`,
        type: "exercice",
        title: `Calcul intégral par parties (#${idx + 1})`,
        points: mode === "devoir" ? 5 : 3,
        difficulty: diff,
        content: `À l'aide d'une **intégration par parties**, calculer l'intégrale suivante :\n$$I = \\int_{0}^{${borne}} ${k}x e^{x}\\,dx$$`,
        solution: `On pose $u(x) = ${k}x$ ($u'(x) = ${k}$) et $v'(x) = e^x$ ($v(x) = e^x$).\nD'après la formule d'intégration par parties :\n$$I = \\Big[${k}x e^x\\Big]_{0}^{${borne}} - \\int_{0}^{${borne}} ${k}e^x\\,dx = ${k * borne}e^{${borne}} - ${k}(e^{${borne}} - 1)$$`,
      },
    };
  }

  if (idx % 3 === 2) {
    const k = (idx % 4) + 1;
    return {
      id: `bank-maths-${mode}-${idx}`,
      mode,
      subject: "maths",
      level: "Terminale",
      chapter: "Calcul intégral — Primitives & Aires",
      difficulty: diff,
      title: `${mode === "devoir" ? "Problème" : "Exercice"} #${idx + 1} — Calcul d'intégrale & primitive`,
      points: mode === "devoir" ? 5 : 4,
      preview: `Calculer ∫₁² (${k}x² + 1/x) dx en justifiant l'existence d'une primitive.`,
      regions: ["tous"],
      block: {
        id: `b-m-int-${idx}`,
        type: "exercice",
        title: `Calcul intégral (#${idx + 1})`,
        points: mode === "devoir" ? 5 : 4,
        difficulty: diff,
        content: `Calculer l'intégrale :\n$$J = \\int_{1}^{2} \\left(${k}x^2 + \\frac{1}{x}\\right)\\,dx$$`,
        solution: `Une primitive sur $[1;2]$ est $F(x) = \\frac{${k}}{3}x^3 + \\ln(x)$. D'où $J = \\frac{${7 * k}}{3} + \\ln(2)$.`,
      },
    };
  }

  return {
    id: `bank-maths-${mode}-${idx}`,
    mode,
    subject: "maths",
    level,
    chapter: mode === "devoir" ? "Sujet de Devoir — Algèbre & Analyse" : "Équations du 2nd degré",
    difficulty: diff,
    title: `${mode === "devoir" ? "Problème de Devoir" : "Exercice"} #${idx + 1} — Équation & variations`,
    points: mode === "devoir" ? 6 : 4,
    preview: `Résoudre x² - ${sum}x + ${prod} = 0 et étudier le signe du trinôme.`,
    regions: ["tous"],
    block: {
      id: `b-m-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Problème" : "Exercice"} — Trinôme (#${idx + 1})`,
      points: mode === "devoir" ? 6 : 4,
      difficulty: diff,
      content: `On considère la fonction $f(x) = x^2 - ${sum}x + ${prod}$ définie sur $\\mathbb{R}$.\n1. Calculer le discriminant $\\Delta$ et résoudre l'équation $f(x) = 0$.\n2. Étudier le signe de $f(x)$ sur $\\mathbb{R}$ et donner son minimum.`,
      solution: `1. $\\Delta = (-${sum})^2 - 4(1)(${prod}) = ${sum * sum - 4 * prod} > 0$. Les racines sont $x_1 = ${x1}$ et $x_2 = ${x2}$.\n2. $f(x) \\le 0$ sur $[${x1} ; ${x2}]$ et $f(x) \\ge 0$ ailleurs. Minimum atteint en $x = \\frac{${sum}}{2}$.`,
    },
  };
}

function makePhysiqueItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const U = ((idx % 6) + 2) * 3; // 6V, 9V...
  const R = ((idx % 5) + 1) * 100; // 100..500 Ohm
  const I_mA = Math.round((U / R) * 1000);
  const level = idx % 2 === 0 ? "Seconde / Première" : "Terminale";

  if (mode === "qcm") {
    return {
      id: `bank-physique-qcm-${idx}`,
      mode,
      subject: "physique",
      level,
      chapter: "Électricité — Loi d'Ohm",
      difficulty: diff,
      title: `QCM #${idx + 1} — Calcul d'intensité (U = ${U} V, R = ${R} Ω)`,
      points: 2,
      preview: `Un dipôle ohmique de résistance ${R} Ω est soumis à ${U} V.`,
      regions: ["tous"],
      block: {
        id: `b-p-qcm-${idx}`,
        type: "qcm",
        title: `QCM Électricité (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: `Un conducteur ohmique de résistance $R = ${R}\\text{ }\\Omega$ est soumis à une tension continue $U = ${U}\\text{ V}$. Quelle est l'intensité $I$ qui le traverse ?`,
        qcmChoices: [
          { id: "A", label: "A", text: `$${I_mA}\\text{ mA}$`, isCorrect: true },
          { id: "B", label: "B", text: `$${I_mA * 2}\\text{ mA}$`, isCorrect: false },
          { id: "C", label: "C", text: `$${Math.round(R / U)}\\text{ mA}$`, isCorrect: false },
          { id: "D", label: "D", text: `$${U * R}\\text{ mA}$`, isCorrect: false },
        ],
        solution: `D'après la loi d'Ohm : $I = \\frac{U}{R} = \\frac{${U}}{${R}} = ${(U / R).toFixed(3)}\\text{ A} = ${I_mA}\\text{ mA}$. Réponse : **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-physique-cours-${idx}`,
      mode,
      subject: "physique",
      level,
      chapter: idx % 2 === 0 ? "Mécanique & Énergie" : "Ondes & Optique",
      difficulty: diff,
      title: `Rappel de cours #${idx + 1} — ${idx % 2 === 0 ? "Théorème de l'énergie cinétique" : "Relation de conjugaison"}`,
      points: 0,
      preview: `Loi physique encadrée avec unités du Système International.`,
      regions: ["tous"],
      block: {
        id: `b-p-c-${idx}`,
        type: "formule",
        title: idx % 2 === 0 ? `Énergie mécanique (#${idx + 1})` : `Ondes périodiques (#${idx + 1})`,
        formula:
          idx % 2 === 0
            ? `\\Delta E_c = \\sum W_{AB}(\\vec{F})`
            : `\\lambda = v \\cdot T = \\frac{v}{f}`,
        content: `Toutes les grandeurs doivent être exprimées en unités SI ($\\text{J}$, $\\text{m}$, $\\text{s}$, $\\text{Hz}$).`,
      },
    };
  }

  const m = ((idx % 4) + 1) * 0.5;
  const h = ((idx % 5) + 2) * 1.0;
  const Ep = (m * 9.8 * h).toFixed(1);
  return {
    id: `bank-physique-${mode}-${idx}`,
    mode,
    subject: "physique",
    level,
    chapter: "Mécanique & Énergie",
    difficulty: diff,
    title: `${mode === "devoir" ? "Sujet de Devoir" : "Exercice"} #${idx + 1} — Chute libre (m = ${m} kg, h = ${h} m)`,
    points: mode === "devoir" ? 6 : 4,
    preview: `Calculer l'énergie potentielle et la vitesse à l'impact.`,
    regions: ["tous"],
    block: {
      id: `b-p-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Problème de mécanique" : "Exercice"} (#${idx + 1})`,
      points: mode === "devoir" ? 6 : 4,
      difficulty: diff,
      content: `Un objet de masse $m = ${m}\\text{ kg}$ est lâché sans vitesse initiale d'une hauteur $h = ${h}\\text{ m}$ ($g = 9{,}8\\text{ m}\\cdot\\text{s}^{-2}$, frottements négligés).\n1. Calculer son énergie potentielle initiale $E_{p}$.\n2. En déduire sa vitesse au niveau du sol.`,
      solution: `1. $E_p = m g h = ${m} \\times 9{,}8 \\times ${h} = ${Ep}\\text{ J}$.\n2. $v = \\sqrt{2 g h} = ${Math.sqrt(2 * 9.8 * h).toFixed(2)}\\text{ m}\\cdot\\text{s}^{-1}$.`,
    },
  };
}

function makeChimieItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const Va = ((idx % 4) + 1) * 10; // 10, 20, 30, 40 mL
  const Cb = 0.1;
  const Ve = ((idx % 5) + 8) * 1.5; // 12..18 mL
  const Ca = ((Cb * Ve) / Va).toFixed(3);
  const level = idx % 2 === 0 ? "Première" : "Terminale";

  if (mode === "qcm") {
    return {
      id: `bank-chimie-qcm-${idx}`,
      mode,
      subject: "chimie",
      level,
      chapter: "Titrages & Solutions aqueuses",
      difficulty: diff,
      title: `QCM #${idx + 1} — Titrage pH-métrique (Va=${Va} mL, Ve=${Ve} mL)`,
      points: 2,
      preview: `Déterminer la concentration Ca d'un monoacide dosé par NaOH.`,
      regions: ["tous"],
      block: {
        id: `b-c-qcm-${idx}`,
        type: "qcm",
        title: `QCM Chimie — Équivalence (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: `On titre $V_A = ${Va}\\text{ mL}$ d'acide chlorhydrique $\\ce{H3O+ + Cl-}$ par de la soude de concentration $C_B = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$. L'équivalence est obtenue pour $V_E = ${Ve}\\text{ mL}$. Quelle vaut $C_A$ ?`,
        qcmChoices: [
          { id: "A", label: "A", text: `$${Ca}\\text{ mol}\\cdot\\text{L}^{-1}$`, isCorrect: true },
          { id: "B", label: "B", text: `$${(Number(Ca) * 2).toFixed(3)}\\text{ mol}\\cdot\\text{L}^{-1}$`, isCorrect: false },
          { id: "C", label: "C", text: `$${((Cb * Va) / Ve).toFixed(3)}\\text{ mol}\\cdot\\text{L}^{-1}$`, isCorrect: false },
          { id: "D", label: "D", text: `$0{,}100\\text{ mol}\\cdot\\text{L}^{-1}$`, isCorrect: false },
        ],
        solution: `À l'équivalence : $C_A V_A = C_B V_E \\implies C_A = \\frac{0{,}10 \\times ${Ve}}{${Va}} = ${Ca}\\text{ mol}\\cdot\\text{L}^{-1}$. Réponse : **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-chimie-cours-${idx}`,
      mode,
      subject: "chimie",
      level,
      chapter: "Réactions chimiques & Stœchiométrie",
      difficulty: diff,
      title: `Bloc de cours #${idx + 1} — Équation bilan & stœchiométrie`,
      points: 0,
      preview: `Formules de quantité de matière et réactions acide-base.`,
      regions: ["tous"],
      block: {
        id: `b-c-c-${idx}`,
        type: "formule",
        title: `Quantité de matière & pH (#${idx + 1})`,
        formula: `\\text{pH} = -\\log[\\ce{H3O+}] \\quad ; \\quad [\\ce{H3O+}] = 10^{-\\text{pH}}`,
        content: `Pour une solution acide diluée, plus la concentration en ions oxonium $\\ce{H3O+}$ est élevée, plus le $\\text{pH}$ est faible.`,
      },
    };
  }

  return {
    id: `bank-chimie-${mode}-${idx}`,
    mode,
    subject: "chimie",
    level,
    chapter: "Dosage par titrage",
    difficulty: diff,
    title: `${mode === "devoir" ? "Problème de Chimie" : "Exercice"} #${idx + 1} — Dosage acido-basique`,
    points: mode === "devoir" ? 6 : 4,
    preview: `Écrire l'équation de titrage et calculer la concentration inconnue.`,
    regions: ["tous"],
    block: {
      id: `b-c-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Sujet de Devoir" : "Exercice"} — Dosage (#${idx + 1})`,
      points: mode === "devoir" ? 6 : 4,
      difficulty: diff,
      content: `On dose $V_A = ${Va}\\text{ mL}$ d'une solution d'acide éthanoïque $\\ce{CH3COOH}$ par une solution d'hydroxyde de sodium ($C_B = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$). L'équivalence est repérée à $V_E = ${Ve}\\text{ mL}$.\n1. Écrire l'équation de la réaction support du titrage.\n2. Déterminer la concentration $C_A$.`,
      solution: `1. $\\ce{CH3COOH(aq) + HO-(aq) -> CH3COO-(aq) + H2O(l)}$.\n2. $C_A = \\frac{C_B V_E}{V_A} = ${Ca}\\text{ mol}\\cdot\\text{L}^{-1}$.`,
    },
  };
}

const SVT_THEMES = [
  {
    ch: "Biologie cellulaire & Mitose",
    q: "Au cours de quelle phase du cycle cellulaire la quantité d'ADN est-elle doublée par réplication ?",
    choices: ["La phase S de l'interphase", "La métaphase", "L'anaphase", "La télophase"],
    sol: "Pendant la **phase S** (Synthèse), l'ADN subit une réplication semi-conservative passant de $Q$ à $2Q$.",
    exo: "Expliquer comment la mitose permet de conserver à l'identique le caryotype ($2n$ chromosomes) d'une cellule mère vers deux cellules filles.",
    exoSol: "Après duplication en phase S, la séparation équitable des chromatides sœurs en anaphase garantit deux lots chromosomiques identiques.",
  },
  {
    ch: "Immunologie & Défenses de l'organisme",
    q: "Quel type de cellule immunitaire est spécifiquement ciblé et détruit par le VIH ?",
    choices: ["Les lymphocytes T4 (CD4+)", "Les hématies", "Les plaquettes sanguines", "Les neurones moteurs"],
    sol: "Le VIH infecte prioritairement les **lymphocytes T4**, affaiblissant la coordination des réponses humorale et cellulaire.",
    exo: "Distinguer le rôle des lymphocytes B (immunité humorale) et des lymphocytes T8 cytotoxiques (immunité cellulaire).",
    exoSol: "Les LB se différencient en plasmocytes sécréteurs d'anticorps neutralisants ; les LTc détruisent par contact les cellules infectées.",
  },
  {
    ch: "Génétique & Synthèse des protéines",
    q: "Quelle molécule assure le transport de l'information génétique du noyau vers les ribosomes du cytoplasme ?",
    choices: ["L'ARN messager (ARNm)", "L'ADN polymérase", "Le glycogène", "L'hémoglobine"],
    sol: "L'**ARNm** est synthétisé par transcription dans le noyau puis traduit en protéine dans le cytoplasme.",
    exo: "Un brin transcrit d'ADN porte la séquence `3'-TAC-TTC-GGA-ATT-5'`. Donner l'ARNm correspondant.",
    exoSol: "Par complémentarité ($A \\to U$, $T \\to A$, $C \\to G$, $G \\to C$) : `5'-AUG-AAG-CCU-UAA-3'`.",
  },
];

function makeSvtItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const t = SVT_THEMES[idx % SVT_THEMES.length];
  const level = idx % 2 === 0 ? "Première / 1ère S" : "Terminale S2 / D";

  if (mode === "qcm") {
    return {
      id: `bank-svt-qcm-${idx}`,
      mode,
      subject: "svt",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `QCM SVT #${idx + 1} — ${t.ch}`,
      points: 2,
      preview: t.q,
      regions: ["tous"],
      block: {
        id: `b-s-qcm-${idx}`,
        type: "qcm",
        title: `Question SVT (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: t.q,
        qcmChoices: t.choices.map((txt, cIdx) => ({
          id: ["A", "B", "C", "D"][cIdx],
          label: ["A", "B", "C", "D"][cIdx],
          text: txt,
          isCorrect: cIdx === 0,
        })),
        solution: `${t.sol} Réponse : **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-svt-cours-${idx}`,
      mode,
      subject: "svt",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `Notion clé SVT #${idx + 1} — ${t.ch}`,
      points: 0,
      preview: t.sol,
      regions: ["tous"],
      block: {
        id: `b-s-c-${idx}`,
        type: "theorie",
        title: `${t.ch} — Synthèse (#${idx + 1})`,
        content: `${t.sol}\n\n- **À retenir :** toujours relier la structure biologique observée à sa fonction physiologique.`,
      },
    };
  }

  return {
    id: `bank-svt-${mode}-${idx}`,
    mode,
    subject: "svt",
    level,
    chapter: t.ch,
    difficulty: diff,
    title: `${mode === "devoir" ? "Devoir SVT" : "Exercice SVT"} #${idx + 1} — ${t.ch}`,
    points: mode === "devoir" ? 6 : 4,
    preview: t.exo,
    regions: ["tous"],
    block: {
      id: `b-s-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Restitution des connaissances" : "Exercice"} — ${t.ch} (#${idx + 1})`,
      points: mode === "devoir" ? 6 : 4,
      difficulty: diff,
      content: t.exo,
      solution: t.exoSol,
    },
  };
}

const ANGLAIS_ITEMS = [
  {
    ch: "Grammar — Conditionals (If-clauses)",
    q: "Choose the correct form: *If young people had access to digital labs, they ___ more science projects.*",
    choices: ["would create", "will create", "created", "create"],
    sol: "Conditional Type 2 (`If + Past Simple, ... would + Base Verb`) expresses an unreal/hypothetical situation in the present.",
    exo: "Rewrite using the Conditional Type 3: *She didn't revise her notes, so she failed the test.*",
    exoSol: "*If she had revised her notes, she wouldn't have failed the test.*",
  },
  {
    ch: "Grammar — Passive Voice & Tenses",
    q: "Select the right passive form: *Solar panels ___ across rural schools since 2023.*",
    choices: ["have been installed", "are installing", "was installed", "install"],
    sol: "`since 2023` requires the Present Perfect Passive (`have been + past participle`).",
    exo: "Turn into the passive voice: *The ministry published the new curriculum yesterday.*",
    exoSol: "*The new curriculum was published by the ministry yesterday.*",
  },
  {
    ch: "Vocabulary — Environment & Youth Entrepreneurship",
    q: "Which linker correctly expresses contrast? *___ the heavy rainfall, the harvest remained stable.*",
    choices: ["Despite", "Because of", "Therefore", "Although"],
    sol: "`Despite` is followed by a noun phrase (`the heavy rainfall`), whereas `Although` requires a full clause.",
    exo: "Write a 10-line paragraph explaining two concrete solutions against youth unemployment in your country.",
    exoSol: "Expected elements: vocational training, micro-credit for startups, clear topic sentence + linking words (*First, Moreover, Consequently*).",
  },
];

function makeAnglaisItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const t = ANGLAIS_ITEMS[idx % ANGLAIS_ITEMS.length];
  const level = idx % 2 === 0 ? "3ème / Seconde" : "Première / Terminale";

  if (mode === "qcm") {
    return {
      id: `bank-anglais-qcm-${idx}`,
      mode,
      subject: "anglais",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `English MCQ #${idx + 1} — ${t.ch}`,
      points: 2,
      preview: t.q,
      regions: ["tous"],
      block: {
        id: `b-a-qcm-${idx}`,
        type: "qcm",
        title: `MCQ — ${t.ch} (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: t.q,
        qcmChoices: t.choices.map((txt, cIdx) => ({
          id: ["A", "B", "C", "D"][cIdx],
          label: ["A", "B", "C", "D"][cIdx],
          text: txt,
          isCorrect: cIdx === 0,
        })),
        solution: `${t.sol} Answer: **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-anglais-cours-${idx}`,
      mode,
      subject: "anglais",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `Grammar & Methodology #${idx + 1} — ${t.ch}`,
      points: 0,
      preview: t.sol,
      regions: ["tous"],
      block: {
        id: `b-a-c-${idx}`,
        type: "theorie",
        title: `${t.ch} (#${idx + 1})`,
        content: `**Key rule:** ${t.sol}\n\n- **Example:** *${t.exoSol}*`,
      },
    };
  }

  return {
    id: `bank-anglais-${mode}-${idx}`,
    mode,
    subject: "anglais",
    level,
    chapter: t.ch,
    difficulty: diff,
    title: `${mode === "devoir" ? "Devoir d'Anglais" : "English Exercise"} #${idx + 1} — ${t.ch}`,
    points: mode === "devoir" ? 6 : 4,
    preview: t.exo,
    regions: ["tous"],
    block: {
      id: `b-a-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Linguistic Competence / Writing" : "Exercise"} (#${idx + 1})`,
      points: mode === "devoir" ? 6 : 4,
      difficulty: diff,
      content: t.exo,
      solution: t.exoSol,
    },
  };
}

const HISTOIRE_ITEMS = [
  {
    ch: "Décolonisation & Indépendances africaines",
    q: "En quelle année dix-sept pays africains (dont le Sénégal, la Côte d'Ivoire, le Cameroun et le Mali) ont-ils accédé à l'indépendance ?",
    choices: ["1960", "1956", "1945", "1963"],
    sol: "**1960** est appelée « l'année de l'Afrique » avec l'indépendance de 17 États africains.",
    exo: "Analyser deux facteurs internes et deux facteurs externes ayant accéléré la décolonisation en Afrique francophone après 1945.",
    exoSol: "Internes : émergence des élites et syndicats africains (RDA), prise de conscience des anciens combattants. Externes : affaiblissement européen, Charte de l'ONU, conférence de Bandung (1955).",
  },
  {
    ch: "Grands empires ouest-africains & Traite",
    q: "Quel souverain de l'Empire du Mali est célèbre pour son pèlerinage à La Mecque en 1324 et le rayonnement de Tombouctou ?",
    choices: ["Kankou Moussa (Mansa Moussa)", "Askia Mohammed", "Samory Touré", "Behanzin"],
    sol: "**Kankou Moussa** fit de Tombouctou et Gao des pôles intellectuels et commerciaux majeurs au XIVe siècle.",
    exo: "Expliquer le rôle économique et culturel du commerce transsaharien dans l'essor des empires du Ghana, du Mali et du Songhaï.",
    exoSol: "Échange d'or et d'ivoire contre le sel gemme (Taghaza) et les manuscrits ; contrôle des routes caravanières et financement d'universités comme Sankoré.",
  },
  {
    ch: "Géopolitique & Intégration régionale (CEDEAO / UA)",
    q: "En quelle année a été créée l'Organisation de l'Unité Africaine (OUA), devenue Union Africaine (UA) en 2002 ?",
    choices: ["1963 à Addis-Abeba", "1975 à Lagos", "1958 à Accra", "1994 à Abuja"],
    sol: "L'OUA a été fondée le **25 mai 1963** à Addis-Abeba (Éthiopie).",
    exo: "Présenter les objectifs économiques et sécuritaires d'une organisation régionale africaine (CEDEAO ou CEMAC).",
    exoSol: "Libre circulation des biens et des personnes, intégration douanière et monétaire, maintien de la paix et stabilité régionale.",
  },
];

function makeHistoireItem(mode: StudioMode, idx: number): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const t = HISTOIRE_ITEMS[idx % HISTOIRE_ITEMS.length];
  const level = idx % 2 === 0 ? "3ème / Seconde" : "Première / Terminale";

  if (mode === "qcm") {
    return {
      id: `bank-histoire-qcm-${idx}`,
      mode,
      subject: "histoire",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `QCM Histoire-Géo #${idx + 1} — ${t.ch}`,
      points: 2,
      preview: t.q,
      regions: ["tous"],
      block: {
        id: `b-h-qcm-${idx}`,
        type: "qcm",
        title: `QCM Repères (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: t.q,
        qcmChoices: t.choices.map((txt, cIdx) => ({
          id: ["A", "B", "C", "D"][cIdx],
          label: ["A", "B", "C", "D"][cIdx],
          text: txt,
          isCorrect: cIdx === 0,
        })),
        solution: `${t.sol} Réponse : **A**.`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-histoire-cours-${idx}`,
      mode,
      subject: "histoire",
      level,
      chapter: t.ch,
      difficulty: diff,
      title: `Synthèse Histoire-Géo #${idx + 1} — ${t.ch}`,
      points: 0,
      preview: t.sol,
      regions: ["tous"],
      block: {
        id: `b-h-c-${idx}`,
        type: "theorie",
        title: `${t.ch} — Repère essentiel (#${idx + 1})`,
        content: `${t.sol}\n\n- **Piste documentaire :** croiser dates clés, acteurs historiques et cartes géopolitiques.`,
      },
    };
  }

  return {
    id: `bank-histoire-${mode}-${idx}`,
    mode,
    subject: "histoire",
    level,
    chapter: t.ch,
    difficulty: diff,
    title: `${mode === "devoir" ? "Sujet de Dissertation" : "Exercice documentaire"} #${idx + 1} — ${t.ch}`,
    points: mode === "devoir" ? 10 : 5,
    preview: t.exo,
    regions: ["tous"],
    block: {
      id: `b-h-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Dissertation / Étude de document" : "Exercice"} (#${idx + 1})`,
      points: mode === "devoir" ? 10 : 5,
      difficulty: diff,
      content: t.exo,
      solution: t.exoSol,
    },
  };
}

function makeHumanitiesItem(
  subject: "francais" | "philosophie",
  mode: StudioMode,
  idx: number
): BankItem {
  const diff = DIFFICULTIES[idx % 3];
  const isFr = subject === "francais";
  const ch = isFr
    ? idx % 2 === 0
      ? "Figures de style & Commentaire"
      : "Littérature francophone & Négritude"
    : idx % 2 === 0
      ? "La conscience et la liberté"
      : "L'État, le droit et la justice";

  const q = isFr
    ? "Quelle figure de style consiste à rapprocher deux termes sans mot de comparaison (ex : *Ce toit tranquille où marchent des colombes*) ?"
    : "Quel philosophe affirme : *« L'homme est condamné à être libre »* ?";

  const choices = isFr
    ? ["La métaphore", "La comparaison", "L'antithèse", "La litote"]
    : ["Jean-Paul Sartre", "René Descartes", "Baruch Spinoza", "Emmanuel Kant"];

  const exo = isFr
    ? "Rédiger l'introduction d'un commentaire composé sur le thème de l'engagement littéraire chez Aimé Césaire ou Léopold Sédar Senghor."
    : "Problématiser le sujet suivant et proposer un plan en trois parties : *La technique libère-t-elle l'être humain ?*";

  const exoSol = isFr
    ? "Amorce contextuelle (mouvement de la Négritude), présentation du texte, problématique autour de la parole poétique comme arme d'émancipation, annonce des axes."
    : "I. La technique comme outil d'affranchissement des contraintes naturelles. II. Les risques d'aliénation et de dépendance technique. III. Vers une maîtrise éthique et politique de la technique.";

  if (mode === "qcm") {
    return {
      id: `bank-${subject}-qcm-${idx}`,
      mode,
      subject,
      level: isFr ? "Seconde / Première" : "Terminale",
      chapter: ch,
      difficulty: diff,
      title: `QCM ${isFr ? "Français" : "Philo"} #${idx + 1} — ${ch}`,
      points: 2,
      preview: q,
      regions: ["tous"],
      block: {
        id: `b-${subject}-qcm-${idx}`,
        type: "qcm",
        title: `QCM — ${ch} (#${idx + 1})`,
        points: 2,
        difficulty: diff,
        content: q,
        qcmChoices: choices.map((txt, cIdx) => ({
          id: ["A", "B", "C", "D"][cIdx],
          label: ["A", "B", "C", "D"][cIdx],
          text: txt,
          isCorrect: cIdx === 0,
        })),
        solution: `Bonne réponse : **A** (${choices[0]}).`,
      },
    };
  }

  if (mode === "cours") {
    return {
      id: `bank-${subject}-cours-${idx}`,
      mode,
      subject,
      level: isFr ? "Première" : "Terminale",
      chapter: ch,
      difficulty: diff,
      title: `Méthodologie #${idx + 1} — ${ch}`,
      points: 0,
      preview: exoSol,
      regions: ["tous"],
      block: {
        id: `b-${subject}-c-${idx}`,
        type: "theorie",
        title: `${ch} (#${idx + 1})`,
        content: exoSol,
      },
    };
  }

  return {
    id: `bank-${subject}-${mode}-${idx}`,
    mode,
    subject,
    level: isFr ? "Première" : "Terminale",
    chapter: ch,
    difficulty: diff,
    title: `${mode === "devoir" ? "Sujet de Devoir" : "Exercice méthodologique"} #${idx + 1} — ${ch}`,
    points: mode === "devoir" ? 10 : 5,
    preview: exo,
    regions: ["tous"],
    block: {
      id: `b-${subject}-ex-${idx}`,
      type: "exercice",
      title: `${mode === "devoir" ? "Dissertation / Sujet type Bac" : "Exercice"} (#${idx + 1})`,
      points: mode === "devoir" ? 10 : 5,
      difficulty: diff,
      content: exo,
      solution: exoSol,
    },
  };
}

function buildItem(subject: Subject, mode: StudioMode, idx: number): BankItem {
  switch (subject) {
    case "maths":
      return makeMathsItem(mode, idx);
    case "physique":
      return makePhysiqueItem(mode, idx);
    case "chimie":
      return makeChimieItem(mode, idx);
    case "svt":
      return makeSvtItem(mode, idx);
    case "anglais":
      return makeAnglaisItem(mode, idx);
    case "histoire":
      return makeHistoireItem(mode, idx);
    case "francais":
    case "philosophie":
      return makeHumanitiesItem(subject, mode, idx);
  }
}

export const TOTAL_BANK_ITEMS_COUNT = 8 * 4 * TOTAL_PER_SUBJECT_PER_MODE; // 4 800 ressources

export function queryBank({
  mode,
  subject,
  difficulty,
  search,
  page = 1,
  pageSize = 8,
}: {
  mode: StudioMode;
  subject: Subject;
  difficulty?: DifficultyLevel | "toutes";
  search?: string;
  page?: number;
  pageSize?: number;
}): {
  items: BankItem[];
  totalMatching: number;
  totalPages: number;
  totalForSubjectMode: number;
} {
  const q = (search ?? "").trim().toLowerCase();

  // Génération à la volée des indices correspondant au filtre
  const allForSubjectMode: BankItem[] = [];
  for (let i = 0; i < TOTAL_PER_SUBJECT_PER_MODE; i++) {
    const item = buildItem(subject, mode, i);
    if (difficulty && difficulty !== "toutes" && item.difficulty !== difficulty) {
      continue;
    }
    if (
      q &&
      !item.title.toLowerCase().includes(q) &&
      !item.chapter.toLowerCase().includes(q) &&
      !item.preview.toLowerCase().includes(q)
    ) {
      continue;
    }
    allForSubjectMode.push(item);
  }

  const totalMatching = allForSubjectMode.length;
  const totalPages = Math.max(1, Math.ceil(totalMatching / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: allForSubjectMode.slice(start, start + pageSize),
    totalMatching,
    totalPages,
    totalForSubjectMode: TOTAL_PER_SUBJECT_PER_MODE,
  };
}
