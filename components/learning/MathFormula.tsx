import React from "react";
import katex from "katex";

interface MathFormulaProps {
  tex: string;
  displayMode?: boolean;
  className?: string;
}

/**
 * Renders a LaTeX expression to HTML using KaTeX (works in static SSG & client).
 */
export function MathFormula({
  tex,
  displayMode = false,
  className = "",
}: MathFormulaProps) {
  const html = katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    output: "htmlAndMathml",
  });

  if (displayMode) {
    return (
      <div
        className={`katex-display-wrapper overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
