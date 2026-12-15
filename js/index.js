import { getFilmsTendance, rechercherFilms } from "./api.js";
import { afficherFilms } from "./components.js";
import { ANNEE_PLUS, MOT_PLUS } from "./config.js";

const grilleTendance = document.querySelector("#trending");
const grillePlus = document.querySelector("#more-movies");
const bouton = document.querySelector("#load-more");
const message = document.querySelector("#status");

let page = 1;
let nbFilmsCharges = 0;
const dejaAffiches = []; // pour ne pas afficher deux fois le même film

async function afficherTendance() {
  message.textContent = "Chargement des films à l'affiche...";
  try {
    const films = await getFilmsTendance();
    films.forEach((film) => dejaAffiches.push(film.imdbID));
    afficherFilms(grilleTendance, films);
    message.textContent = "";
    bouton.hidden = false;
  } catch (erreur) {
    message.textContent = erreur.message;
  }
}

async function chargerPlus() {
  bouton.disabled = true;
  message.textContent = "Chargement...";
  try {
    const { films, total } = await rechercherFilms(MOT_PLUS, page, ANNEE_PLUS);
    const nouveaux = films.filter((film) => !dejaAffiches.includes(film.imdbID));
    nouveaux.forEach((film) => dejaAffiches.push(film.imdbID));
    afficherFilms(grillePlus, nouveaux, true);

    page++;
    nbFilmsCharges += films.length;
    message.textContent = "";

    if (nbFilmsCharges >= total || films.length === 0) {
      bouton.hidden = true;
      message.textContent = "Tous les films de " + ANNEE_PLUS + " sont affichés.";
    }
  } catch (erreur) {
    message.textContent = erreur.message;
  }
  bouton.disabled = false;
}

bouton.addEventListener("click", chargerPlus);
afficherTendance();
