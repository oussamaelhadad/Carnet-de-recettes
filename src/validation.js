
import { search, getRecipes, addRecipe, modifierRecipe } from "./appels-Api.js";
import { displayRecipes } from "./affichage.js";

let recipesList = [];
let derniereRequete = null;

let modeModification = false;
let recipeId = null;

// Formulaire
const form = document.getElementById("add-recipe-form");

const nameInput = document.getElementById("recipe-name");
const cuisineInput = document.getElementById("recipe-cuisine");
const difficultyInput = document.getElementById("recipe-difficulty");
const timeInput = document.getElementById("recipe-time");

const addBtn = document.getElementById("add-recipe-btn");

const loading = document.getElementById("loading");

// Loading
function afficherLoading() {
    loading.classList.remove("hidden");
}

function cacherLoading() {
    loading.classList.add("hidden");
}

// Gestion des erreurs
function afficherErreur(error) {

    const container = document.getElementById("error-container");

    container.innerHTML = "";

    const message = document.createElement("p");
    const btn = document.createElement("button");

    message.textContent = error.message;
    btn.textContent = "Réessayer";

    message.className = "text-red-500";
    btn.className = "bg-purple-600 text-white px-4 py-2 rounded-lg mt-3";

    container.appendChild(message);
    container.appendChild(btn);

    btn.addEventListener("click", async () => {

        if (derniereRequete) {
            await derniereRequete();
        }

    });
}

// Récupérer les recettes
derniereRequete = async () => {

    try {
        afficherLoading();

        const data = await getRecipes();

        recipesList = data.recipes;

        displayRecipes(recipesList);

        document.getElementById("error-container").innerHTML = "";

    }

    catch (error) {
        afficherErreur(error);
    }

    finally {
        cacherLoading();
    }
};

await derniereRequete();


// Recherche des recettes
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const recipe = searchInput.value.trim();

    if (recipe === "") {

        searchInput.classList.add("border-red-500");
        searchInput.placeholder = "Veuillez saisir une recette";

        return;
    }

    searchInput.classList.remove("border-red-500");

    derniereRequete = async () => {

        try {
            afficherLoading();

            const data = await search(recipe);

            recipesList = data.recipes;

            displayRecipes(recipesList);

            document.getElementById("error-container").innerHTML = "";

        }

        catch (error) {
            afficherErreur(error);
        }

        finally {
            cacherLoading();
        }

    };

    await derniereRequete();

});


// Modifier une recette : remplir le formulaire
const cartes = document.getElementById("recipes-cartes");

cartes.addEventListener("click", (event) => {

    const bouton = event.target.closest(".btn-modifier");

    if (!bouton) {
        return;
    }

    const id = Number(bouton.dataset.id);

    const recipe = recipesList.find(r => r.id === id);

    if (recipe) {

        nameInput.value = recipe.name;
        cuisineInput.value = recipe.cuisine;
        difficultyInput.value = recipe.difficulty;
        timeInput.value = recipe.prepTimeMinutes;

        recipeId = recipe.id;
        modeModification = true;

        addBtn.textContent = "Modifier la recette";

        form.scrollIntoView({
            behavior: "smooth"
        });

    }

});


// Ajouter ou modifier une recette
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = nameInput.value.trim();
    const cuisine = cuisineInput.value.trim();
    const difficulty = difficultyInput.value;
    const time = Number(timeInput.value);

    const nameError = document.getElementById("name-error");
    const cuisineError = document.getElementById("cuisine-error");
    const difficultyError = document.getElementById("difficulty-error");
    const timeError = document.getElementById("time-error");

    let valider = true;

    // Validation du nom
    if (name.length < 3 || name.length > 60) {

        nameError.textContent = "Le nom doit contenir entre 3 et 60 caractères.";
        valider = false;

    } else {

        nameError.textContent = "";

    }

    // Validation de la cuisine
    if (cuisine === "") {

        cuisineError.textContent = "Veuillez entrer la cuisine.";
        valider = false;

    } else {

        cuisineError.textContent = "";

    }

    // Validation de la difficulté
    if (difficulty === "") {

        difficultyError.textContent = "Veuillez choisir une difficulté.";
        valider = false;

    } else {

        difficultyError.textContent = "";

    }

    // Validation du temps
    if (timeInput.value === "" || time < 1 || time > 300) {

        timeError.textContent = "Le temps doit être entre 1 et 300 minutes.";
        valider = false;

    } else {

        timeError.textContent = "";

    }

    if (!valider) {
        return;
    }

    // Données de la recette
    const recipe = {
        name: name,
        cuisine: cuisine,
        difficulty: difficulty,
        prepTimeMinutes: time
    };

    const modificationEnCours = modeModification;
    const idActuel = recipeId;

    derniereRequete = async () => {

        try {
            afficherLoading();

            if (modificationEnCours) {

                // Modifier la recette
                const recetteModifiee = await modifierRecipe(idActuel, recipe);

                const index = recipesList.findIndex(r => r.id === idActuel);

                if (index !== -1) {
                    recipesList[index] = recetteModifiee;
                }

                modeModification = false;
                recipeId = null;

                addBtn.textContent = "Ajouter la recette";

            } else {

                // Ajouter une recette
                const newRecipe = await addRecipe(recipe);

                recipesList.unshift(newRecipe);

            }

            // Actualiser les cartes
            displayRecipes(recipesList);

            document.getElementById("error-container").innerHTML = "";

            // Message de succès
            const messageSucces = document.getElementById("message-succes");

            messageSucces.textContent = modificationEnCours
                ? "Recette modifiée avec succès !"
                : "Recette ajoutée avec succès !";

            messageSucces.className = "text-green-600 mt-3";

            // Vider le formulaire
            form.reset();

        }

        catch (error) {
            afficherErreur(error);
        }

        finally {
            cacherLoading();
        }

    };

    await derniereRequete();

});

