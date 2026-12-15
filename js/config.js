// Réglages utilisés par toutes les pages
export const API_KEY = "4c3129c0";
export const API_URL = "https://www.omdbapi.com/";

// L'API n'a pas de "films tendances", donc je choisis moi-même quelques films de 2024
export const FILMS_TENDANCE = [
  { titre: "Twisters", annee: 2024 },
  { titre: "The Wild Robot", annee: 2024 },
  { titre: "Kung Fu Panda 4", annee: 2024 },
  { titre: "Furiosa: A Mad Max Saga", annee: 2024 },
  { titre: "Beetlejuice Beetlejuice", annee: 2024 },
  { titre: "Despicable Me 4", annee: 2024 },
];

// Pour le bouton "Charger plus" de l'accueil
export const ANNEE_PLUS = 2024;
export const MOT_PLUS = "the";

// Recherche : attente (en ms) après la dernière touche, et nombre de lettres minimum
export const DELAI_RECHERCHE = 400;
export const LETTRES_MIN = 2;
