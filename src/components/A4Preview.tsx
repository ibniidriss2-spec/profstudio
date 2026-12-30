"use client";

import React from "react";
import { getCountryByCode } from "@/lib/countries";
import { SUBJECT_META } from "@/lib/plans";
import { CourseBlock, CourseDocument, PlanId } from "@/lib/types";
import { FormulaDisplay, MathText } from "./MathText";
import { ScientificDiagram } from "./ScientificDiagram";

const DOC_TYPE_LABELS: Record<CourseDocument["docType"], string> = {
  cours: "FICHE DE COURS",
  td: "SÉRIE D'EXERCICES (TD)",
  devoir: "DEVOIR SURVEILLÉ",
  qcm: "ÉVALUATION QCM",
};

const BLOCK_BADGE: Record<
  CourseBlock["type"],
  { label: string; border: string; bg: string; titleColor: string }
> = {
  objectif: {
    label: "Objectifs",
    border: "#0284c7",
    bg: "#f0f9ff",
    titleColor: "#0369a1",
  },
  theorie: {
    label: "Cours",
    border: "#334155",
    bg: "#ffffff",
    titleColor: "#0f172a",
  },
  formule: {
    label: "Formule à retenir",
    border: "#2563eb",
    bg: "#eff6ff",
    titleColor: "#1d4ed8",
  },
  exemple: {
    label: "Exemple résolu",
    border: "#0d9488",
    bg: "#f0fdfa",
    titleColor: "#0f766e",
  },
  schema: {
    label: "Schéma scientifique",
    border: "#7c3aed",
    bg: "#faf5ff",
    titleColor: "#6d28d9",
  },
  exercice: {
    label: "Exercice",
    border: "#d97706",
    bg: "#fffbeb",
    titleColor: "#b45309",
  },
  qcm: {
    label: "Question QCM",
    border: "#7c3aed",
    bg: "#faf5ff",
    titleColor: "#6d28d9",
  },
  attention: {
    label: "Consigne / Vigilance",
    border: "#dc2626",
    bg: "#fef2f2",
    titleColor: "#b91c1c",
  },
};

