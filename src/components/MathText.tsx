"use client";

import React, { useMemo } from "react";
import {
  renderLatexToHtml,
  renderRichScientificText,
} from "@/lib/mathRenderer";

export function MathText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const html = useMemo(() => renderRichScientificText(text), [text]);
  return (
    <div
      className={`text-[13.5px] text-slate-800 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function FormulaDisplay({
  formula,
  className = "",
}: {
  formula: string;
  className?: string;
}) {
  const html = useMemo(() => renderLatexToHtml(formula, true), [formula]);
  return (
    <div
      className={`overflow-x-auto py-1 text-center text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
