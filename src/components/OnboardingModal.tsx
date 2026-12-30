"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Globe2, GraduationCap, Sparkles } from "lucide-react";
import { COUNTRIES, getCountryByCode } from "@/lib/countries";
import { ALL_SUBJECTS, SUBJECT_META } from "@/lib/plans";
import { Subject, TeacherProfile } from "@/lib/types";

export function OnboardingModal({
  open,
  initialProfile,
  allowClose,
  onComplete,
  onClose,
}: {
  open: boolean;
  initialProfile: TeacherProfile;
  allowClose: boolean;
  onComplete: (profile: TeacherProfile) => void;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState(
    initialProfile.fullName || "Prof. Nadia Diallo"
  );
  const [email, setEmail] = useState(
    initialProfile.email || "enseignant@etablissement.edu"
  );
  const [schoolName, setSchoolName] = useState(
    initialProfile.schoolName || "Lycée d'Excellence"
  );
  const [countryCode, setCountryCode] = useState(
    initialProfile.countryCode || "SN"
  );
  const [primarySubject, setPrimarySubject] = useState<Subject>(
    initialProfile.primarySubject || "maths"
  );

  if (!open) return null;

  const selectedCountry = getCountryByCode(countryCode);
  const regions = [
    "Afrique de l'Ouest",
    "Afrique Centrale",
    "Maghreb & Océan Indien",
    "Europe & Amérique",
  ] as const;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      fullName: fullName.trim() || "Enseignant(e)",
      email: email.trim(),
      schoolName: schoolName.trim() || "Établissement scolaire",
      countryCode,
      primarySubject,
      defaultLevel: selectedCountry.defaultLevel,
      onboarded: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Colonne gauche branding */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-blue-200 mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                Espace Enseignant Francophone
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight leading-snug">
                Préparez vos cours, exercices, devoirs et QCM en quelques minutes.
              </h2>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Sélectionnez votre pays d&apos;enseignement et votre discipline :
                ProfStudio charge automatiquement le{" "}
                <strong className="text-white">programme officiel</strong> et les
                ressources adaptées.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-200">
                <Globe2 className="h-4 w-4" />
                Programme détecté
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{selectedCountry.flag}</span>
                <div>
                  <p className="font-bold text-sm text-white">
                    {selectedCountry.name}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {selectedCountry.ministry}
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-emerald-300 font-medium pt-1">
                Examens : {selectedCountry.exams}
              </p>
            </div>
          </div>

          {/* Colonne droite formulaire */}
          <div className="lg:col-span-7 p-6 sm:p-7 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Inscription & Choix du programme
                </h3>
              </div>
              {allowClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Fermer
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex : Prof. Mamadou Ndiaye"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Établissement
                </label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Ex : Lycée Classique d'Abidjan"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Email professionnel (optionnel en test local)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prof@lycee.edu"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Choix du Pays */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                1. Dans quel pays enseignez-vous ?
              </label>
              <div className="space-y-2.5 max-h-48 overflow-y-auto rounded-2xl border border-slate-200 p-3 bg-slate-50/70">
                {regions.map((region) => (
                  <div key={region}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      {region}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {COUNTRIES.filter((c) => c.region === region).map((c) => {
                        const selected = c.code === countryCode;
                        return (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() => setCountryCode(c.code)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                              selected
                                ? "border-indigo-600 bg-indigo-600 text-white shadow-xs"
                                : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                            }`}
                          >
                            <span>{c.flag}</span>
                            <span>{c.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Choix de la Matière */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                2. Quelle matière enseignez-vous principalement ?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ALL_SUBJECTS.map((subj) => {
                  const meta = SUBJECT_META[subj];
                  const active = primarySubject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setPrimarySubject(subj)}
                      className={`relative rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition ${
                        active
                          ? "border-indigo-600 bg-indigo-50 text-indigo-950 ring-1 ring-indigo-600"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="block truncate">{meta.shortLabel}</span>
                      {active && (
                        <Check className="absolute right-2 top-2 h-3.5 w-3.5 text-indigo-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md hover:from-indigo-700 hover:to-blue-700 transition"
            >
              <span>Ouvrir le programme ({selectedCountry.name})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