export function A4Preview({
  doc,
  plan,
  previewRef,
}: {
  doc: CourseDocument;
  plan: PlanId;
  previewRef: React.RefObject<HTMLDivElement | null>;
}) {
  const subject = SUBJECT_META[doc.subject];
  const country = getCountryByCode(doc.countryCode);
  const showWatermark = plan === "gratuit";
  const isModern = doc.theme === "moderne";
  const isMinimal = doc.theme === "minimaliste";

  const totalPoints = doc.blocks.reduce(
    (sum, b) => sum + (b.type === "exercice" || b.type === "qcm" ? b.points ?? 0 : 0),
    0
  );

  return (
    <div className="flex justify-center py-5 px-2 sm:px-6 overflow-x-auto">
      <div
        ref={previewRef}
        id="a4-sheet-export"
        style={{
          width: "210mm",
          minHeight: "297mm",
          backgroundColor: "#ffffff",
          color: "#0f172a",
        }}
        className="relative shadow-xl border border-slate-200 px-[16mm] py-[14mm] flex flex-col justify-between print:shadow-none print:border-none"
      >
        {showWatermark && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.055]"
          >
            <div className="-rotate-30 text-center">
              <p className="text-5xl font-extrabold tracking-widest text-slate-900 uppercase">
                ProfStudio Gratuit
              </p>
              <p className="text-lg font-medium text-slate-700 mt-1">
                Passez à Pro pour exporter sans filigrane
              </p>
            </div>
          </div>
        )}

        <div className="relative z-10">
          {/* En-tête document */}
          <header
            className={`pb-4 mb-5 ${
              isMinimal
                ? "border-b border-slate-300"
                : isModern
                  ? "rounded-xl p-5 text-white"
                  : "border-b-2 pb-4"
            }`}
            style={
              isModern
                ? {
                    background: `linear-gradient(135deg, ${subject.accentColor}, #0f172a)`,
                  }
                : !isMinimal
                  ? { borderColor: subject.accentColor }
                  : undefined
            }
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {doc.logoDataUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={doc.logoDataUrl}
                    alt="Logo établissement"
                    className="h-12 w-12 object-contain rounded bg-white p-1 border border-slate-200"
                  />
                )}
                <div>
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider ${
                      isModern ? "text-white/85" : "text-slate-500"
                    }`}
                  >
                    {country.flag} {country.name} •{" "}
                    {doc.schoolName || "Établissement scolaire"}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span
                      className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                      style={
                        isModern
                          ? {
                              backgroundColor: "rgba(255,255,255,0.2)",
                              color: "#ffffff",
                            }
                          : {
                              backgroundColor: subject.softBg,
                              color: subject.badgeText,
                              border: `1px solid ${subject.borderColor}`,
                            }
                      }
                    >
                      {subject.label}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        isModern ? "text-white/90" : "text-slate-600"
                      }`}
                    >
                      {DOC_TYPE_LABELS[doc.docType]}
                    </span>
                    {(doc.docType === "devoir" || doc.docType === "qcm") &&
                      totalPoints > 0 && (
                        <span
                          className={`text-[10px] font-bold rounded px-2 py-0.5 ${
                            isModern
                              ? "bg-white/20 text-white"
                              : "bg-slate-900 text-white"
                          }`}
                        >
                          Total : {totalPoints} pts
                        </span>
                      )}
                  </div>
                </div>
              </div>

              <div
                className={`text-right text-[11px] leading-snug ${
                  isModern ? "text-white/85" : "text-slate-500"
                }`}
              >
                <p className="font-semibold">
                  {doc.teacherName || "Enseignant(e)"}
                </p>
                <p>Classe : {doc.className || doc.level}</p>
                <p>
                  Durée : {doc.duration} • {doc.date}
                </p>
              </div>
            </div>

            <div className="mt-3.5">
              <h1
                className={`text-2xl font-bold tracking-tight ${
                  isModern ? "text-white" : "text-slate-900"
                }`}
              >
                {doc.title || "Titre du document"}
              </h1>
              {doc.subtitle && (
                <p
                  className={`text-sm mt-1 ${
                    isModern ? "text-white/85" : "text-slate-600"
                  }`}
                >
                  {doc.subtitle}
                </p>
              )}
            </div>

            {(doc.docType === "devoir" || doc.docType === "qcm") && (
              <div
                className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs ${
                  isModern
                    ? "border-white/25 text-white/90"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                <span>Nom & Prénom : ____________________________________</span>
                <span>
                  Note : _____ / {totalPoints > 0 ? totalPoints : 20}
                </span>
              </div>
            )}
          </header>

          {/* Blocs */}
          <main className="space-y-4">
            {doc.blocks.map((block, index) => {
              const style = BLOCK_BADGE[block.type];

              if (block.type === "theorie") {
                return (
                  <section key={block.id} className="pt-1">
                    <h2
                      className="text-base font-bold mb-1.5"
                      style={{ color: subject.accentColor }}
                    >
                      {block.title}
                    </h2>
                    <MathText text={block.content} />
                  </section>
                );
              }

              if (block.type === "formule") {
                return (
                  <section
                    key={block.id}
                    className="rounded-lg border-l-4 px-4 py-3"
                    style={{
                      borderColor: subject.accentColor,
                      backgroundColor: isMinimal ? "#f8fafc" : subject.softBg,
                    }}
                  >
                    <p
                      className="text-xs font-bold uppercase tracking-wider mb-1"
                      style={{ color: subject.badgeText }}
                    >
                      {block.title}
                    </p>
                    {block.formula && <FormulaDisplay formula={block.formula} />}
                    {block.content && (
                      <MathText text={block.content} className="mt-1" />
                    )}
                  </section>
                );
              }

              if (block.type === "schema") {
                return (
                  <section
                    key={block.id}
                    className="rounded-lg border border-slate-200 bg-white p-3.5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      {block.title}
                    </p>
                    {block.content && (
                      <MathText text={block.content} className="mb-2" />
                    )}
                    {block.diagramId && (
                      <div className="py-2 flex justify-center">
                        <ScientificDiagram diagramId={block.diagramId} />
                      </div>
                    )}
                    {block.diagramCaption && (
                      <p className="text-[11px] text-center italic text-slate-500 mt-1">
                        {block.diagramCaption}
                      </p>
                    )}
                  </section>
                );
              }

              return (
                <section
                  key={block.id}
                  className="rounded-lg border border-slate-200/80 border-l-4 px-4 py-3"
                  style={{
                    borderLeftColor: style.border,
                    backgroundColor: isMinimal ? "#ffffff" : style.bg,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3
                      className="text-sm font-bold"
                      style={{ color: style.titleColor }}
                    >
                      {block.title || `${style.label} ${index + 1}`}
                    </h3>
                    {typeof block.points === "number" && block.points > 0 && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                        {block.points} pt{block.points > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>

                  <MathText text={block.content} />

                  {/* Propositions QCM */}
                  {block.type === "qcm" && block.qcmChoices && (
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {block.qcmChoices.map((c) => {
                        const highlightCorrect =
                          doc.showCorrection && c.isCorrect;
                        return (
                          <div
                            key={c.id}
                            className={`flex items-start gap-2 rounded-md border px-2.5 py-1.5 text-xs ${
                              highlightCorrect
                                ? "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold"
                                : "border-slate-200 bg-white text-slate-800"
                            }`}
                          >
                            <span className="font-bold shrink-0 mt-0.5">
                              {highlightCorrect ? "☑" : "☐"} {c.label}.
                            </span>
                            <MathText text={c.text} className="text-xs" />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {block.type === "exercice" &&
                    doc.studentBlankLines &&
                    !doc.showCorrection && (
                      <div className="mt-3 space-y-4 pt-1">
                        <div className="border-b border-dotted border-slate-400 h-4" />
                        <div className="border-b border-dotted border-slate-400 h-4" />
                        <div className="border-b border-dotted border-slate-400 h-4" />
                      </div>
                    )}

                  {block.solution && doc.showCorrection && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-200/80">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                        Corrigé / Éléments de réponse
                      </p>
                      <MathText
                        text={block.solution}
                        className="text-slate-700"
                      />
                    </div>
                  )}
                </section>
              );
            })}
          </main>
        </div>

        {/* Pied de page A4 */}
        <footer className="relative z-10 mt-8 pt-3 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
          <span>
            {country.name} • {subject.label} ({doc.level})
          </span>
          <span>
            {doc.showCorrection ? "Version Professeur (Corrigé)" : "Fiche Élève"}
          </span>
          <span>
            {showWatermark
              ? "Créé avec ProfStudio (Gratuit)"
              : "ProfStudio • Édition Enseignant"}
          </span>
        </footer>
      </div>
    </div>
  );
}
