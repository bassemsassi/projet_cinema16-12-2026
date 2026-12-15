import { API_KEY, API_URL, FILMS_TENDANCE } from "./config.js";

// Fait la requête vers OMDb et renvoie la réponse en objet JS
async function appelerApi(parametres) {
  const url = new URL(API_URL);
  url.searchParams.set("apikey", API_KEY);
  for (const cle in parametres) {
    if (parametres[cle]) {
      url.searchParams.set(cle, parametres[cle]);
    }
  }

  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error("Erreur réseau : " + reponse.status);
  }
  return await reponse.json();
}

// Cherche des films avec un mot (annee est facultative)
export async function rechercherFilms(texte, page = 1, annee) {
  const data = await appelerApi({ s: texte, page: page, y: annee, type: "movie" });

  if (data.Response === "False") {
    if (data.Error === "Movie not found!") {
      return { films: [], total: 0 };
    }
    if (data.Error === "Too many results.") {
      throw new Error("Trop de résultats, précise ta recherche.");
    }
    throw new Error(data.Error);
  }
  return { films: data.Search, total: Number(data.totalResults) };
}

// Tous les détails d'un film grâce à son id
export async function getFilm(id) {
  const data = await appelerApi({ i: id, plot: "full" });
  if (data.Response === "False") {
    throw new Error(data.Error);
  }
  return data;
}

// Les films de l'accueil : toutes les requêtes partent en même temps
export async function getFilmsTendance() {
  const reponses = await Promise.allSettled(
    FILMS_TENDANCE.map((f) => appelerApi({ t: f.titre, y: f.annee, plot: "short" }))
  );

  const films = [];
  let erreur = "";
  for (const r of reponses) {
    if (r.status === "fulfilled" && r.value.Response === "True") {
      films.push(r.value);
    } else {
      erreur = r.status === "rejected" ? r.reason.message : r.value.Error;
    }
  }

  if (films.length === 0) {
    throw new Error("Impossible de charger les films : " + erreur);
  }
  return films;
}
