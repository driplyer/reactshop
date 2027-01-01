"use client";

import { type ReactNode } from "react";

interface SectionProps {
  titre: string;
  children: ReactNode;
}

export function Section({ titre, children }: SectionProps) {
  return (
    <section id={titre.toLowerCase().replace(/\s+/g, "-")} className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6">{titre}</h2>
      {children}
    </section>
  );
};