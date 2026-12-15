# Mini-projet Cinéma

Application web pour consulter les films à l'affiche du cinéma du peuple (données : [OMDb](https://www.omdbapi.com/)).

**Dépôt GitHub :** https://github.com/bassemsassi/projet_cinema16-12-2026.git

## Lancer le projet

1. Demander une clé API sur https://www.omdbapi.com/apikey.aspx
2. La coller dans `js/config.js` (`API_KEY`)
3. Installer et démarrer un serveur HTTP (obligatoire pour les modules JS) :

```bash
npm install
npm start
```

Ouvrir ensuite l'adresse affichée (par exemple http://localhost:3000).
Alternative : « Live Server » dans VS Code.

## Pages

| Page | Rôle | Script |
| --- | --- | --- |
| `index.html` | Films tendances + bouton « Charger plus » (films de 2024) | `js/index.js` |
| `search.html` | Recherche en temps réel, sans rechargement, + « Charger plus » | `js/search.js` |
| `movie.html?id=<imdbID>` | Détails d'un film (résumé, genres, acteurs, notes, date DVD) | `js/movie.js` |

Modules partagés : `config.js`, `api.js`, `utils.js`, `components.js`.

## Choix techniques

- Modules ES natifs (un point d'entrée JS par page) et import map pour Lodash (`debounce`).
- `fetch` + `async/await`, `Promise.allSettled` pour charger les films tendances en parallèle.
- Aucun `innerHTML` : les données de l'API sont insérées avec `textContent` / `setAttribute`.
