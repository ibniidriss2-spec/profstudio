"use client";

import React from "react";
import { Check, Crown, Sparkles, X, Zap } from "lucide-react";
import { PLANS } from "@/lib/plans";
import { PlanId } from "@/lib/types";

export function PricingModal({
  open,
  currentPlan,
  onSelectPlan,
  onClose,
  reason,
}: {
  open: boolean;
  currentPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
  onClose: () => void;
  reason?: string | null;
}) {
  if (!open) return null;

  const planOrder: PlanId[] = ["gratuit", "pro", "enseignant_pro"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-8 my-8">
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Offres ProfStudio (Simulation locale active)
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Choisissez votre formule d&apos;enseignement
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            {reason ||
              "Testez librement les 3 niveaux d'abonnement : Gratuit, Pro et Enseignant Pro."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {planOrder.map((planId) => {
            const p = PLANS[planId];
            const isCurrent = currentPlan === planId;
            const isPro = planId === "pro";
            const isTeacherPro = planId === "enseignant_pro";

            return (
              <div
                key={planId}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  isTeacherPro
                    ? "border-indigo-600 bg-gradient-to-b from-indigo-50/70 to-white shadow-lg"
                    : isPro
                      ? "border-blue-500 bg-blue-50/30 shadow-md"
                      : "border-slate-200 bg-white"
                }`}
              >
                {p.badge && (
                  <span
                    className={`absolute -top-3 right-5 rounded-full px-3 py-0.5 text-xs font-bold text-white shadow-xs ${
                      isTeacherPro ? "bg-indigo-600" : "bg-blue-600"
                    }`}
                  >
                    {p.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    {isTeacherPro ? (
                      <Crown className="h-5 w-5 text-indigo-600" />
                    ) : isPro ? (
                      <Zap className="h-5 w-5 text-blue-600" />
                    ) : null}
                    <h3 className="text-lg font-bold text-slate-900">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 min-h-[32px]">
                    {p.tagline}
                  </p>

                  <div className="mt-4 pb-4 border-b border-slate-200">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {p.priceMonthly === 0 ? "0 €" : `${p.priceMonthly} €`}
                    </span>
                    <span className="text-xs text-slate-500 ml-1">/ mois</span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    onSelectPlan(planId);
                    onClose();
                  }}
                  className={`mt-6 w-full rounded-xl py-2.5 px-4 text-sm font-semibold transition ${
                    isCurrent
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : isTeacherPro
                        ? "bg-indigo-600 text-white hover:bg-indigo-700"
                        : isPro
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                  }`}
                >
                  {isCurrent
                    ? "Offre actuelle"
                    : `Passer en ${p.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
