import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import { Entete } from "./components/Entete";
import { Panier } from "./components/Panier";
import { useState } from "react";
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

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;