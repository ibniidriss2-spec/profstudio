"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Plus,
  Search,
} from "lucide-react";
import { queryBank, TOTAL_BANK_ITEMS_COUNT } from "@/lib/bankEngine";
import { ALL_SUBJECTS, SUBJECT_META } from "@/lib/plans";
import {
  BankItem,
  CourseBlock,
  DifficultyLevel,
  StudioMode,
  Subject,
} from "@/lib/types";

const MODE_LABELS: Record<StudioMode, string> = {
  cours: "Notions & Formules de Cours",
  exercices: "Banque d'Exercices (TD)",
  devoir: "Banque de Sujets de Devoir",
  qcm: "Banque de Questions QCM",
};

const DIFF_STYLE: Record<DifficultyLevel, { label: string; cls: string }> = {
  facile: {
    label: "Facile",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  moyen: {
    label: "Moyen",
    cls: "bg-amber-50 text-amber-700 border-amber-200",
  },
  difficile: {
    label: "Type Examen",
    cls: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

function createInsertId(): string {
  return `ins-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function BankPanel({
  mode,
  subject,
  onChangeSubject,
  onInsertBlock,
}: {
  mode: StudioMode;
  subject: Subject;
  onChangeSubject: (s: Subject) => void;
  onInsertBlock: (block: CourseBlock) => void;
}) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "toutes">(
    "toutes"
  );
  const [page, setPage] = useState(1);

  const result = useMemo(
    () =>
      queryBank({
        mode,
        subject,
        difficulty,
        search,
        page,
        pageSize: 6,
      }),
    [mode, subject, difficulty, search, page]
  );

  const handleInsert = (item: BankItem) => {
    const cloned: CourseBlock = {
      ...JSON.parse(JSON.stringify(item.block)),
      id: createInsertId(),
    };
    onInsertBlock(cloned);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden flex flex-col">
      {/* En-tête Banque */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-slate-900 to-indigo-950 px-4 py-3 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-sky-400" />
            <h3 className="text-xs font-bold tracking-wide uppercase">
              {MODE_LABELS[mode]}
            </h3>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-200">
            {TOTAL_BANK_ITEMS_COUNT.toLocaleString("fr-FR")}+ ressources
          </span>
        </div>
        <p className="text-[11px] text-slate-300 mt-1">
          {result.totalForSubjectMode} éléments indexés en{" "}
          <strong className="text-white">{SUBJECT_META[subject].label}</strong>{" "}
          pour cet atelier • Cliquez pour insérer.
        </p>
      </div>

      {/* Filtres */}
      <div className="p-3 border-b border-slate-200 bg-slate-50/80 space-y-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher un chapitre, théorème, notion..."
            className="w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <select
            value={subject}
            onChange={(e) => {
              onChangeSubject(e.target.value as Subject);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
          >
            {ALL_SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {SUBJECT_META[s].label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1">
            {(["toutes", "facile", "moyen", "difficile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDifficulty(d);
                  setPage(1);
                }}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold transition ${
                  difficulty === d
                    ? "bg-indigo-600 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {d === "toutes"
                  ? "Tous"
                  : d === "difficile"
                    ? "Examen"
                    : d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Liste paginée */}
      <div className="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
        {result.items.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            Aucun résultat pour « {search} ». Essayez un autre mot-clé.
          </div>
        ) : (
          result.items.map((item) => {
            const diff = DIFF_STYLE[item.difficulty];
            return (
              <div
                key={item.id}
                className="p-3 hover:bg-slate-50/90 transition flex items-start justify-between gap-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`inline-block rounded border px-1.5 py-0.2 text-[10px] font-semibold ${diff.cls}`}
                    >
                      {diff.label}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 truncate">
                      {item.level} • {item.chapter}
                    </span>
                    {item.points > 0 && (
                      <span className="text-[10px] font-bold text-indigo-700">
                        {item.points} pts
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                    {item.preview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleInsert(item)}
                  className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1.5 text-[11px] font-bold text-indigo-700 hover:bg-indigo-600 hover:text-white transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Ajouter
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      <div className="border-t border-slate-200 bg-slate-50 px-3 py-2 flex items-center justify-between text-[11px] text-slate-600">
        <span>
          {result.totalMatching} résultat(s) • Page {page}/{result.totalPages}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded border border-slate-200 bg-white p-1 disabled:opacity-40 hover:bg-slate-100"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={page >= result.totalPages}
            onClick={() => setPage((p) => Math.min(result.totalPages, p + 1))}
            className="rounded border border-slate-200 bg-white p-1 disabled:opacity-40 hover:bg-slate-100"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
