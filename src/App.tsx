import {Entete} from "./components/Entete";
import {CarteProduit} from "./components/CarteProduit";
import { catalogue } from "./catalogue";
function App() {
return (
    <main>
        <h1>Mini-boutique</h1>
        <Entete  nombreArticles={0}/>
        <CarteProduit
            produit={catalogue[0]}
        formatPrix={(prix) => `${prix.toFixed(2)} FCFA`} 
        />
    </main>
);
}
export default App;