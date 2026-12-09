import { rechercheDeFilm, rechercheDeFilmParTitre } from "../modules/films.js";

function echapperHTML(value) { return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }

const affichage = document.querySelector("#affichage");
affichage.innerHTML = `
    <nav class="navigation">
            <a href="index.html" class="lien-navigation">Accueil</a>
            <a href="search.html" class="lien-navigation">Rechercher</a>
    </nav>
    <section id="recherche">
        <h1>Rechercher un film</h1>
        <p>Découvrez les films et séries que vous aimez.</p>
        <form id="formulaire-recherche">
            <input type="text" id="champ-recherche" aria-label="Titre du film" placeholder="Ex. : orbite, ville, rivages...">
            <button type="submit">Rechercher</button>
        </form>
        <div id="resultats-recherche"></div>
        <button id="bouton-plus-recherche" style="display: none;">Afficher plus de résultats</button>
    </section>`;

const formulaire = document.querySelector("#formulaire-recherche");
const champDeRecherche = document.querySelector("#champ-recherche");
const resultatsRecherche = document.querySelector("#resultats-recherche");
const boutonPlus = document.querySelector("#bouton-plus-recherche");
let temporisateurRecherche;
let numeroRecherche = 0;
let pageActuelle = 1;
let titreActuel = "";
let nombreTotalResultats = 0;

async function effectuerRecherche(titre, page = 1, ajouter = false) {
    const rechercheActuelle = ++numeroRecherche;
    if (!ajouter) {
        pageActuelle = 1;
        titreActuel = titre;
        resultatsRecherche.innerHTML = "<p>Recherche en cours...</p>";
        boutonPlus.style.display = "none";
    }
    boutonPlus.disabled = true;
    boutonPlus.textContent = "Chargement...";
    try {
        const resultat = await rechercheDeFilm(titre, page);
        if (rechercheActuelle !== numeroRecherche) return;
        if (resultat.Response === "True" && resultat.Search?.length > 0) {
            if (!ajouter) {
                resultatsRecherche.innerHTML = "";
            }
            nombreTotalResultats = Number(resultat.totalResults);
            for (const film of resultat.Search) {
                if (rechercheActuelle !== numeroRecherche) return;
                const details = await rechercheDeFilmParTitre(film.Title);
                if (rechercheActuelle !== numeroRecherche) return;
                const description = details.Response === "True" && details.Plot !== "N/A"
                    ? details.Plot
                    : "Aucune description disponible.";
                resultatsRecherche.innerHTML += `
                    <a href="movie.html?id=${film.imdbID}" class="affichage-film">
                        <img src="${film.Poster !== "N/A" ? film.Poster : "./public/images/demo-poster.svg"}"
                        onerror="this.onerror=null; this.src='./public/images/demo-poster.svg';"
                        alt="Affiche du film ${film.Title}">
                        <h2>${film.Title}</h2>
                        <p>${film.Year}</p>
                        <p>${description}</p>
                    </a>`;}
            pageActuelle = page;
            if (pageActuelle * 8 < nombreTotalResultats) {
                boutonPlus.style.display = "block";
                boutonPlus.disabled = false;
                boutonPlus.textContent = "Afficher plus de résultats";
            } else {
                boutonPlus.style.display = "none";
            }
        } else if (!ajouter) {
            resultatsRecherche.innerHTML = `<p>Aucun film trouvé pour "${echapperHTML(titre)}".</p>`;
            boutonPlus.style.display = "none";
        } else {
            boutonPlus.style.display = "none";
        }
    } catch (erreur) {
        if (rechercheActuelle !== numeroRecherche) return;
        console.error("Erreur :", erreur);
        if (!ajouter) {
            resultatsRecherche.innerHTML = "<p>Une erreur est survenue. Réessaie.</p>";
        } else {
            alert("Impossible de charger davantage de résultats.");
        }
        boutonPlus.style.display = "none";
    } finally {
        if (rechercheActuelle === numeroRecherche) {
            boutonPlus.disabled = false;
        }
    }
}
formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    clearTimeout(temporisateurRecherche);
    const titre = champDeRecherche.value.trim();
    if (titre.length === 0) return;
    effectuerRecherche(titre);
});
champDeRecherche.addEventListener("input", () => {
    const titre = champDeRecherche.value.trim();
    clearTimeout(temporisateurRecherche);
    if (titre.length === 0) {
        numeroRecherche++;
        resultatsRecherche.innerHTML = "";
        boutonPlus.style.display = "none";
        return;
    }
    temporisateurRecherche = setTimeout(() => {
        effectuerRecherche(titre);
    }, 200);
});
boutonPlus.addEventListener("click", () => {
    effectuerRecherche(titreActuel, pageActuelle + 1, true);
});
