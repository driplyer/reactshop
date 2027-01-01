"use client";

import { useState } from "react";
import produits, { categories, type Produit } from "../data/produits";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Section } from "../components/Section";
import { CategoryFilter } from "../components/CategoryFilter";
import { ProductList } from "../components/ProductList";
import { Panier } from "../components/Panier";
import { SearchBar } from "../components/SearchBar";
import { FormulaireCommande, type InfosCommande } from "../components/FormulaireCommande";
import { FormulaireContact } from "../components/FormulaireContact";
import { CheckCircle2 } from "lucide-react";

export default function App() {
  const [panier, setPanier] = useState<Produit[]>([]);
  const [favoris, setFavoris] = useState<number[]>([]);
  const [categorieChoisie, setCategorieChoisie] = useState<string>("tous");
  const [recherche, setRecherche] = useState<string>("");
  const [messageCommande, setMessageCommande] = useState<string>("");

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

  const handleConfirmerCommande = (infos: InfosCommande) => {
    setPanier([]);
    setMessageCommande(`Merci ${infos.nom}, votre commande est enregistrée`);
  };

  const texteRecherche = recherche.trim().toLowerCase();

  const produitsAffiches = produits.filter((p) => {
    const matchCategorie = categorieChoisie === "tous" || p.category === categorieChoisie;
    const matchRecherche = p.title.toLowerCase().includes(texteRecherche);
    return matchCategorie && matchRecherche;
  });

  return (
    <div id="accueil" className="min-h-screen flex flex-col">
      <Header nbArticles={panier.length} />
      <main className="grow">
        <Section titre="Catégories">
          <SearchBar recherche={recherche} onChangeRecherche={setRecherche} />
          <CategoryFilter categories={categories} categorieActive={categorieChoisie} onSelectCategorie={setCategorieChoisie} />
        </Section>
        <Section titre="Nos produits">
          <ProductList produits={produitsAffiches} ajouterAuPanier={ajouterAuPanier} favoris={favoris} basculerFavori={basculerFavori} />
        </Section>
        <Section titre="Mon panier">
          <Panier articles={panier} supprimerDuPanier={supprimerDuPanier} />
          {messageCommande && (
            <p className="flex items-center justify-center gap-1.5 text-emerald-600 font-medium text-center mt-4">
              <CheckCircle2 className="w-4 h-4" />
              <span>{messageCommande}</span>
            </p>
          )}
          {panier.length > 0 && (
            <FormulaireCommande onConfirmerCommande={handleConfirmerCommande} />
          )}
        </Section>
        <Section titre="Contactez-nous">
          <FormulaireContact />
        </Section>
      </main>
      <Footer />
    </div>
  );
}