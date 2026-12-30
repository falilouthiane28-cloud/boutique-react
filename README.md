# Mini-boutique React

Mini-boutique est une application React et TypeScript qui affiche un catalogue de produits, permet de le rechercher et de le filtrer, et gère un panier.

## Installation et lancement

Depuis le dossier `boutique-react` :

```bash
npm install
npm run dev
```

## Comparaison des ateliers

### Affichages du panier et du catalogue

Dans l'atelier 1, `main.ts` appelle explicitement `afficherPanier()` 6 fois et `afficherCatalogue()` 7 fois, soit 13 appels au total, pour actualiser l'affichage après les actions et au démarrage.

Dans l'atelier 2, l'application React active (`main.tsx`, `App.tsx` et les composants) n'appelle aucune de ces fonctions : React réaffiche les composants quand leur état ou leurs props changent. Le fichier `src/main.ts` présent dans ce projet est une copie de l'atelier 1, mais il n'est pas chargé par l'application.

### Fichiers identiques

Les fichiers `catalogue.ts`, `panier.ts`, `outils.ts` et `types.ts` sont identiques dans les deux ateliers. Ils contiennent les données et les règles métier de la boutique, qui peuvent être réutilisées indépendamment de la façon dont l'interface est affichée.

`main.ts` est également identique, mais dans l'atelier React il s'agit d'une copie inutilisée : le point d'entrée React est `main.tsx`.

### Mon retour sur React

Un avantage de React est que l'interface se met à jour quand l'état change, sans devoir appeler manuellement `afficherPanier()` ou `afficherCatalogue()`.

Une difficulté a été de comprendre où conserver les états et comment transmettre les valeurs et les fonctions entre composants avec les props. Il faut distinguer l'état (les données qui changent) des valeurs calculées à partir de cet état. plus ultra!
