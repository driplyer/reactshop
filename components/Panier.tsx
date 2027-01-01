"use client";

import { Card, Button } from "@heroui/react";
import { Trash2, ShoppingBag } from "lucide-react";
import { type Produit } from "../data/produits";
import { formatPrix } from "../utils/format";

interface PanierProps {
  articles: Produit[];
  supprimerDuPanier: (id: number) => void;
}

export function Panier({ articles, supprimerDuPanier }: PanierProps) {
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 opacity-70">
        <ShoppingBag className="w-8 h-8" />
        <p>Votre panier est vide</p>
      </div>
    );
  }

  let total = 0;
  for (const article of articles) {
    total += article.price;
  }

  return (
    <Card className="max-w-xl mx-auto p-4">
      <Card.Content className="flex flex-col gap-3 p-0">
        {articles.map((article) => (
          <div key={article.id} className="flex items-center justify-between gap-4">
            <span className="font-medium">{article.title}</span>
            <div className="flex items-center gap-3">
              <span>{formatPrix(article.price)}</span>
              <Button size="sm" variant="danger-soft" className="flex items-center gap-1" onPress={() => supprimerDuPanier(article.id)}>
                <Trash2 className="w-4 h-4" />
                <span>Supprimer</span>
              </Button>
            </div>
          </div>
        ))}
        <hr className="opacity-20" />
        <div className="text-right font-bold text-lg">Total : {formatPrix(total)}</div>
      </Card.Content>
    </Card>
  );
};