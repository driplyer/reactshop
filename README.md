# React Shop

<<<<<<< HEAD
Une boutique de cosmetique en ligne en utilisant la technologie de react + viteJS
=======
Une boutique de cosmetique en ligne en utilisant la technologie de react + viteJS

## ✨ Fonctionnalités

* **Catalogue de produits** : Affichage dynamique des articles avec image, prix formaté et badges conditionnels (*Promo*, *Stock limité*).
* **Filtrage par catégorie** : Navigation rapide entre *Tous*, *beauty*, *fragrances* et *groceries*.
* **Gestion du panier** : Ajout d'articles sans doublons, compteur en temps réel dans l'en-tête, suppression d'articles et calcul automatique du total.
* **Favoris** : Possibilité de marquer ou retirer des produits en favoris d'un simple clic.

## 🛠️ Technologies utilisées

* [**React**](https://react.dev/) – Bibliothèque pour la création d'interfaces utilisateur par composants.
* [**TypeScript**](https://www.typescriptlang.org/) – Typage statique pour un code plus fiable et maintenable.
* [**ViteJS**](https://vitejs.dev/) – Outil de build et serveur de développement rapide.
* [**HeroUI (v3)**](https://www.heroui.com/) – Composants d'interface modernes et accessibles.
* [**Tailwind CSS**](https://tailwindcss.com/) – Framework CSS utilitaire pour la mise en page et le style.
* [**Lucide React**](https://lucide.dev/) – Bibliothèque d'icônes vectorielles légères.

## 🚀 Installation et démarrage

### 1. Cloner le dépôt

Ouvrez votre terminal et exécutez la commande suivante pour récupérer le projet :

```bash
git clone https://github.com/driplyer/reactshop.git
cd reactshop
```

### 2. Installer les dépendances

Installez tous les paquets nécessaires avec **npm** :

```bash
npm install
```

### 3. Lancer l'application

#### Option A : Mode Aperçu / Production (`preview`) — *Recommandé*

Le projet étant déjà prêt, lancez le serveur d'aperçu pour profiter de l'application sans les outils de développement de Vite :

```bash
npm run build
npm run preview
```

#### Option B : Mode Développement (`dev`)

Si vous souhaitez inspecter le code en direct et bénéficier du rechargement à chaud (HMR) avec les outils de développement Vite :

```bash
npm run dev
```

Ouvrez ensuite l'adresse locale affichée dans votre terminal (généralement `http://localhost:4173` pour `preview` ou `http://localhost:5173` pour `dev`).

## 📁 Structure du projet

```text
reactshop/
├── components/      # Composants réutilisables (Header, Footer, ProductCard, Panier, etc.)
├── data/            # Données et typage des produits (produits.ts)
├── utils/           # Fonctions utilitaires (format.ts)
└── src/
    ├── App.tsx      # Composant principal et gestion des états
    └── main.tsx     # Point d'entrée de l'application
```
>>>>>>> b40e7813c6322d463e77cee1fba2415554185ec2
