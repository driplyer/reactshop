"use client";

import { Copyright } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-center py-4 mt-12 border-t border-zinc-800">
      <p className="inline-flex items-center justify-center gap-1.5 leading-relaxed font-medium text-sm">
        <Copyright className="w-4 h-4 opacity-75" />
        <span>2026 React Shop - Hocini Zakaria</span>
      </p>
    </footer>
  );
};