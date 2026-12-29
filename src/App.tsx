import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import { Entete } from "./components/Entete";


function App() {
  return (
    <>

      <Entete nombreArticles={0} />
      <main className="page">
        <h2>Mon panier</h2>
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="panier">
          
        </aside>
      </main>
    </>
  );
}

export default App;