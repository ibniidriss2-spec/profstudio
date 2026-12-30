import { NextRequest, NextResponse } from "next/server";
import { queryBank } from "@/lib/bankEngine";
import { CourseBlock, DiagramId, StudioMode, Subject } from "@/lib/types";

interface AiRequestBody {
  mode:
    | "smart_command"
    | "generate_course"
    | "add_exercise"
    | "add_qcm"
    | "simplify"
    | "variant_ab";
  subject: Subject;
  level: string;
  topic: string;
  prompt?: string;
  studioMode?: StudioMode;
  existingBlocks?: CourseBlock[];
}

function uid() {
  return `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const DEFAULT_DIAGRAM: Partial<Record<Subject, DiagramId>> = {
  maths: "maths_fonction",
  physique: "physique_circuit",
  chimie: "chimie_titrage",
  svt: "biologie_cellule",
};

function extractRequestedCount(prompt: string): number {
  const match = prompt.match(/\b(\d{1,2})\b/);
  if (!match) return 4;
  return Math.min(15, Math.max(1, Number(match[1])));
}

function extractSearchKeywords(prompt: string): string {
  const stopWords = new Set([
    "je",
    "veux",
    "voudrais",
    "donne",
    "donner",
    "propose",
    "proposer",
    "fais",
    "faire",
    "ajoute",
    "ajouter",
    "cree",
    "créer",
    "des",
    "les",
    "une",
    "sur",
    "pour",
    "dans",
    "cette",
    "lecon",
    "leçon",
    "exercice",
    "exercices",
    "qcm",
    "devoir",
    "cours",
    "avec",
    "qui",
    "que",
    "moi",
    "par",
    "en",
    "de",
    "du",
    "la",
    "le",
    "un",
  ]);
  const tokens = prompt
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stopWords.has(w) && !/^\d+$/.test(w));

  return tokens.join(" ");
}

function generateMissingItemByAi(
  subject: Subject,
  level: string,
  topic: string,
  studioMode: StudioMode,
  idx: number
): CourseBlock {
  const cleanTopic = topic.trim() || "notion demandée";
  const isIpp =
    cleanTopic.toLowerCase().includes("partie") ||
    cleanTopic.toLowerCase().includes("intégral") ||
    cleanTopic.toLowerCase().includes("integral");

  if (studioMode === "qcm") {
    return {
      id: uid(),
      type: "qcm",
      title: `QCM généré par l'IA #${idx + 1} — ${cleanTopic}`,
      points: 2,
      content: isIpp
        ? `Lors d'une intégration par parties pour $\\int x\\ln(x)\\,dx$, quel choix est le plus judicieux pour $u(x)$ et $v'(x)$ ?`
        : `Question ciblée sur **${cleanTopic}** (niveau ${level}) : quelle affirmation est exacte ?`,
      qcmChoices: isIpp
        ? [
            { id: "A", label: "A", text: "$u(x) = \\ln(x)$ et $v'(x) = x$", isCorrect: true },
            { id: "B", label: "B", text: "$u(x) = x$ et $v'(x) = \\ln(x)$", isCorrect: false },
            { id: "C", label: "C", text: "$u(x) = x\\ln(x)$ et $v'(x) = 0$", isCorrect: false },
            { id: "D", label: "D", text: "$u(x) = 1$ et $v'(x) = \\ln(x)$", isCorrect: false },
          ]
        : [
            { id: "A", label: "A", text: `Propriété fondamentale vérifiée de ${cleanTopic}`, isCorrect: true },
            { id: "B", label: "B", text: "Hypothèse contraire (distracteur)", isCorrect: false },
            { id: "C", label: "C", text: "Confusion d'unité ou de signe", isCorrect: false },
            { id: "D", label: "D", text: "Cas particulier non généralisable", isCorrect: false },
          ],
      solution: isIpp
        ? "On choisit $u(x) = \\ln(x)$ car sa dérivée $\\frac{1}{x}$ simplifie le produit $u'(x)v(x)$. Réponse : **A**."
        : `Réponse : **A** — conforme au programme de ${level}.`,
    };
  }

  if (subject === "maths" && isIpp) {
    const n = idx + 1;
    return {
      id: uid(),
      type: "exercice",
      title: `Exercice IA #${idx + 1} — Intégration par parties (${level})`,
      points: 4,
      content:
        idx % 2 === 0
          ? `Calculer par intégration par parties :\n$$K_${n} = \\int_{1}^{e} x^{${n}} \\ln(x)\\,dx$$`
          : `À l'aide d'une intégration par parties, calculer :\n$$L_${n} = \\int_{0}^{\\pi} ${n}x \\cos(x)\\,dx$$`,
      solution:
        idx % 2 === 0
          ? `Poser $u(x) = \\ln(x)$ ($u'(x) = \\frac{1}{x}$) et $v'(x) = x^{${n}}$ ($v(x) = \\frac{x^{${n + 1}}}{${n + 1}}$).`
          : `Poser $u(x) = ${n}x$ ($u'(x) = ${n}$) et $v'(x) = \\cos(x)$ ($v(x) = \\sin(x)$), puis intégrer.`,
    };
  }

  return {
    id: uid(),
    type: "exercice",
    title: `Exercice généré par l'IA #${idx + 1} — ${cleanTopic}`,
    points: 4,
    content: `**Sujet ciblé (${level}) — ${cleanTopic} :**\n1. Énoncer la définition ou la loi principale liée à **${cleanTopic}**.\n2. Appliquer cette méthode à un cas concret d'examen et justifier chaque étape.`,
    solution: `Corrigé type (${level}) : 1. Rappel rigoureux du cours sur ${cleanTopic} ; 2. Application numérique ou rédaction structurée complète.`,
  };
}

