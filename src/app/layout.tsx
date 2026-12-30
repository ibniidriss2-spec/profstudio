import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProfStudio — Préparez vos cours scientifiques et exportez en PDF",
  description:
    "SaaS pour les enseignants de Mathématiques, Physique, Chimie et Biologie : éditeur LaTeX, schémas SVG, assistant IA et export PDF A4.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
