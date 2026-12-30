import katex from "katex";
import "katex/contrib/mhchem";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineText(text: string): string {
  let escaped = escapeHtml(text);
  // Gras **texte**
  escaped = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Italique *texte*
  escaped = escaped.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Code `texte`
  escaped = escaped.replace(
    /`(.+?)`/g,
    '<code class="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] text-slate-800">$1</code>'
  );
  return escaped;
}

export function renderLatexToHtml(
  latex: string,
  displayMode: boolean
): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    return `<span class="text-red-600 font-mono text-xs">${escapeHtml(latex)}</span>`;
  }
}

/**
 * Tokenise les blocs $$...$$ et $...$ avant le formatage Markdown léger
 * pour éviter que les underscores ou astérisques dans LaTeX ne soient altérés.
 */
function renderInlineSegment(line: string): string {
  const mathTokens: string[] = [];
  const withPlaceholders = line.replace(
    /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g,
    (match, displayExpr, inlineExpr) => {
      const idx = mathTokens.length;
      if (displayExpr !== undefined) {
        mathTokens.push(
          `<span class="block my-2 text-center">${renderLatexToHtml(displayExpr, true)}</span>`
        );
      } else {
        mathTokens.push(renderLatexToHtml(inlineExpr, false));
      }
      return `@@MATH_${idx}@@`;
    }
  );

  let html = formatInlineText(withPlaceholders);
  html = html.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
    const idx = Number(idxStr);
    return mathTokens[idx] ?? "";
  });
  return html;
}

export function renderRichScientificText(source: string): string {
  if (!source.trim()) return "";

  // Préserver les blocs $$...$$ multi-lignes
  const blockMathTokens: string[] = [];
  const preprocessed = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    const idx = blockMathTokens.length;
    blockMathTokens.push(
      `<div class="my-2.5 overflow-x-auto text-center">${renderLatexToHtml(expr, true)}</div>`
    );
    return `\n@@BLOCK_MATH_${idx}@@\n`;
  });

  const lines = preprocessed.split("\n");
  const out: string[] = [];
  let inUl = false;

  const closeUl = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      closeUl();
      continue;
    }

    const blockMatch = trimmed.match(/^@@BLOCK_MATH_(\d+)@@$/);
    if (blockMatch) {
      closeUl();
      out.push(blockMathTokens[Number(blockMatch[1])] ?? "");
      continue;
    }

    if (trimmed.startsWith("- ")) {
      if (!inUl) {
        out.push('<ul class="list-disc pl-5 space-y-1 my-1.5">');
        inUl = true;
      }
      out.push(`<li>${renderInlineSegment(trimmed.slice(2))}</li>`);
      continue;
    }

    closeUl();
    out.push(`<p class="my-1.5 leading-relaxed">${renderInlineSegment(trimmed)}</p>`);
  }

  closeUl();
  return out.join("");
}
