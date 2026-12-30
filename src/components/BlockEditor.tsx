"use client";

import React, { useRef } from "react";
import { ArrowDown, ArrowUp, CheckCircle2, Lock, Trash2 } from "lucide-react";
import { DIAGRAM_OPTIONS } from "./ScientificDiagram";
import { BlockType, CourseBlock, DiagramId } from "@/lib/types";

const BLOCK_TYPE_LABELS: Record<BlockType, string> = {
  objectif: "Objectifs",
  theorie: "Cours / Théorie",
  formule: "Formule clé",
  exemple: "Exemple résolu",
  schema: "Schéma SVG",
  exercice: "Exercice",
  qcm: "Question QCM",
  attention: "Consigne / Vigilance",
};

const QUICK_SNIPPETS: { label: string; snippet: string }[] = [
  { label: "Fraction", snippet: "$\\frac{a}{b}$" },
  { label: "Racine", snippet: "$\\sqrt{x}$" },
  { label: "Vecteur", snippet: "$\\vec{u}$" },
  { label: "Intégrale", snippet: "$\\int_{a}^{b} f(x)\\,dx$" },
  { label: "Réaction chim.", snippet: "$\\ce{A + B -> C}$" },
  { label: "Équilibre", snippet: "$\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$" },
];

export function BlockEditor({
  block,
  index,
  total,
  canUseDiagrams,
  onChange,
  onMove,
  onDelete,
  onRequireUpgrade,
}: {
  block: CourseBlock;
  index: number;
  total: number;
  canUseDiagrams: boolean;
  onChange: (updated: CourseBlock) => void;
  onMove: (direction: -1 | 1) => void;
  onDelete: () => void;
  onRequireUpgrade: (reason: string) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChange({ ...block, content: `${block.content} ${snippet}`.trim() });
      return;
    }
    const start = el.selectionStart ?? block.content.length;
    const end = el.selectionEnd ?? block.content.length;
    const next =
      block.content.slice(0, start) + snippet + block.content.slice(end);
    onChange({ ...block, content: next });
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
          {BLOCK_TYPE_LABELS[block.type]}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMove(-1)}
            title="Monter"
            className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
            title="Descendre"
            className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            title="Supprimer ce bloc"
            className="rounded p-1 text-rose-500 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={block.title}
          onChange={(e) => onChange({ ...block, title: e.target.value })}
          placeholder="Titre du bloc"
          className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
        />
        {(block.type === "exercice" || block.type === "qcm") && (
          <div className="flex items-center gap-1">
            <input
              type="number"
              min={0}
              max={20}
              value={block.points ?? 2}
              onChange={(e) =>
                onChange({ ...block, points: Number(e.target.value) || 0 })
              }
              title="Barème en points"
              className="w-14 rounded-lg border border-slate-200 px-2 py-1.5 text-sm text-center font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
            <span className="text-[11px] font-semibold text-slate-500">pts</span>
          </div>
        )}
      </div>

      {block.type === "formule" && (
        <div>
          <label className="block text-[11px] font-medium text-slate-500 mb-1">
            Formule LaTeX principale (sans les $)
          </label>
          <input
            type="text"
            value={block.formula ?? ""}
            onChange={(e) => onChange({ ...block, formula: e.target.value })}
            placeholder="Ex: E = m c^2 ou \ce{2H2 + O2 -> 2H2O}"
            className="w-full rounded-lg border border-blue-200 bg-blue-50/40 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      )}

      {block.type === "schema" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-slate-500">
              Schéma scientifique SVG
            </label>
            {!canUseDiagrams && (
              <button
                type="button"
                onClick={() =>
                  onRequireUpgrade(
                    "La bibliothèque complète de schémas SVG est incluse dès l'offre Pro."
                  )
                }
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
              >
                <Lock className="h-3 w-3" /> Changer (Pro)
              </button>
            )}
          </div>
          <select
            disabled={!canUseDiagrams}
            value={block.diagramId ?? "maths_fonction"}
            onChange={(e) =>
              onChange({ ...block, diagramId: e.target.value as DiagramId })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 disabled:bg-slate-50 disabled:text-slate-400"
          >
            {DIAGRAM_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={block.diagramCaption ?? ""}
            onChange={(e) =>
              onChange({ ...block, diagramCaption: e.target.value })
            }
            placeholder="Légende sous la figure..."
            className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700"
          />
        </div>
      )}

      <div>
        <div className="flex flex-wrap gap-1 mb-1.5">
          {QUICK_SNIPPETS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => insertSnippet(item.snippet)}
              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700"
            >
              + {item.label}
            </button>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          rows={3}
          value={block.content}
          onChange={(e) => onChange({ ...block, content: e.target.value })}
          placeholder="Énoncé ou texte du cours ($formule$ ou \ce{H2O})..."
          className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-xs leading-relaxed text-slate-800 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Choix QCM A/B/C/D */}
      {block.type === "qcm" && block.qcmChoices && (
        <div className="space-y-1.5 rounded-lg border border-purple-200 bg-purple-50/40 p-2.5">
          <p className="text-[11px] font-bold text-purple-900">
            Propositions QCM (cliquez sur la coche pour définir la bonne réponse)
          </p>
          {block.qcmChoices.map((choice, cIdx) => (
            <div key={choice.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...block,
                    qcmChoices: block.qcmChoices?.map((c, idx2) => ({
                      ...c,
                      isCorrect: idx2 === cIdx,
                    })),
                  })
                }
                title="Marquer comme bonne réponse"
                className={`shrink-0 rounded-md p-1 transition ${
                  choice.isCorrect
                    ? "bg-emerald-600 text-white"
                    : "bg-white border border-slate-200 text-slate-400 hover:text-emerald-600"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </button>
              <span className="text-xs font-bold text-slate-600 w-4">
                {choice.label}.
              </span>
              <input
                type="text"
                value={choice.text}
                onChange={(e) =>
                  onChange({
                    ...block,
                    qcmChoices: block.qcmChoices?.map((c, idx2) =>
                      idx2 === cIdx ? { ...c, text: e.target.value } : c
                    ),
                  })
                }
                className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800"
              />
            </div>
          ))}
        </div>
      )}

      {(block.type === "exercice" ||
        block.type === "exemple" ||
        block.type === "qcm") && (
        <div>
          <label className="block text-[11px] font-medium text-emerald-700 mb-1">
            Corrigé détaillé (visible uniquement en mode Professeur)
          </label>
          <textarea
            rows={2}
            value={block.solution ?? ""}
            onChange={(e) => onChange({ ...block, solution: e.target.value })}
            placeholder="Explication / barème de correction..."
            className="w-full rounded-lg border border-emerald-200 bg-emerald-50/30 px-2.5 py-1.5 text-xs leading-relaxed text-slate-800 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      )}
    </div>
  );
}
