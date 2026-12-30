import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import { Entete } from "./components/Entete";
import { Panier } from "./components/Panier";
import { useState } from "react";
const [recherche, setRecherche] = useState("");
const [categorie, setCategorie] = useState("toutes");
import {
  ajouterAuPanier,
  nombreArticles,
  retirerDuPanier,
} from "./panier";
import type { LignePanier, Produit } from "./types";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }
const texte = recherche.trim().toLowerCase();

const produitsAffiches = catalogue.filter((produit) => {
  const bonneCategorie =
    categorie === "toutes" || produit.categorie === categorie;
  const bonNom = produit.nom.toLowerCase().includes(texte);

  return bonneCategorie && bonNom;
});
  return (
    
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
            <div className="filtres">
  <input
    type="search"
    placeholder="Rechercher un produit"
    value={recherche}
    onChange={(event) => setRecherche(event.target.value)}
  />

  <select
    value={categorie}
    onChange={(event) => setCategorie(event.target.value)}
  >
    <option value="toutes">Toutes les catégories</option>
    <option value="vetements">Vêtements</option>
    <option value="chaussures">Chaussures</option>
    <option value="accessoires">Accessoires</option>
    <option value="maison">Maison</option>
  </select>
</div>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
    
  );
}

export default App;