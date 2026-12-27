
import type {Produit} from "../types";
import type {formatPrix} from "../outils";
type CarteProduitProps = {
produit: Produit;
formatPrix: typeof formatPrix;

};

export function CarteProduit({ produit , formatPrix }: CarteProduitProps) {
const epuise = produit.stock === 0;
return (
<article className="carte">
<h3>{produit.nom}</h3>
<p className="prix">{formatPrix(produit.prix)}</p>
<button type="button" disabled={epuise}>
{epuise ? "Épuisé" : "Ajouter au panier"}
</button>
</article>
);
}