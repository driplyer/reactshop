"use client";

import { Button } from "@heroui/react";
import { LayoutGrid } from "lucide-react";

interface CategoryFilterProps {
  categories: string[];
  categorieActive: string;
  onSelectCategorie: (categorie: string) => void;
}

export function CategoryFilter ({categories, categorieActive, onSelectCategorie}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button size="sm" variant={categorieActive === "tous" ? "primary" : "outline"} onPress={() => onSelectCategorie("tous")} className="flex items-center gap-1.5">
        <LayoutGrid className="w-4 h-4" />
        <span>Tous</span>
      </Button>
      {categories.map((cat) => (
        <Button key={cat} size="sm" variant={categorieActive === cat ? "primary" : "outline"} onPress={() => onSelectCategorie(cat)}>{cat}</Button>
      ))}
    </div>
  );
};