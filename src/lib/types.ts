export type Subject =
  | "maths"
  | "physique"
  | "chimie"
  | "svt"
  | "anglais"
  | "histoire"
  | "francais"
  | "philosophie";

export type StudioMode = "cours" | "exercices" | "devoir" | "qcm";

export type DocType = "cours" | "td" | "devoir" | "qcm";

export type PlanId = "gratuit" | "pro" | "enseignant_pro";

export type LayoutTheme = "academique" | "moderne" | "minimaliste";

export type DifficultyLevel = "facile" | "moyen" | "difficile";

export type BlockType =
  | "objectif"
  | "theorie"
  | "formule"
  | "exemple"
  | "schema"
  | "exercice"
  | "qcm"
  | "attention";

export type DiagramId =
  | "maths_fonction"
  | "maths_triangle"
  | "physique_circuit"
  | "physique_optique"
  | "chimie_titrage"
  | "chimie_atome"
  | "biologie_cellule"
  | "biologie_adn";

export interface QcmChoice {
  id: string;
  label: string; // ex: "A", "B", "C", "D"
  text: string;
  isCorrect: boolean;
}

export interface CourseBlock {
  id: string;
  type: BlockType;
  title: string;
  content: string;
  /** Formule LaTeX dédiée (pour les blocs de type 'formule') */
  formula?: string;
  /** Corrigé / solution (pour 'exercice', 'exemple', 'qcm') */
  solution?: string;
  /** Barème en points */
  points?: number;
  /** Difficulté */
  difficulty?: DifficultyLevel;
  /** Identifiant de schéma SVG */
  diagramId?: DiagramId;
  /** Légende sous le schéma */
  diagramCaption?: string;
  /** Choix QCM (pour les blocs de type 'qcm') */
  qcmChoices?: QcmChoice[];
}

export interface CourseDocument {
  id: string;
  title: string;
  subtitle: string;
  subject: Subject;
  docType: DocType;
  countryCode: string;
  level: string;
  duration: string;
  schoolName: string;
  teacherName: string;
  className: string;
  date: string;
  logoDataUrl?: string;
  theme: LayoutTheme;
  showCorrection: boolean;
  studentBlankLines: boolean;
  blocks: CourseBlock[];
  updatedAt: string;
}

export interface TeacherProfile {
  fullName: string;
  email: string;
  countryCode: string;
  primarySubject: Subject;
  schoolName: string;
  defaultLevel: string;
  onboarded: boolean;
}

export interface UsageState {
  plan: PlanId;
  pdfExportsThisMonth: number;
  aiGenerationsThisMonth: number;
  savedCoursesCount: number;
}

export interface BankItem {
  id: string;
  mode: StudioMode;
  subject: Subject;
  level: string;
  chapter: string;
  difficulty: DifficultyLevel;
  title: string;
  points: number;
  preview: string;
  block: CourseBlock;
  regions: ("afrique" | "europe" | "amerique" | "tous")[];
}
