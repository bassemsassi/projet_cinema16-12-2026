import { aUneValeur, proteger } from "./utils.js";

// Construit le HTML d'une carte de film
export function creerCarte(film) {
  const titre = proteger(film.Title);

  let poster = '<div class="card__poster card__poster--empty">Pas d\'affiche</div>';
  if (aUneValeur(film.Poster)) {
    poster = `<img class="card__poster" src="${film.Poster}" alt="Affiche de ${titre}" loading="lazy">`;
  }

  // Le petit résumé n'existe que sur les films de l'accueil
  let resume = "";
  if (aUneValeur(film.Plot)) {
    resume = `<p class="card__plot">${proteger(film.Plot)}</p>`;
  }

  return `
    <article class="card">
      ${poster}
      <div class="card__body">
        <h3 class="card__title">${titre}</h3>
        <p class="card__year">${film.Year}</p>
        ${resume}
        <a class="card__link" href="movie.html?id=${film.imdbID}">En savoir plus</a>
      </div>
    </article>`;
}

// Affiche les films dans la grille (ajouter = true : on garde ceux déjà affichés)
export function afficherFilms(grille, films, ajouter = false) {
  const html = films.map(creerCarte).join("");
  if (ajouter) {
    grille.insertAdjacentHTML("beforeend", html);
  } else {
    grille.innerHTML = html;
  }
}
