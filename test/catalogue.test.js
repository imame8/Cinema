import test from 'node:test';
import assert from 'node:assert/strict';
import { rechercheDeFilm, rechercheDeFilmParTitre, rechercheDeFilmParId } from '../src/modules/films.js';

test('recherche insensible à la casse et aux accents', async () => {
  const result = await rechercheDeFilm('DERNIERE ORBITE');
  assert.equal(result.Search.length, 1);
  assert.equal(result.Search[0].Title, 'Dernière orbite');
});
test('pagination complète sans doublons', async () => {
  const pages = await Promise.all([1, 2, 3].map(page => rechercheDeFilm('', page)));
  const ids = pages.flatMap(page => page.Search.map(film => film.imdbID));
  assert.equal(ids.length, 24);
  assert.equal(new Set(ids).size, 24);
  assert.equal((await rechercheDeFilm('', 4)).Response, 'False');
});
test('aucun résultat et identifiant inconnu', async () => {
  assert.equal((await rechercheDeFilm('aucunxxxx')).Response, 'False');
  assert.equal((await rechercheDeFilmParId('inconnu')).Response, 'False');
});
test('fiche par titre et identifiant cohérentes, copie indépendante', async () => {
  const film = await rechercheDeFilmParTitre('Rivages');
  assert.deepEqual(await rechercheDeFilmParId(film.imdbID), film);
  film.Title = 'Modifié';
  assert.equal((await rechercheDeFilmParId(film.imdbID)).Title, 'Rivages');
});
test('numéro de page invalide rejeté', async () => {
  await assert.rejects(rechercheDeFilm('', 0), RangeError);
  await assert.rejects(rechercheDeFilm('', 1.5), RangeError);
});
