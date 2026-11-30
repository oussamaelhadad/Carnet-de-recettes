# 🍲 Carnet de recettes

Une application web qui permet de découvrir, rechercher, ajouter et supprimer des recettes de cuisine. Le projet utilise JavaScript moderne et Axios pour communiquer avec une API REST de démonstration.

## 🌐 Démo

- **Site web :** [Ajouter le lien GitHub Pages ici]
- **Repository :** [Ajouter le lien GitHub ici]

## ✨ Fonctionnalités

- Afficher une liste de recettes.
- Rechercher des recettes par nom.
- Ajouter une recette à l'aide d'un formulaire.
- Valider les données saisies.
- Supprimer une recette avec confirmation.
- Afficher un indicateur de chargement.
- Gérer les erreurs de connexion et les erreurs HTTP.
- Afficher un bouton « Réessayer » en cas d'erreur.
- Afficher un message lorsqu'aucune recette n'est trouvée.

## 🛠️ Technologies utilisées

- HTML5
- JavaScript (ES Modules, async/await, try/catch)
- Axios
- Tailwind CSS
- DummyJSON API
- Vite

## 📁 Structure du projet

```text
Carnet-de-recettes/
├── index.html
├── src/
│   ├── appels-Api.js
│   ├── affichage.js
│   ├── validation.js
│   └── style.css
├── package.json
└── README.md
```

### Rôle des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure HTML de l'application : formulaire d'ajout, barre de recherche, section recettes, chargement et messages. |
| `appels-Api.js` | Centralise les appels API Axios, configure l'instance Axios et gère les erreurs provenant de l'API. |
| `affichage.js` | Affiche les recettes sous forme de cartes, les informations des recettes, les boutons de suppression et le message lorsqu'aucun résultat n'est trouvé. |
| `validation.js` | Gère les événements des formulaires, valide les champs, lance les requêtes, gère le chargement, les messages de succès et les erreurs. |
| `style.css` | Contient les styles personnalisés et les éventuelles configurations CSS du projet. |
| `package.json` | Contient les dépendances et les scripts nécessaires au projet. |

## 🔌 API utilisée

Le projet utilise l'API de démonstration **DummyJSON**.

Base URL :

```text
https://dummyjson.com
```

### Tableau des requêtes API

| Méthode | URL | Données envoyées | Réponse |
|---|---|---|---|
| GET | `/recipes/?limit=12` | Paramètre `limit: 12` | Une liste de recettes avec leurs informations. |
| GET | `/recipes/search?q={recipe}&limit=12` | Paramètres `q` (recherche) et `limit` | Les recettes correspondant à la recherche. |
| POST | `/recipes/add` | Objet recette : `name`, `cuisine`, `difficulty`, `prepTimeMinutes` | La recette créée retournée par l'API. |
| DELETE | `/recipes/{id}` | ID de la recette dans l'URL | Une confirmation de suppression simulée. |

### Exemple de données envoyées (POST)

```json
{
  "name": "Tajine de poulet",
  "cuisine": "Moroccan",
  "difficulty": "Medium",
  "prepTimeMinutes": 45
}
```

### Exemple de réponse

```json
{
  "id": 51,
  "name": "Tajine de poulet",
  "cuisine": "Moroccan",
  "difficulty": "Medium",
  "prepTimeMinutes": 45
}
```

## ⚠️ Limites de l'API de démonstration

DummyJSON est une API destinée à l'apprentissage et aux tests. Les modifications envoyées avec les requêtes POST et DELETE sont simulées.

- Les recettes ajoutées ne sont pas réellement sauvegardées sur un serveur.
- Les recettes supprimées ne sont pas réellement supprimées de la base de données.
- Après le rechargement de la page, les données originales de l'API peuvent réapparaître.
- Les fonctionnalités d'ajout et de suppression permettent de tester les requêtes HTTP, mais elles ne représentent pas une base de données persistante.
- Le projet ne possède pas de backend ni de système d'authentification.

## 📸 Captures d'écran

### 1. Indicateur de chargement

![Indicateur de chargement]

### 2. Liste des recettes

![Liste des recettes]

### 3. Gestion d'une erreur

![Gestion des erreurs]

### 4. Aucun résultat de recherche

![Aucun résultat]

## 🚀 Installation et lancement

### 1. Cloner le repository

```bash
git clone URL_DU_REPOSITORY
```

### 2. Entrer dans le dossier

```bash
cd Carnet-de-recettes
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir ensuite l'adresse locale indiquée par Vite dans le navigateur.

### 5. Créer une version de production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist`.

## 👨‍💻 Auteur

Oussama El hadad
Projet réalisé dans le cadre de la formation YouCode Nador.
