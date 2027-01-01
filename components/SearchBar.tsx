"use client";

import { Button, Input } from "@heroui/react";
import { Search, X } from "lucide-react";

interface BarreRechercheProps {
  recherche: string;
  onChangeRecherche: (valeur: string) => void;
}

export function SearchBar({recherche, onChangeRecherche}: BarreRechercheProps) {
  return (
    <div className="max-w-md mx-auto mb-6">
      <div className="relative flex items-center">
        <Search className="size-4.5 text-gray-400 absolute left-3 pointer-events-none" />
        <Input type="text" value={recherche} onChange={(e) => onChangeRecherche(e.target.value)} placeholder="Rechercher un produit..." aria-label="Rechercher un produit" className="flex w-full pl-10 pr-10 leading-relaxed items-center-safe text-sm border border-zinc-800 rounded-full" />
        {recherche.length > 0 && (
          <Button variant="ghost" isIconOnly size="sm" onClick={() => onChangeRecherche("")} aria-label="Effacer la recherche" className="absolute right-1 cursor-pointer">
            <X className="size-5" />
          </Button>
        )}
      </div>
    </div>
  );
};