function buildLessonAdjustment(
  subject: Subject,
  level: string,
  topic: string,
  prompt: string,
  existingBlocks: CourseBlock[]
): { blocks: CourseBlock[]; message: string } {
  const lower = prompt.toLowerCase();
  const added: CourseBlock[] = [];

  if (
    lower.includes("démonstration") ||
    lower.includes("demonstration") ||
    lower.includes("preuve") ||
    lower.includes("théorie") ||
    lower.includes("explication")
  ) {
    added.push({
      id: uid(),
      type: "theorie",
      title: `Approfondissement IA — ${topic}`,
      content: `Suite à votre demande (« *${prompt}* ») :\n\nOn détaille ici le raisonnement complet pour le niveau **${level}**. Chaque hypothèse est vérifiée avant d'appliquer la propriété principale.`,
    });
  }

  if (lower.includes("formule") || lower.includes("propriété") || lower.includes("intégrale")) {
    added.push({
      id: uid(),
      type: "formule",
      title: `Formule ajoutée par l'IA — ${topic}`,
      formula:
        subject === "maths"
          ? "\\int_{a}^{b} u(x)v'(x)\\,dx = [u(x)v(x)]_{a}^{b} - \\int_{a}^{b} u'(x)v(x)\\,dx"
          : subject === "physique"
            ? "\\sum \\vec{F}_{\\text{ext}} = m\\vec{a}"
            : "\\ce{A + B -> C + D}",
      content: `Adaptée à la leçon : **${topic}**.`,
    });
  }

  if (lower.includes("exemple") || lower.includes("application")) {
    added.push({
      id: uid(),
      type: "exemple",
      title: `Exemple détaillé IA — ${topic}`,
      content: `Application demandée sur **${topic}** (${level}).`,
      solution:
        "Étape 1 : Poser les données. Étape 2 : Appliquer la formule. Étape 3 : Conclure clairement.",
    });
  }

  if (lower.includes("exercice") || lower.includes("application")) {
    added.push(generateMissingItemByAi(subject, level, topic, "exercices", 0));
  }

  if (added.length === 0) {
    added.push({
      id: uid(),
      type: "theorie",
      title: `Section personnalisée IA`,
      content: `**Contenu adapté à votre consigne :** *${prompt}*\n\n- Point clé 1 adapté à la classe de **${level}**.\n- Point clé 2 : mise en application directe avec vérification des conditions.`,
    });
  }

  return {
    blocks: [...existingBlocks, ...added],
    message: `${added.length} bloc(s) ajouté(s) à votre leçon selon votre instruction.`,
  };
}

