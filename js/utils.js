// L'API donne les mois en anglais
const mois = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

// Quand l'API n'a pas l'info, elle écrit "N/A"
export function aUneValeur(valeur) {
  return Boolean(valeur) && valeur !== "N/A";
}

// "14 Jan 2025" devient "14/01/2025"
export function dateEnFrancais(date) {
  if (!aUneValeur(date)) return null;
  const [jour, moisTexte, annee] = date.split(" ");
  if (!mois[moisTexte]) return null;
  return jour.padStart(2, "0") + "/" + mois[moisTexte] + "/" + annee;
}

// Évite de casser le HTML si un titre contient des guillemets
export function proteger(texte) {
  return String(texte).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}
