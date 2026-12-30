"use client";

import React from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  ListChecks,
} from "lucide-react";
import {
  CurriculumChapter,
  getCountryByCode,
  getCurriculumForCountry,
} from "@/lib/countries";
import { ALL_SUBJECTS, SUBJECT_META } from "@/lib/plans";
import { StudioMode, Subject } from "@/lib/types";

export function CurriculumView({
  countryCode,
  subject,
  onChangeSubject,
  onChangeCountry,
  onLaunchChapter,
}: {
  countryCode: string;
  subject: Subject;
  onChangeSubject: (s: Subject) => void;
  onChangeCountry: () => void;
  onLaunchChapter: (chapter: CurriculumChapter, mode: StudioMode) => void;
}) {
  const country = getCountryByCode(countryCode);
  const chapters = getCurriculumForCountry(countryCode, subject);
  const subjectMeta = SUBJECT_META[subject];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Bannière Programme officiel du pays */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">{country.flag}</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Programme officiel • {country.name}
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold">
                {subjectMeta.label} — {country.defaultLevel}
              </h1>
            </div>
          </div>
          <p className="text-xs text-slate-300">
            {country.ministry} • Examens :{" "}
            <strong className="text-emerald-300">{country.exams}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={onChangeCountry}
          className="shrink-0 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition"
        >
          Changer de pays / profil
        </button>
      </div>

      {/* Onglets de matières */}
      <div className="flex flex-wrap gap-2">
        {ALL_SUBJECTS.map((subj) => {
          const meta = SUBJECT_META[subj];
          const active = subj === subject;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => onChangeSubject(subj)}
              style={
                active
                  ? { backgroundColor: meta.accentColor, color: "#fff" }
                  : undefined
              }
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? "shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* Liste des chapitres officiels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chapters.map((ch, idx) => (
          <div
            key={ch.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: subjectMeta.softBg,
                    color: subjectMeta.badgeText,
                  }}
                >
                  Chapitre {idx + 1}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {ch.hours}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {ch.title}
              </h3>

              <ul className="mt-3 space-y-1.5">
                {ch.competencies.map((comp) => (
                  <li
                    key={comp}
                    className="flex items-start gap-2 text-xs text-slate-600"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {ch.keyNotions.map((notion) => (
                  <span
                    key={notion}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                  >
                    {notion}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() => onLaunchChapter(ch, "cours")}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white px-2 py-1.5 text-[11px] font-bold transition"
              >
                <BookOpen className="h-3 w-3" /> Cours
              </button>
              <button
                type="button"
                onClick={() => onLaunchChapter(ch, "exercices")}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white px-2 py-1.5 text-[11px] font-bold transition"
              >
                <FileSpreadsheet className="h-3 w-3" /> Exercices
              </button>
              <button
                type="button"
                onClick={() => onLaunchChapter(ch, "devoir")}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white px-2 py-1.5 text-[11px] font-bold transition"
              >
                <ClipboardCheck className="h-3 w-3" /> Devoir
              </button>
              <button
                type="button"
                onClick={() => onLaunchChapter(ch, "qcm")}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white px-2 py-1.5 text-[11px] font-bold transition"
              >
                <ListChecks className="h-3 w-3" /> QCM
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