function buildGeneratedCourse(
  subject: Subject,
  level: string,
  topic: string
): { title: string; subtitle: string; blocks: CourseBlock[] } {
  const cleanTopic = topic.trim() || "Notion du programme";
  const bankExo = queryBank({ mode: "exercices", subject, page: 1, pageSize: 1 }).items[0];
  const bankCourse = queryBank({ mode: "cours", subject, page: 1, pageSize: 1 }).items[0];

  const blocks: CourseBlock[] = [
    {
      id: uid(),
      type: "objectif",
      title: "Objectifs pédagogiques",
      content: `- Maîtriser les notions fondamentales autour de **${cleanTopic}**.\n- Appliquer la méthode attendue en **${level}**.`,
    },
    {
      id: uid(),
      type: "theorie",
      title: `1. ${cleanTopic}`,
      content: `Développement structuré pour le niveau **${level}** : définitions, propriétés et conseils méthodologiques.`,
    },
  ];

  if (bankCourse) {
    blocks.push({
      ...JSON.parse(JSON.stringify(bankCourse.block)),
      id: uid(),
    });
  }

  const diagram = DEFAULT_DIAGRAM[subject];
  if (diagram) {
    blocks.push({
      id: uid(),
      type: "schema",
      title: "Schéma scientifique",
      content: `Illustration associée à **${cleanTopic}**.`,
      diagramId: diagram,
      diagramCaption: `Figure : ${cleanTopic}.`,
    });
  }

  if (bankExo) {
    blocks.push({
      ...JSON.parse(JSON.stringify(bankExo.block)),
      id: uid(),
    });
  }

  return {
    title: cleanTopic,
    subtitle: `Cours structuré — ${level}`,
    blocks,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AiRequestBody;
    const {
      mode,
      subject,
      level,
      topic,
      prompt = "",
      studioMode = "cours",
      existingBlocks = [],
    } = body;

    if (mode === "smart_command") {
      if (studioMode === "cours") {
        const adjusted = buildLessonAdjustment(
          subject,
          level,
          topic,
          prompt || topic,
          existingBlocks
        );
        return NextResponse.json({
          kind: "lesson_adjusted",
          message: adjusted.message,
          blocks: adjusted.blocks,
        });
      }

      // Pour Exercices, Devoir ou QCM : chercher d'abord dans la banque, puis compléter par l'IA si absent
      const requestedCount = extractRequestedCount(prompt);
      const keywords = extractSearchKeywords(prompt) || topic;
      const tokens = keywords.split(/\s+/).filter(Boolean);

      // Recherche dans la banque avec correspondance progressive
      let bankRes = queryBank({
        mode: studioMode,
        subject,
        search: keywords,
        page: 1,
        pageSize: requestedCount,
      });

      if (bankRes.items.length === 0 && tokens.length > 0) {
        // Essaie chaque mot-clé significatif (ex: "integrale", "partie", "ohm"...)
        for (const tok of tokens) {
          const tryRes = queryBank({
            mode: studioMode,
            subject,
            search: tok,
            page: 1,
            pageSize: requestedCount,
          });
          if (tryRes.items.length > 0) {
            bankRes = tryRes;
            break;
          }
        }
      }

      const proposals: {
        id: string;
        origin: "banque" | "ia";
        block: CourseBlock;
      }[] = bankRes.items.map((item) => ({
        id: item.id,
        origin: "banque",
        block: {
          ...JSON.parse(JSON.stringify(item.block)),
          id: uid(),
        },
      }));

      const missing = Math.max(0, requestedCount - proposals.length);
      for (let i = 0; i < missing; i++) {
        proposals.push({
          id: uid(),
          origin: "ia",
          block: generateMissingItemByAi(
            subject,
            level,
            keywords || prompt,
            studioMode,
            i
          ),
        });
      }

      return NextResponse.json({
        kind: "proposals",
        fromBankCount: bankRes.items.length,
        generatedByAiCount: missing,
        proposals,
      });
    }

    if (mode === "generate_course") {
      return NextResponse.json(buildGeneratedCourse(subject, level, topic));
    }

    if (mode === "add_exercise") {
      const item = queryBank({
        mode: "exercices",
        subject,
        page: Math.floor(Math.random() * 10) + 1,
        pageSize: 1,
      }).items[0];
      return NextResponse.json({
        block: { ...JSON.parse(JSON.stringify(item.block)), id: uid() },
      });
    }

    if (mode === "add_qcm") {
      const item = queryBank({
        mode: "qcm",
        subject,
        page: Math.floor(Math.random() * 10) + 1,
        pageSize: 1,
      }).items[0];
      return NextResponse.json({
        block: { ...JSON.parse(JSON.stringify(item.block)), id: uid() },
      });
    }

    if (mode === "variant_ab") {
      const blocks = existingBlocks.map((b) =>
        b.type === "exercice" || b.type === "qcm"
          ? {
              ...b,
              id: uid(),
              title: `${b.title} (Sujet B)`,
            }
          : b
      );
      return NextResponse.json({ blocks });
    }

    if (mode === "simplify") {
      const blocks = existingBlocks.map((b) =>
        b.type === "theorie"
          ? {
              ...b,
              content: `${b.content}\n\n**Synthèse (${level}) :** Retenez la méthode étape par étape.`,
            }
          : b
      );
      return NextResponse.json({ blocks });
    }

    return NextResponse.json({ error: "Mode inconnu" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors du traitement IA" },
      { status: 500 }
    );
  }
}
