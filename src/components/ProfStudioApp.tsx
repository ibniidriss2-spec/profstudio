"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Crown,
  Database,
  Dna,
  Download,
  Eye,
  FilePlus2,
  FileSpreadsheet,
  FlaskConical,
  FolderOpen,
  Globe2,
  Languages,
  Landmark,
  ListChecks,
  Lock,
  Menu,
  PenTool,
  Plus,
  Printer,
  Save,
  Scale,
  Sparkles,
  Trash2,
  Wand2,
  X,
} from "lucide-react";
import { CurriculumChapter, getCountryByCode } from "@/lib/countries";
import {
  LessonInfo,
  LessonModelTemplate,
  StructuredChapter,
} from "@/lib/courseHierarchy";
import { exportElementToPdf } from "@/lib/pdfExport";
import { ALL_SUBJECTS, PLANS, SUBJECT_META } from "@/lib/plans";
import { createStarterDocument } from "@/lib/templates";
import {
  BlockType,
  CourseBlock,
  CourseDocument,
  LayoutTheme,
  StudioMode,
  Subject,
  TeacherProfile,
  UsageState,
} from "@/lib/types";
import { A4Preview } from "./A4Preview";
import { BankPanel } from "./BankPanel";
import { BlockEditor } from "./BlockEditor";
import { CourseNavigator } from "./CourseNavigator";
import { CurriculumView } from "./CurriculumView";
import { OnboardingModal } from "./OnboardingModal";
import { PricingModal } from "./PricingModal";

const STORAGE_COURSES_KEY = "profstudio_courses_v2";
const STORAGE_USAGE_KEY = "profstudio_usage_v2";
const STORAGE_PROFILE_KEY = "profstudio_profile_v2";

const SUBJECT_ICONS: Record<Subject, React.ReactNode> = {
  maths: <Calculator className="h-3.5 w-3.5" />,
  physique: <Atom className="h-3.5 w-3.5" />,
  chimie: <FlaskConical className="h-3.5 w-3.5" />,
  svt: <Dna className="h-3.5 w-3.5" />,
  anglais: <Languages className="h-3.5 w-3.5" />,
  histoire: <Landmark className="h-3.5 w-3.5" />,
  francais: <PenTool className="h-3.5 w-3.5" />,
  philosophie: <Scale className="h-3.5 w-3.5" />,
};

