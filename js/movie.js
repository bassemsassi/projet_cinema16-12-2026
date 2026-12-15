import { getFilm } from "./api.js";
import { aUneValeur, dateEnFrancais, proteger } from "./utils.js";

const conteneur = document.querySelector("#movie");
const message = document.querySelector("#status");

// Une ligne "libellé : valeur" de la liste d'infos
function ligne(libelle, valeur) {
  return `<div class="facts__row"><dt>${libelle}</dt><dd>${proteger(valeur)}</dd></div>`;
}

function afficherFilm(film) {
  document.title = film.Title + " – Cinéma du peuple";

  let poster = '<div class="detail__poster card__poster--empty">Pas d\'affiche</div>';
  if (aUneValeur(film.Poster)) {
    poster = `<img class="detail__poster" src="${film.Poster}" alt="Affiche de ${proteger(film.Title)}">`;
  }

  // Les genres arrivent sous la forme "Action, Comedy"
  let genres = "";
  if (aUneValeur(film.Genre)) {
    genres = film.Genre.split(", ").map((g) => `<li>${proteger(g)}</li>`).join("");
  }

  let infos = "";
  if (aUneValeur(film.Actors)) {
    infos += ligne("Acteurs", film.Actors);
  }

  // Bonus : date de sortie en DVD
  const dateDvd = dateEnFrancais(film.DVD);
  if (dateDvd) {
    infos += ligne("Sortie en DVD", dateDvd);
  }

  // Bonus : les notes
  if (film.Ratings) {
    film.Ratings.forEach((note) => {
      infos += ligne("Note – " + note.Source, note.Value);
    });
  }

  const resume = aUneValeur(film.Plot) ? film.Plot : "Pas de résumé disponible.";
  const duree = aUneValeur(film.Runtime) ? " • " + film.Runtime : "";

  conteneur.innerHTML = `
    ${poster}
    <div class="detail__info">
      <h1>${proteger(film.Title)}</h1>
      <p class="detail__meta">${film.Year}${duree}</p>
      <ul class="chips" aria-label="Genres">${genres}</ul>
      <p class="detail__plot">${proteger(resume)}</p>
      <dl class="facts">${infos}</dl>
    </div>`;
}

async function init() {
  // L'id du film est dans l'adresse : movie.html?id=tt1234567
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    message.textContent = "Aucun film choisi. Retourne à l'accueil ou fais une recherche.";
    return;
  }

  try {
    const film = await getFilm(id);
    afficherFilm(film);
    message.textContent = "";
  } catch (erreur) {
    message.textContent = erreur.message;
  }
}

init();
