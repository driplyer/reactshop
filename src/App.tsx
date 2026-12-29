"use client";

import { useState } from "react";
import produits, { categories, type Produit } from "../data/produits";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Section } from "../components/Section";
import { CategoryFilter } from "../components/CategoryFilter";
import { ProductList } from "../components/ProductList";
import { Panier } from "../components/Panier";

export default function App() {
  const [panier, setPanier] = useState<Produit[]>([]);
  const [favoris, setFavoris] = useState<number[]>([]);
  const [categorieChoisie, setCategorieChoisie] = useState<string>("tous");

  const ajouterAuPanier = (produit: Produit) => {
    const existe = panier.some((item) => item.id === produit.id);
    if (!existe) {
      setPanier([...panier, produit]);
    }
  };

  const supprimerDuPanier = (id: number) => {
    setPanier(panier.filter((item) => item.id !== id));
  };

  const basculerFavori = (id: number) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favId) => favId !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const produitsAffiches = categorieChoisie === "tous" ? produits : produits.filter((p) => p.category === categorieChoisie);

  return (
    <div id="accueil" className="min-h-screen flex flex-col">
      <Header nbArticles={panier.length} />
      <main className="grow">
        <Section titre="Catégories">
          <CategoryFilter categories={categories} categorieActive={categorieChoisie} onSelectCategorie={setCategorieChoisie} />
        </Section>
        <Section titre="Nos produits">
          <ProductList produits={produitsAffiches} ajouterAuPanier={ajouterAuPanier} favoris={favoris} basculerFavori={basculerFavori} />
        </Section>
        <Section titre="Mon panier">
          <Panier articles={panier} supprimerDuPanier={supprimerDuPanier} />
        </Section>
      </main>
      <Footer />
    </div>
  );
}