const STUDIO_NAV: {
  id: StudioMode | "programme";
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "cours",
    label: "Préparer un Cours",
    subtitle: "Classes → Chapitres → Leçons",
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: "exercices",
    label: "Préparer des Exercices",
    subtitle: "Banque + IA sur mesure",
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
  {
    id: "devoir",
    label: "Préparer un Devoir",
    subtitle: "Contrôles & barèmes /20",
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
  {
    id: "qcm",
    label: "Préparer un QCM",
    subtitle: "Choix multiples A/B/C/D",
    icon: <ListChecks className="h-4 w-4" />,
  },
  {
    id: "programme",
    label: "Programme Officiel",
    subtitle: "Chapitres de votre pays",
    icon: <Compass className="h-4 w-4" />,
  },
];

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

interface AiProposal {
  id: string;
  origin: "banque" | "ia";
  block: CourseBlock;
}

export function ProfStudioApp() {
  const [profile, setProfile] = useState<TeacherProfile>({
    fullName: "Prof. Nadia Diallo",
    email: "",
    countryCode: "TD",
    primarySubject: "maths",
    schoolName: "Lycée Félix Éboué",
    defaultLevel: "Terminale D",
    onboarded: false,
  });

  const [navSection, setNavSection] = useState<StudioMode | "programme">(
    "cours"
  );
  // Quand on clique sur "Préparer un Cours", on affiche d'abord le parcours progressif (Classes -> Chapitres -> Leçons -> 100 modèles)
  const [courseViewMode, setCourseViewMode] = useState<"browse" | "editor">(
    "browse"
  );

  const [doc, setDoc] = useState<CourseDocument>(() =>
    createStarterDocument("maths", "cours", "TD")
  );
  const [savedCourses, setSavedCourses] = useState<CourseDocument[]>([]);
  const [usage, setUsage] = useState<UsageState>({
    plan: "gratuit",
    pdfExportsThisMonth: 0,
    aiGenerationsThisMonth: 0,
    savedCoursesCount: 0,
  });

  const [studioTab, setStudioTab] = useState<"editeur" | "banque" | "pdf">(
    "editeur"
  );
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);

  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [pricingReason, setPricingReason] = useState<string | null>(null);

  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiProposals, setAiProposals] = useState<AiProposal[]>([]);
  const [aiStats, setAiStats] = useState<{
    fromBank: number;
    fromAi: number;
  } | null>(null);

  const [pdfExporting, setPdfExporting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const planDef = PLANS[usage.plan];
  const country = getCountryByCode(profile.countryCode);
  const activeMode: StudioMode =
    navSection === "programme" ? "cours" : navSection;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const rawProfile = localStorage.getItem(STORAGE_PROFILE_KEY);
        if (rawProfile) {
          const parsedProfile = JSON.parse(rawProfile) as TeacherProfile;
          if (parsedProfile?.countryCode) {
            setProfile(parsedProfile);
            setDoc(
              createStarterDocument(
                parsedProfile.primarySubject || "maths",
                "cours",
                parsedProfile.countryCode,
                parsedProfile.fullName,
                parsedProfile.schoolName
              )
            );
          }
        } else {
          setOnboardingOpen(true);
        }

        const rawCourses = localStorage.getItem(STORAGE_COURSES_KEY);
        if (rawCourses) {
          const parsed = JSON.parse(rawCourses) as CourseDocument[];
          if (Array.isArray(parsed)) setSavedCourses(parsed);
        }

        const rawUsage = localStorage.getItem(STORAGE_USAGE_KEY);
        if (rawUsage) {
          const parsedUsage = JSON.parse(rawUsage) as UsageState;
          if (parsedUsage?.plan && PLANS[parsedUsage.plan]) {
            setUsage(parsedUsage);
          }
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 3500);
  };

  const persistUsage = (next: UsageState) => {
    setUsage(next);
    try {
      localStorage.setItem(STORAGE_USAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const persistCourses = (next: CourseDocument[]) => {
    setSavedCourses(next);
    try {
      localStorage.setItem(STORAGE_COURSES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const openUpgrade = (reason: string) => {
    setPricingReason(reason);
    setPricingOpen(true);
  };

  const handleCompleteOnboarding = (nextProfile: TeacherProfile) => {
    setProfile(nextProfile);
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(nextProfile));
    } catch {
      // ignore
    }
    setOnboardingOpen(false);
    setDoc(
      createStarterDocument(
        nextProfile.primarySubject,
        "cours",
        nextProfile.countryCode,
        nextProfile.fullName,
        nextProfile.schoolName
      )
    );
    setNavSection("cours");
    setCourseViewMode("browse");
    const chosen = getCountryByCode(nextProfile.countryCode);
    showToast(
      `Programme ouvert : ${chosen.name} — ${SUBJECT_META[nextProfile.primarySubject].label}`
    );
  };

  const handleSwitchStudio = (target: StudioMode | "programme") => {
    setNavSection(target);
    setSidebarOpen(false);
    setAiProposals([]);
    setAiStats(null);
    if (target === "cours") {
      setCourseViewMode("browse");
      return;
    }
    if (target !== "programme") {
      setDoc(
        createStarterDocument(
          doc.subject,
          target,
          profile.countryCode,
          profile.fullName,
          profile.schoolName
        )
      );
      setStudioTab("editeur");
    }
  };

  const handleSwitchSubject = (subj: Subject) => {
    setAiProposals([]);
    setAiStats(null);
    if (navSection === "programme" || (navSection === "cours" && courseViewMode === "browse")) {
      setDoc((prev) => ({ ...prev, subject: subj }));
      return;
    }
    setDoc(
      createStarterDocument(
        subj,
        activeMode,
        profile.countryCode,
        profile.fullName,
        profile.schoolName
      )
    );
    showToast(`Matière : ${SUBJECT_META[subj].label}`);
  };

  const handleSelectLessonModel = (
    className: string,
    chapter: StructuredChapter,
    lesson: LessonInfo,
    model: LessonModelTemplate
  ) => {
    const nextDoc = createStarterDocument(
      doc.subject,
      "cours",
      profile.countryCode,
      profile.fullName,
      profile.schoolName
    );
    nextDoc.level = className;
    nextDoc.className = className;
    nextDoc.title = `Leçon ${lesson.number} : ${lesson.title}`;
    nextDoc.subtitle = `${country.name} • ${className} • Ch.${chapter.number} (${model.approach})`;
    nextDoc.duration = lesson.duration;
    nextDoc.blocks = JSON.parse(JSON.stringify(model.blocks));

    setDoc(nextDoc);
    setCourseViewMode("editor");
    setStudioTab("editeur");
    showToast(`Modèle #${model.index} chargé — vous pouvez tout ajuster !`);
  };

  const handleLaunchChapter = (
    chapter: CurriculumChapter,
    mode: StudioMode
  ) => {
    const starter = createStarterDocument(
      doc.subject,
      mode,
      profile.countryCode,
      profile.fullName,
      profile.schoolName
    );
    starter.title = chapter.title;
    starter.subtitle = `${country.name} • Durée conseillée : ${chapter.hours}`;
    starter.blocks = [
      {
        id: createId("obj"),
        type: "objectif",
        title: "Compétences officielles du programme",
        content: chapter.competencies.map((c) => `- ${c}`).join("\n"),
      },
      ...starter.blocks.filter((b) => b.type !== "objectif"),
    ];
    setDoc(starter);
    setNavSection(mode);
    if (mode === "cours") setCourseViewMode("editor");
    setStudioTab("editeur");
    showToast(`Atelier « ${mode.toUpperCase()} » ouvert pour ce chapitre !`);
  };

  const handleInsertFromBank = (block: CourseBlock) => {
    setDoc((prev) => ({
      ...prev,
      blocks: [...prev.blocks, block],
    }));
    showToast(`Ajouté depuis la banque : ${block.title}`);
  };

  const handleAddBlock = (type: BlockType) => {
    if (type === "schema" && !planDef.limits.svgDiagrams) {
      openUpgrade(
        "La bibliothèque complète de schémas scientifiques SVG est incluse dès l'offre Pro."
      );
      return;
    }

    const defaults: Record<BlockType, Partial<CourseBlock>> = {
      objectif: {
        title: "Objectifs pédagogiques",
        content: "- Maîtriser les notions clés du chapitre.",
      },
      theorie: {
        title: "Développement du cours",
        content: "Rédigez votre leçon ici avec $formules$ ou \\ce{H2O}.",
      },
      formule: {
        title: "Formule à retenir",
        formula: "E = m c^2",
        content: "Précisez les unités SI.",
      },
      exemple: {
        title: "Exemple résolu",
        content: "Énoncé de l'exemple.",
        solution: "Résolution étape par étape.",
      },
      schema: {
        title: "Schéma scientifique",
        content: "Observez le schéma ci-dessous.",
        diagramId:
          doc.subject === "maths"
            ? "maths_fonction"
            : doc.subject === "physique"
              ? "physique_circuit"
              : doc.subject === "chimie"
                ? "chimie_titrage"
                : "biologie_cellule",
        diagramCaption: "Figure : Illustration pédagogique.",
      },
      exercice: {
        title: "Exercice",
        points: 4,
        content: "1. Question 1.\n2. Question 2.",
        solution: "1. Réponse 1.\n2. Réponse 2.",
      },
      qcm: {
        title: "Question QCM",
        points: 2,
        content: "Formulez votre question à choix multiple ici.",
        qcmChoices: [
          { id: "A", label: "A", text: "Proposition A", isCorrect: true },
          { id: "B", label: "B", text: "Proposition B", isCorrect: false },
          { id: "C", label: "C", text: "Proposition C", isCorrect: false },
          { id: "D", label: "D", text: "Proposition D", isCorrect: false },
        ],
        solution: "Bonne réponse : **A**.",
      },
      attention: {
        title: "Consigne / Point de vigilance",
        content: "Vérifiez toujours les unités et la rédaction.",
      },
    };

    const newBlock: CourseBlock = {
      id: createId("blk"),
      type,
      title: defaults[type].title || "Bloc",
      content: defaults[type].content || "",
      formula: defaults[type].formula,
      solution: defaults[type].solution,
      points: defaults[type].points,
      diagramId: defaults[type].diagramId,
      diagramCaption: defaults[type].diagramCaption,
      qcmChoices: defaults[type].qcmChoices,
    };

    setDoc((prev) => ({ ...prev, blocks: [...prev.blocks, newBlock] }));
  };

  const handleMoveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= doc.blocks.length) return;
    const copy = [...doc.blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setDoc((prev) => ({ ...prev, blocks: copy }));
  };

  const handleSaveCourse = () => {
    const exists = savedCourses.some((c) => c.id === doc.id);
    if (
      !exists &&
      planDef.limits.maxSavedCourses !== null &&
      savedCourses.length >= planDef.limits.maxSavedCourses
    ) {
      openUpgrade(
        `Le plan Gratuit est limité à ${planDef.limits.maxSavedCourses} fiches enregistrées. Passez à Pro pour sauvegarder en illimité.`
      );
      return;
    }

    const updatedDoc: CourseDocument = {
      ...doc,
      updatedAt: new Date().toISOString(),
    };
    const nextList = exists
      ? savedCourses.map((c) => (c.id === doc.id ? updatedDoc : c))
      : [updatedDoc, ...savedCourses];

    persistCourses(nextList);
    persistUsage({ ...usage, savedCoursesCount: nextList.length });
    setDoc(updatedDoc);
    showToast("Document sauvegardé dans « Mes fiches » !");
  };

  const runSmartAiCommand = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const promptText = aiPrompt.trim() || doc.title;

    if (
      planDef.limits.maxAiGenerationsPerMonth !== null &&
      usage.aiGenerationsThisMonth >= planDef.limits.maxAiGenerationsPerMonth
    ) {
      openUpgrade(
        `Limite de ${planDef.limits.maxAiGenerationsPerMonth} générations IA/mois atteinte sur l'offre Gratuit.`
      );
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "smart_command",
          subject: doc.subject,
          level: doc.level,
          topic: doc.title,
          prompt: promptText,
          studioMode: activeMode,
          existingBlocks: doc.blocks,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur IA");

      if (data.kind === "lesson_adjusted" && data.blocks) {
        setDoc((prev) => ({ ...prev, blocks: data.blocks }));
        setAiProposals([]);
        setAiStats(null);
        showToast(data.message || "Leçon ajustée par l'IA !");
      } else if (data.kind === "proposals" && Array.isArray(data.proposals)) {
        setAiProposals(data.proposals);
        setAiStats({
          fromBank: data.fromBankCount ?? 0,
          fromAi: data.generatedByAiCount ?? 0,
        });
        showToast(
          `${data.proposals.length} propositions prêtes (${data.fromBankCount} banque, ${data.generatedByAiCount} IA)`
        );
      }

      persistUsage({
        ...usage,
        aiGenerationsThisMonth: usage.aiGenerationsThisMonth + 1,
      });
    } catch {
      showToast("Erreur lors du traitement par l'IA.");
    } finally {
      setAiLoading(false);
    }
  };

  const runQuickAiMode = async (mode: "variant_ab" | "simplify") => {
    if (mode === "variant_ab" && !planDef.limits.variantGeneratorAB) {
      openUpgrade(
        "Le générateur automatique de Sujets A / B (anti-triche) est réservé au plan Enseignant Pro."
      );
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          subject: doc.subject,
          level: doc.level,
          topic: doc.title,
          existingBlocks: doc.blocks,
        }),
      });
      const data = await res.json();
      if (data.blocks) {
        setDoc((prev) => ({
          ...prev,
          subtitle:
            mode === "variant_ab" ? `${prev.subtitle} (Sujet B)` : prev.subtitle,
          blocks: data.blocks,
        }));
        showToast(
          mode === "variant_ab" ? "Variante Sujet B créée !" : "Synthèse ajoutée !"
        );
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!previewRef.current) return;
    if (
      planDef.limits.maxPdfExportsPerMonth !== null &&
      usage.pdfExportsThisMonth >= planDef.limits.maxPdfExportsPerMonth
    ) {
      openUpgrade(
        `Limite de ${planDef.limits.maxPdfExportsPerMonth} exports PDF/mois atteinte sur Gratuit. Passez à Pro pour exporter en illimité sans filigrane.`
      );
      return;
    }

    setPdfExporting(true);
    try {
      const suffix = doc.showCorrection ? "professeur" : "eleve";
      await exportElementToPdf(
        previewRef.current,
        `${doc.countryCode}-${doc.subject}-${doc.title}-${suffix}`
      );
      persistUsage({
        ...usage,
        pdfExportsThisMonth: usage.pdfExportsThisMonth + 1,
      });
      showToast("PDF téléchargé avec succès !");
    } catch {
      showToast("Erreur lors de l'export PDF.");
    } finally {
      setPdfExporting(false);
    }
  };

  const handleDualExport = async () => {
    if (!planDef.limits.dualStudentTeacherExport) {
      openUpgrade(
        "Le double export simultané (Sujet Élève + Corrigé Professeur) est inclus dans Enseignant Pro."
      );
      return;
    }
    if (!previewRef.current) return;

    const prevShowCorrection = doc.showCorrection;
    setPdfExporting(true);
    try {
      setDoc((prev) => ({ ...prev, showCorrection: false }));
      await new Promise((r) => setTimeout(r, 180));
      if (previewRef.current) {
        await exportElementToPdf(
          previewRef.current,
          `${doc.subject}-${doc.title}-sujet-eleve`
        );
      }

      setDoc((prev) => ({ ...prev, showCorrection: true }));
      await new Promise((r) => setTimeout(r, 180));
      if (previewRef.current) {
        await exportElementToPdf(
          previewRef.current,
          `${doc.subject}-${doc.title}-corrige-prof`
        );
      }

      persistUsage({
        ...usage,
        pdfExportsThisMonth: usage.pdfExportsThisMonth + 2,
      });
      showToast("Double PDF téléchargé : Sujet Élève + Corrigé Prof !");
    } catch {
      showToast("Erreur lors du double export.");
    } finally {
      setDoc((prev) => ({ ...prev, showCorrection: prevShowCorrection }));
      setPdfExporting(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!planDef.limits.customHeaderAndLogo) {
      openUpgrade(
        "L'import du logo de votre établissement est inclus dès le plan Pro."
      );
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDoc((prev) => ({ ...prev, logoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const totalPoints = doc.blocks.reduce(
    (sum, b) =>
      sum + (b.type === "exercice" || b.type === "qcm" ? b.points ?? 0 : 0),
    0
  );

  const showStudioWorkspace =
    navSection !== "programme" &&
    !(navSection === "cours" && courseViewMode === "browse");

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex">
      {/* Sidebar SaaS Professionnelle */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-slate-950 text-slate-100 flex flex-col justify-between border-r border-slate-800 transition-transform duration-200 lg:static lg:translate-x-0 print:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 space-y-5 overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold text-base tracking-tight text-white">
                  ProfStudio
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                  Afrique & Francophonie
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOnboardingOpen(true)}
            className="w-full text-left rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/60 p-3 transition group"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <Globe2 className="h-3 w-3 text-sky-400" />
                Pays & Programme
              </span>
              <span className="text-[10px] font-semibold text-indigo-400 group-hover:underline">
                Changer
              </span>
            </div>
            <div className="flex items-center gap-2.5 mt-1.5">
              <span className="text-2xl">{country.flag}</span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {country.name}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {profile.fullName}
                </p>
              </div>
            </div>
          </button>

          <nav className="space-y-1">
            <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Ateliers Enseignant
            </p>
            {STUDIO_NAV.map((item) => {
              const active = navSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchStudio(item.id)}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  <span className={active ? "text-white" : "text-slate-400"}>
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p
                      className={`text-[10px] truncate ${
                        active ? "text-blue-100" : "text-slate-500"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setLibraryOpen((v) => !v);
              setSidebarOpen(false);
            }}
            className="w-full flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-900"
          >
            <span className="inline-flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-amber-400" />
              Mes fiches sauvegardées
            </span>
            <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-white">
              {savedCourses.length}
            </span>
          </button>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-950">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                {usage.plan === "enseignant_pro" && (
                  <Crown className="h-3.5 w-3.5 text-amber-400" />
                )}
                Plan {planDef.name}
              </span>
              <span className="text-[10px] font-semibold text-emerald-400">
                {planDef.priceMonthly === 0 ? "Gratuit" : `${planDef.priceMonthly} €/m`}
              </span>
            </div>
            <div className="text-[10px] text-slate-400 flex justify-between">
              <span>
                PDF : {usage.pdfExportsThisMonth}
                {planDef.limits.maxPdfExportsPerMonth !== null
                  ? `/${planDef.limits.maxPdfExportsPerMonth}`
                  : " (∞)"}
              </span>
              <span>
                IA : {usage.aiGenerationsThisMonth}
                {planDef.limits.maxAiGenerationsPerMonth !== null
                  ? `/${planDef.limits.maxAiGenerationsPerMonth}`
                  : " (∞)"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPricingReason(null);
                setPricingOpen(true);
              }}
              className="w-full rounded-lg bg-white/10 hover:bg-white/20 py-1.5 text-[11px] font-bold text-white transition"
            >
              Changer d&apos;offre (Gratuit / Pro / Enseignant Pro)
            </button>
          </div>
        </div>
      </aside>

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-2.5 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {STUDIO_NAV.find((n) => n.id === navSection)?.label}
                  </h1>
                  {navSection === "cours" && courseViewMode === "editor" && (
                    <button
                      type="button"
                      onClick={() => setCourseViewMode("browse")}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <ArrowLeft className="h-3 w-3" /> Classes / Leçons
                    </button>
                  )}
                  {(activeMode === "devoir" || activeMode === "qcm") &&
                    showStudioWorkspace && (
                      <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                        Barème : {totalPoints} pts
                      </span>
                    )}
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  {country.flag} {country.name} • {country.exams}
                </p>
              </div>
            </div>

            {showStudioWorkspace && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveCourse}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sauvegarder</span>
                </button>

                <button
                  type="button"
                  onClick={handleDualExport}
                  disabled={pdfExporting}
                  className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                >
                  {!planDef.limits.dualStudentTeacherExport && (
                    <Lock className="h-3 w-3" />
                  )}
                  <span>Élève + Corrigé</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  title="Imprimer en vectoriel"
                  className="hidden sm:inline-flex items-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50"
                >
                  <Printer className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={pdfExporting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  <span>{pdfExporting ? "Export..." : "Télécharger PDF"}</span>
                </button>
              </div>
            )}
          </div>

          {/* Barre des 8 matières */}
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
            {ALL_SUBJECTS.map((subj) => {
              const active = doc.subject === subj;
              const meta = SUBJECT_META[subj];
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => handleSwitchSubject(subj)}
                  style={
                    active
                      ? { backgroundColor: meta.accentColor, color: "#fff" }
                      : undefined
                  }
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? "shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {SUBJECT_ICONS[subj]}
                  <span>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Drawer Mes Fiches Sauvegardées */}
        {libraryOpen && (
          <div className="border-b border-slate-200 bg-white px-5 py-3.5 print:hidden">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Mes fiches enregistrées ({savedCourses.length}
                {planDef.limits.maxSavedCourses !== null
                  ? ` / ${planDef.limits.maxSavedCourses} max en Gratuit`
                  : " — Illimité"}
                )
              </h2>
              <button
                type="button"
                onClick={() => {
                  const blank = createStarterDocument(
                    doc.subject,
                    activeMode,
                    profile.countryCode,
                    profile.fullName,
                    profile.schoolName
                  );
                  blank.id = createId("doc");
                  setDoc(blank);
                  if (navSection === "cours") setCourseViewMode("editor");
                  setLibraryOpen(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
              >
                <FilePlus2 className="h-3.5 w-3.5" /> Nouveau document
              </button>
            </div>
            {savedCourses.length === 0 ? (
              <p className="text-xs text-slate-500">
                Aucune fiche enregistrée pour le moment. Cliquez sur « Sauvegarder ».
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {savedCourses.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDoc(c);
                        const nextNav =
                          c.docType === "td"
                            ? "exercices"
                            : c.docType === "devoir"
                              ? "devoir"
                              : c.docType === "qcm"
                                ? "qcm"
                                : "cours";
                        setNavSection(nextNav);
                        if (nextNav === "cours") setCourseViewMode("editor");
                        setLibraryOpen(false);
                      }}
                      className="font-semibold text-slate-800 hover:text-indigo-600"
                    >
                      [{SUBJECT_META[c.subject].shortLabel}] {c.title}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        persistCourses(savedCourses.filter((x) => x.id !== c.id))
                      }
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contenu selon la section */}
        {navSection === "programme" ? (
          <main className="flex-1 overflow-y-auto">
            <CurriculumView
              countryCode={profile.countryCode}
              subject={doc.subject}
              onChangeSubject={handleSwitchSubject}
              onChangeCountry={() => setOnboardingOpen(true)}
              onLaunchChapter={handleLaunchChapter}
            />
          </main>
        ) : navSection === "cours" && courseViewMode === "browse" ? (
          <main className="flex-1 overflow-y-auto">
            <CourseNavigator
              countryCode={profile.countryCode}
              subject={doc.subject}
              onSelectModel={handleSelectLessonModel}
              onSkipToBlank={(chosenClass) => {
                setDoc((prev) => ({
                  ...prev,
                  level: chosenClass,
                  className: chosenClass,
                }));
                setCourseViewMode("editor");
              }}
            />
          </main>
        ) : (
          <>
            <div className="lg:hidden flex border-b border-slate-200 bg-white print:hidden">
              <button
                type="button"
                onClick={() => setMobileView("editor")}
                className={`flex-1 py-2 text-xs font-bold ${
                  mobileView === "editor"
                    ? "border-b-2 border-indigo-600 text-indigo-600"
                    : "text-slate-500"
                }`}
              >
                Atelier & Banque
              </button>
              <button
                type="button"
                onClick={() => setMobileView("preview")}
                className={`flex-1 py-2 text-xs font-bold inline-flex items-center justify-center gap-1 ${
                  mobileView === "preview"
                    ? "border-b-2 border-indigo-600 text-indigo-600"
                    : "text-slate-500"
                }`}
              >
                <Eye className="h-3.5 w-3.5" /> Aperçu PDF A4
              </button>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
              {/* Panneau Gauche */}
              <section
                className={`lg:col-span-5 border-r border-slate-200 bg-slate-50 p-4 space-y-4 overflow-y-auto lg:max-h-[calc(100vh-105px)] print:hidden ${
                  mobileView === "preview" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-200/80 p-1">
                  <button
                    type="button"
                    onClick={() => setStudioTab("editeur")}
                    className={`rounded-lg py-1.5 px-2 text-xs font-bold transition ${
                      studioTab === "editeur"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Éditeur
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioTab("banque")}
                    className={`rounded-lg py-1.5 px-2 text-xs font-bold inline-flex items-center justify-center gap-1 transition ${
                      studioTab === "banque"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-indigo-700 hover:bg-white/60"
                    }`}
                  >
                    <Database className="h-3.5 w-3.5" />
                    Banque (4 800+)
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioTab("pdf")}
                    className={`rounded-lg py-1.5 px-2 text-xs font-bold transition ${
                      studioTab === "pdf"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    En-tête PDF
                  </button>
                </div>

                {studioTab === "banque" && (
                  <BankPanel
                    mode={activeMode}
                    subject={doc.subject}
                    onChangeSubject={handleSwitchSubject}
                    onInsertBlock={handleInsertFromBank}
                  />
                )}

                {studioTab === "editeur" && (
                  <>
                    {/* Barre de recherche / commande IA hybride (Banque + Génération) */}
                    <form
                      onSubmit={runSmartAiCommand}
                      className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-3.5 space-y-2.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                          <Sparkles className="h-4 w-4 text-indigo-600" />
                          {activeMode === "cours"
                            ? "Ajuster la leçon avec l'IA"
                            : "Barre IA : Banque + Génération"}
                        </span>
                        <span className="text-[10px] font-semibold text-indigo-700">
                          {planDef.limits.maxAiGenerationsPerMonth === null
                            ? "Illimité"
                            : `${Math.max(
                                0,
                                planDef.limits.maxAiGenerationsPerMonth -
                                  usage.aiGenerationsThisMonth
                              )} restant(s)`}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          placeholder={
                            activeMode === "cours"
                              ? "Ex : Ajoute une démonstration, un exemple d'intégration par parties..."
                              : activeMode === "qcm"
                                ? "Ex : Je veux 6 QCM sur le calcul intégral par parties"
                                : "Ex : Je veux 10 exercices sur calcul intégral par partie"
                          }
                          className="flex-1 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                        />
                        <button
                          type="submit"
                          disabled={aiLoading}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                        >
                          <Wand2 className="h-3.5 w-3.5" />
                          {aiLoading ? "..." : "Demander"}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="text-[10px] text-slate-500">
                          {activeMode === "cours"
                            ? "Décrivez ce que vous voulez modifier ou ajouter dans cette leçon."
                            : "L'IA cherche d'abord dans la banque (4 800+ exercices), et génère si absent."}
                        </p>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setStudioTab("banque")}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Ouvrir la Banque
                          </button>
                          <button
                            type="button"
                            disabled={aiLoading}
                            onClick={() => runQuickAiMode("variant_ab")}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[10px] font-bold text-indigo-800 hover:bg-indigo-50"
                          >
                            {!planDef.limits.variantGeneratorAB && (
                              <Lock className="h-2.5 w-2.5" />
                            )}
                            Sujet B
                          </button>
                        </div>
                      </div>
                    </form>

                    {/* Propositions retournées par la barre IA (Banque + IA) */}
                    {aiProposals.length > 0 && (
                      <div className="rounded-2xl border border-emerald-200 bg-white p-3.5 space-y-2.5 shadow-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold text-slate-900">
                              {aiProposals.length} propositions trouvées
                            </p>
                            {aiStats && (
                              <p className="text-[10px] text-slate-500">
                                {aiStats.fromBank} depuis la Banque •{" "}
                                {aiStats.fromAi} généré(s) par l&apos;IA
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setDoc((prev) => ({
                                ...prev,
                                blocks: [
                                  ...prev.blocks,
                                  ...aiProposals.map((p) => p.block),
                                ],
                              }));
                              setAiProposals([]);
                              showToast(
                                `${aiProposals.length} éléments ajoutés à votre document !`
                              );
                            }}
                            className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white"
                          >
                            Tout ajouter ({aiProposals.length})
                          </button>
                        </div>

                        <div className="max-h-56 overflow-y-auto divide-y divide-slate-100">
                          {aiProposals.map((prop) => (
                            <div
                              key={prop.id}
                              className="py-2 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                      prop.origin === "banque"
                                        ? "bg-blue-100 text-blue-800"
                                        : "bg-purple-100 text-purple-800"
                                    }`}
                                  >
                                    {prop.origin === "banque"
                                      ? "Banque"
                                      : "Généré IA"}
                                  </span>
                                  <p className="text-xs font-semibold text-slate-900 truncate">
                                    {prop.block.title}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  handleInsertFromBank(prop.block);
                                  setAiProposals((prev) =>
                                    prev.filter((x) => x.id !== prop.id)
                                  );
                                }}
                                className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white px-2 py-1 text-[11px] font-bold text-slate-700 transition"
                              >
                                <Plus className="h-3 w-3" /> Ajouter
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Infos générales */}
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Titre du document
                        </label>
                        <input
                          type="text"
                          value={doc.title}
                          onChange={(e) =>
                            setDoc((prev) => ({
                              ...prev,
                              title: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-bold text-slate-900"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Classe / Série ({country.name})
                          </label>
                          <select
                            value={doc.level}
                            onChange={(e) =>
                              setDoc((prev) => ({
                                ...prev,
                                level: e.target.value,
                                className: e.target.value,
                              }))
                            }
                            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800"
                          >
                            {country.levels.map((lvl) => (
                              <option key={lvl} value={lvl}>
                                {lvl}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Sous-titre
                          </label>
                          <input
                            type="text"
                            value={doc.subtitle}
                            onChange={(e) =>
                              setDoc((prev) => ({
                                ...prev,
                                subtitle: e.target.value,
                              }))
                            }
                            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={doc.showCorrection}
                            onChange={(e) =>
                              setDoc((prev) => ({
                                ...prev,
                                showCorrection: e.target.checked,
                              }))
                            }
                            className="rounded border-slate-300 text-indigo-600"
                          />
                          Afficher les corrigés (Mode Prof)
                        </label>
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={doc.studentBlankLines}
                            onChange={(e) =>
                              setDoc((prev) => ({
                                ...prev,
                                studentBlankLines: e.target.checked,
                              }))
                            }
                            className="rounded border-slate-300 text-indigo-600"
                          />
                          Lignes de réponse élève
                        </label>
                      </div>
                    </div>

                    {/* Liste des blocs */}
                    <div className="space-y-3">
                      {doc.blocks.map((block, idx) => (
                        <BlockEditor
                          key={block.id}
                          block={block}
                          index={idx}
                          total={doc.blocks.length}
                          canUseDiagrams={planDef.limits.svgDiagrams}
                          onChange={(updated) =>
                            setDoc((prev) => ({
                              ...prev,
                              blocks: prev.blocks.map((b) =>
                                b.id === updated.id ? updated : b
                              ),
                            }))
                          }
                          onMove={(dir) => handleMoveBlock(idx, dir)}
                          onDelete={() =>
                            setDoc((prev) => ({
                              ...prev,
                              blocks: prev.blocks.filter(
                                (b) => b.id !== block.id
                              ),
                            }))
                          }
                          onRequireUpgrade={openUpgrade}
                        />
                      ))}
                    </div>

                    {/* Ajouter un bloc */}
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                        + Ajouter un bloc
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ["objectif", "Objectifs"],
                            ["theorie", "Cours / Texte"],
                            ["formule", "Formule LaTeX"],
                            ["schema", "Schéma SVG"],
                            ["exercice", "Exercice"],
                            ["qcm", "Question QCM"],
                            ["attention", "Consigne"],
                          ] as [BlockType, string][]
                        ).map(([type, label]) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => handleAddBlock(type)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700"
                          >
                            {type === "schema" &&
                              !planDef.limits.svgDiagrams && (
                                <Lock className="h-3 w-3 text-slate-400" />
                              )}
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {studioTab === "pdf" && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900">
                        En-tête & Mise en page PDF
                      </h3>
                      {!planDef.limits.customHeaderAndLogo && (
                        <button
                          type="button"
                          onClick={() =>
                            openUpgrade(
                              "La personnalisation complète avec logo établissement est incluse dès l'offre Pro."
                            )
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:underline"
                        >
                          <Lock className="h-3 w-3" /> Logo (Pro)
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Établissement
                        </label>
                        <input
                          type="text"
                          value={doc.schoolName}
                          onChange={(e) =>
                            setDoc((prev) => ({
                              ...prev,
                              schoolName: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Enseignant(e)
                        </label>
                        <input
                          type="text"
                          value={doc.teacherName}
                          onChange={(e) =>
                            setDoc((prev) => ({
                              ...prev,
                              teacherName: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Classe
                        </label>
                        <input
                          type="text"
                          value={doc.className}
                          onChange={(e) =>
                            setDoc((prev) => ({
                              ...prev,
                              className: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          Durée
                        </label>
                        <input
                          type="text"
                          value={doc.duration}
                          onChange={(e) =>
                            setDoc((prev) => ({
                              ...prev,
                              duration: e.target.value,
                            }))
                          }
                          className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Logo établissement (PNG / JPG)
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-indigo-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                        Thème PDF
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            ["academique", "Académique", false],
                            ["moderne", "Moderne", true],
                            ["minimaliste", "Minimaliste", true],
                          ] as [LayoutTheme, string, boolean][]
                        ).map(([themeId, label, premium]) => {
                          const locked =
                            premium && !planDef.limits.premiumThemes;
                          const active = doc.theme === themeId;
                          return (
                            <button
                              key={themeId}
                              type="button"
                              onClick={() => {
                                if (locked) {
                                  openUpgrade(
                                    "Les thèmes PDF Moderne et Minimaliste sont inclus dans Enseignant Pro."
                                  );
                                  return;
                                }
                                setDoc((prev) => ({ ...prev, theme: themeId }));
                              }}
                              className={`rounded-lg border px-2 py-2 text-xs font-semibold flex items-center justify-center gap-1 ${
                                active
                                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                  : "border-slate-200 bg-white text-slate-700"
                              }`}
                            >
                              {locked && (
                                <Lock className="h-3 w-3 text-slate-400" />
                              )}
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Panneau Droit : Aperçu A4 Temps Réel */}
              <section
                className={`lg:col-span-7 bg-slate-200/75 overflow-y-auto lg:max-h-[calc(100vh-105px)] ${
                  mobileView === "editor" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-300/80 bg-slate-200/90 backdrop-blur-xs px-4 py-2 text-xs text-slate-600 print:hidden">
                  <span className="font-semibold">
                    Aperçu A4 ({doc.showCorrection ? "Version Professeur" : "Fiche Élève"})
                  </span>
                  <span>
                    {planDef.limits.watermarkOnPdf
                      ? "Filigrane Gratuit actif"
                      : "Export Pro sans filigrane ✓"}
                  </span>
                </div>
                <A4Preview doc={doc} plan={usage.plan} previewRef={previewRef} />
              </section>
            </div>
          </>
        )}
      </div>

      {/* Modales & Notifications */}
      <OnboardingModal
        open={onboardingOpen}
        initialProfile={profile}
        allowClose={profile.onboarded}
        onComplete={handleCompleteOnboarding}
        onClose={() => setOnboardingOpen(false)}
      />

      <PricingModal
        open={pricingOpen}
        currentPlan={usage.plan}
        reason={pricingReason}
        onSelectPlan={(plan) => {
          persistUsage({ ...usage, plan });
          showToast(`Offre « ${PLANS[plan].name} » activée !`);
        }}
        onClose={() => setPricingOpen(false)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl print:hidden">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
