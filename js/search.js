import debounce from "lodash/debounce"; // défini dans l'import map de search.html
import { rechercherFilms } from "./api.js";
import { afficherFilms } from "./components.js";
import { DELAI_RECHERCHE, LETTRES_MIN } from "./config.js";

const formulaire = document.querySelector("#search-form");
const champ = document.querySelector("#search-input");
const grille = document.querySelector("#results");
const message = document.querySelector("#status");
const bouton = document.querySelector("#load-more");

let recherche = "";
let page = 1;
let nbFilmsCharges = 0;
let numeroRecherche = 0; // permet d'ignorer une vieille réponse si on a retapé entre-temps

async function lancerRecherche(ajouter) {
  numeroRecherche++;
  const monNumero = numeroRecherche;
  bouton.disabled = true;
  message.textContent = "Recherche en cours...";

  try {
    const { films, total } = await rechercherFilms(recherche, page);
    if (monNumero !== numeroRecherche) return; // une recherche plus récente est partie

    afficherFilms(grille, films, ajouter);
    nbFilmsCharges += films.length;
    page++;

    if (total === 0) {
      message.textContent = "Aucun film trouvé pour « " + recherche + " ».";
    } else {
      message.textContent = total + " résultat(s) pour « " + recherche + " »";
    }
    bouton.hidden = nbFilmsCharges >= total;
  } catch (erreur) {
    if (monNumero !== numeroRecherche) return;
    message.textContent = erreur.message;
    bouton.hidden = true;
  }
  bouton.disabled = false;
}

function nouvelleRecherche() {
  const texte = champ.value.trim();

  if (texte.length < LETTRES_MIN) {
    numeroRecherche++; // on annule une éventuelle recherche en cours
    grille.innerHTML = "";
    bouton.hidden = true;
    message.textContent = texte ? "Tape au moins " + LETTRES_MIN + " lettres." : "";
    return;
  }

  recherche = texte;
  page = 1;
  nbFilmsCharges = 0;
  lancerRecherche(false);
}

// Recherche en temps réel : on attend une petite pause dans la frappe
champ.addEventListener("input", debounce(nouvelleRecherche, DELAI_RECHERCHE));

// Si on appuie sur Entrée, on empêche l'envoi du formulaire (sinon la page se recharge)
formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  nouvelleRecherche();
});

bouton.addEventListener("click", () => lancerRecherche(true));
