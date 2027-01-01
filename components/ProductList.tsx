"use client";

import { PackageOpen } from "lucide-react";
import { type Produit } from "../data/produits";
import { ProductCard } from "./ProductCard";

interface ProductListProps {
  produits: Produit[];
  ajouterAuPanier: (produit: Produit) => void;
  favoris: number[];
  basculerFavori: (id: number) => void;
}

export function ProductList({produits, ajouterAuPanier, favoris, basculerFavori}: ProductListProps) {
  if (produits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 opacity-70 py-8">
        <PackageOpen className="w-8 h-8" />
        <p>Aucun produit</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {produits.map((produit) => (
        <ProductCard key={produit.id} produit={produit} ajouterAuPanier={ajouterAuPanier} estFavori={favoris.includes(produit.id)} basculerFavori={basculerFavori} />
      ))}
    </div>
  );
};