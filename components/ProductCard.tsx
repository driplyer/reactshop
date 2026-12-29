"use client";

import { Card, Button, Chip } from "@heroui/react";
import { Heart, ShoppingCart } from "lucide-react";
import { type Produit } from "../data/produits";
import { formatPrix } from "../utils/format";

interface ProductCardProps {
  produit: Produit;
  ajouterAuPanier: (produit: Produit) => void;
  estFavori: boolean;
  basculerFavori: (id: number) => void;
}

export function ProductCard({produit, ajouterAuPanier, estFavori, basculerFavori}: ProductCardProps) {
  return (
    <Card className="w-64 p-4 flex flex-col justify-between">
      <Card.Content className="flex flex-col items-center p-0">
        <div className="w-full flex justify-between min-h-6 mb-2">
          {produit.discountPercentage > 10 ? (
            <Chip color="danger" size="sm" variant="soft">Promo</Chip>) : (<span />)}
          {produit.stock < 10 && (<Chip color="warning" size="sm" variant="soft">Stock limité</Chip>)}
        </div>
        <img src={produit.thumbnail} alt={produit.title} loading="eager" className="h-36 object-contain mb-3" />
        <h3 className="font-semibold text-center text-sm line-clamp-2">{produit.title}</h3>
        <p className="text-sm opacity-80 mt-1">{formatPrix(produit.price)}</p>
      </Card.Content>

      <Card.Footer className="flex justify-center gap-2 p-0 pt-4">
        <Button variant="outline" isIconOnly onClick={() => basculerFavori(produit.id)} className="p-2 cursor-pointer transition-colors" aria-label="Favori">
          <Heart className={`w-5 h-5 transition-colors ${estFavori ? "fill-rose-500 text-rose-500" : "text-gray-300 hover:text-red-400"}`} />
        </Button>
        <Button size="sm" className="flex items-center gap-1.5" onPress={() => ajouterAuPanier(produit)}>
          <ShoppingCart className="w-4 h-4" />
          <span>Ajouter au panier</span>
        </Button>
      </Card.Footer>
    </Card>
  );
};