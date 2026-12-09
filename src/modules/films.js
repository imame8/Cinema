import { catalogue } from './catalogue.js';

const normaliser = valeur => String(valeur).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');

/** API locale asynchrone : aucune clé ni requête vers OMDb dans la démo publique. */
export async function rechercheDeFilm(titre, page = 1) {
    const numero = Number(page);
    if (!Number.isInteger(numero) || numero < 1) throw new RangeError('Numéro de page invalide');
    const terme = normaliser(titre).trim();
    const films = catalogue.filter(film => normaliser(film.Title).includes(terme));
    const Search = films.slice((numero - 1) * 8, numero * 8);
    return Search.length ? { Response: 'True', Search, totalResults: String(films.length) } : { Response: 'False', Error: 'Aucun résultat', totalResults: String(films.length) };
}

export async function rechercheDeFilmParTitre(titre) {
    const film = catalogue.find(film => normaliser(film.Title) === normaliser(titre));
    return film ? { ...film } : { Response: 'False', Error: 'Film introuvable' };
}

export async function rechercheDeFilmParId(id) {
    const film = catalogue.find(film => film.imdbID === id);
    return film ? { ...film } : { Response: 'False', Error: 'Film introuvable' };
}
