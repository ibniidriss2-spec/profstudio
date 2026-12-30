"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
} from "lucide-react";
import { getCountryByCode } from "@/lib/countries";
import {
  getLessonModels,
  getStructuredChapters,
  LessonInfo,
  LessonModelTemplate,
  StructuredChapter,
} from "@/lib/courseHierarchy";
import { SUBJECT_META } from "@/lib/plans";
import { Subject } from "@/lib/types";

export function CourseNavigator({
  countryCode,
  subject,
  onSelectModel,
  onSkipToBlank,
}: {
  countryCode: string;
  subject: Subject;
  onSelectModel: (
    className: string,
    chapter: StructuredChapter,
    lesson: LessonInfo,
    model: LessonModelTemplate
  ) => void;
  onSkipToBlank: (className: string) => void;
}) {
  const country = getCountryByCode(countryCode);
  const subjectMeta = SUBJECT_META[subject];

  const [step, setStep] = useState<"classes" | "chapters" | "lessons" | "models">(
    "classes"
  );
  const [selectedClass, setSelectedClass] = useState<string>(
    country.defaultLevel
  );
  const [selectedChapter, setSelectedChapter] =
    useState<StructuredChapter | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<LessonInfo | null>(null);
  const [modelSearch, setModelSearch] = useState("");
  const [modelPage, setModelPage] = useState(1);

  const chapters = useMemo(
    () => getStructuredChapters(subject, selectedClass),
    [subject, selectedClass]
  );

  const modelsData = useMemo(() => {
    if (!selectedLesson) return null;
    return getLessonModels({
      subject,
      className: selectedClass,
      lesson: selectedLesson,
      page: modelPage,
      pageSize: 6,
      search: modelSearch,
    });
  }, [subject, selectedClass, selectedLesson, modelPage, modelSearch]);

  return (
    <div className="p-5 sm:p-8 max-w-6xl mx-auto space-y-6">
      {/* Fil d'Ariane propre (sans encombrement) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 px-4 py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-bold text-slate-800 mr-1">
            {country.flag} {country.name} • {subjectMeta.shortLabel}
          </span>
          <span className="text-slate-300">/</span>
          <button
            type="button"
            onClick={() => setStep("classes")}
            className={`rounded-md px-2 py-1 font-semibold transition ${
              step === "classes"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            1. Classes
          </button>

          {step !== "classes" && (
            <>
              <span className="text-slate-300">/</span>
              <button
                type="button"
                onClick={() => setStep("chapters")}
                className={`rounded-md px-2 py-1 font-semibold transition ${
                  step === "chapters"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                2. {selectedClass}
              </button>
            </>
          )}

          {(step === "lessons" || step === "models") && selectedChapter && (
            <>
              <span className="text-slate-300">/</span>
              <button
                type="button"
                onClick={() => setStep("lessons")}
                className={`rounded-md px-2 py-1 font-semibold transition max-w-[200px] truncate ${
                  step === "lessons"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                3. Ch.{selectedChapter.number} : {selectedChapter.title}
              </button>
            </>
          )}

          {step === "models" && selectedLesson && (
            <>
              <span className="text-slate-300">/</span>
              <span className="rounded-md bg-indigo-600 px-2 py-1 font-semibold text-white max-w-[220px] truncate">
                4. Leçon {selectedLesson.number} (100 modèles)
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSkipToBlank(selectedClass)}
          className="text-xs font-bold text-indigo-600 hover:underline"
        >
          Ouvrir directement l&apos;éditeur →
        </button>
      </div>

      {/* ÉTAPE 1 : Choix de la classe / série */}
      {step === "classes" && (
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Choisissez votre classe ({country.name})
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Sélectionnez la classe et la série (ex. Terminale C, Terminale D, Terminale E…) pour afficher les chapitres adaptés.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {country.levels.map((lvl) => {
              const isTerminale = lvl.toLowerCase().includes("terminale");
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setSelectedClass(lvl);
                    setSelectedChapter(null);
                    setSelectedLesson(null);
                    setStep("chapters");
                  }}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs hover:border-indigo-500 hover:shadow-md transition flex flex-col justify-between min-h-[104px]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center justify-center rounded-lg p-2 ${
                        isTerminale
                          ? "bg-indigo-50 text-indigo-600"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                      {lvl}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {subjectMeta.shortLabel} • Programme officiel
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ÉTAPE 2 : Liste des chapitres */}
      {step === "chapters" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Chapitres — {subjectMeta.label} ({selectedClass})
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">
                Cliquez sur un chapitre pour afficher ses leçons numérotées (Leçon 1, Leçon 2…).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep("classes")}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Classes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSelectedChapter(ch);
                  setSelectedLesson(null);
                  setStep("lessons");
                }}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs hover:border-indigo-500 hover:shadow-md transition flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold mb-2"
                      style={{
                        backgroundColor: subjectMeta.softBg,
                        color: subjectMeta.badgeText,
                      }}
                    >
                      Chapitre {ch.number}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{ch.seriesNote}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-indigo-600 shrink-0 mt-1" />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <Layers className="h-3.5 w-3.5 text-indigo-600" />
                    {ch.lessons.length} leçons disponibles
                  </span>
                  <span className="font-semibold text-indigo-600">
                    {ch.lessons.length * 100} modèles →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ÉTAPE 3 : Liste des leçons du chapitre */}
      {step === "lessons" && selectedChapter && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {selectedClass} • Chapitre {selectedChapter.number}
              </p>
              <h2 className="text-xl font-extrabold text-slate-900">
                {selectedChapter.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setStep("chapters")}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Chapitres
            </button>
          </div>

          <div className="space-y-2.5">
            {selectedChapter.lessons.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setSelectedLesson(lesson);
                  setModelSearch("");
                  setModelPage(1);
                  setStep("models");
                }}
                className="w-full group rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-xs hover:border-indigo-500 hover:shadow-md transition flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-extrabold text-sm text-indigo-700">
                    L{lesson.number}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-700">
                      Leçon {lesson.number} : {lesson.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                      {lesson.summary}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                    <BookOpen className="h-3.5 w-3.5" />
                    {lesson.modelCount} modèles
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ÉTAPE 4 : 100 Modèles pour la leçon choisie */}
      {step === "models" && selectedChapter && selectedLesson && modelsData && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                {selectedClass} • Chapitre {selectedChapter.number} • Leçon{" "}
                {selectedLesson.number}
              </p>
              <h2 className="text-xl font-extrabold text-slate-900">
                {selectedLesson.title} — {modelsData.totalModels} modèles disponibles
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setStep("lessons")}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Leçons
            </button>
          </div>

          {/* Barre de recherche dans les 100 modèles */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={modelSearch}
                onChange={(e) => {
                  setModelSearch(e.target.value);
                  setModelPage(1);
                }}
                placeholder="Filtrer parmi les 100 modèles (ex: APC, Démonstrations, Bac, Activité...)"
                className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Grille paginée de modèles (6 par page = zéro encombrement) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modelsData.models.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-indigo-400 hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                      <FileText className="h-3 w-3" /> Modèle #{mod.index}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {mod.blocks.length} blocs
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {mod.approach}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                    {mod.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectModel(
                      selectedClass,
                      selectedChapter,
                      selectedLesson,
                      mod
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white py-2 px-3 text-xs font-bold transition"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Ouvrir & Ajuster cette leçon
                </button>
              </div>
            ))}
          </div>

          {/* Pagination propre */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
            <span>
              Page <strong>{modelPage}</strong> / {modelsData.totalPages} ({modelsData.totalModels} modèles)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={modelPage <= 1}
                onClick={() => setModelPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Précédent
              </button>
              <button
                type="button"
                disabled={modelPage >= modelsData.totalPages}
                onClick={() =>
                  setModelPage((p) => Math.min(modelsData.totalPages, p + 1))
                }
                className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1"
              >
                Suivant <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
