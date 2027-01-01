"use client";

import { Chip } from "@heroui/react";
import { Store, ShoppingBag } from "lucide-react";

interface HeaderProps {
  nbArticles: number;
}

export function Header({ nbArticles }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-zinc-900/70 backdrop-blur-2xl border-b border-zinc-800">
      <nav className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold text-lg uppercase italic">
          <Store size={22} className="text-blue-400" />
          <span className="text-shadow-md">React Shop</span>
        </a>
        <div className="flex items-center gap-6 text-sm">
          <a href="#accueil" className="text-foreground/70 hover:text-foreground transition-all duration-200">Accueil</a>
          <a href="#produits" className="text-foreground/70 hover:text-foreground transition-all duration-200">Produits</a>
          <a href="#panier" className="flex items-center gap-1.5 font-semibold text-foreground/70 hover:text-foreground transition-all duration-200">
            <ShoppingBag className="w-4 h-4" />
            <span className="relative flex items-center-safe gap-x-2">
              <span>Panier</span>
              <Chip size="sm" color="success" variant="soft">{nbArticles}</Chip>
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
};