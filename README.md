# 🌱 FloraDesk – Pépinière intelligente
 
FloraDesk est une application web de **gestion d'inventaire pour une pépinière**, développée en **JavaScript Vanilla** (sans framework).
Elle remplace le suivi papier par un tableau de bord, un CRUD complet, une alerte de stock critique et la météo de la ferme en temps réel.
 
🔗 **Démo en ligne** : https://yassine-dzaouha.github.io/FloraDesk/
💻 **Dépôt GitHub** : https://github.com/yassine-dzaouha/FloraDesk
📋 **Tableau de suivi** : <lien GitHub Projects / Jira>
 
## Aperçu
 
![Aperçu de FloraDesk](assets/images/screenshot-desktop.png)
 
## Contexte
 
La pépinière FloraDesk suivait ses stocks sur papier, ce qui causait des erreurs de comptage, des ruptures imprévues et une difficulté à anticiper l'arrosage selon la météo.
Cette application digitalise la gestion quotidienne de l'inventaire.
 
## Fonctionnalités
 
### Tableau de bord
- Nombre total de **références**
- **Quantité globale** d'unités en stock
- **Valeur financière** totale du stock (en DH)
- Nombre de plantes en **stock critique**
- Indicateurs calculés dynamiquement avec `reduce` et `filter`
### Inventaire (CRUD)
- Chargement initial des plantes depuis `data/plants.json` (`fetch` + `async/await`)
- **Ajout** d'une plante via un formulaire en fenêtre modale (`<dialog>`)
- **Modification** de la quantité, du prix et de la catégorie
- **Suppression** avec demande de confirmation
- Badge **« Stock critique »** dès que la quantité est ≤ 5
- Image de remplacement lorsqu'aucune URL n'est fournie
- Mise à jour de l'interface sans rechargement de la page
### Validation des formulaires
- Validation par **expressions régulières (Regex)** en temps réel et à la soumission
- Champs vérifiés : nom, nom scientifique, quantité (entier), prix (nombre positif), URL de l'image (optionnelle)
- Messages d'erreur clairs sous chaque champ
### Recherche, filtre et tri
- Recherche dynamique par nom commun ou nom scientifique
- Filtre par catégorie
- Tri par nom (A-Z / Z-A), par prix et par quantité
- Bouton **Réinitialiser** pour effacer les filtres
- Message adapté lorsqu'aucune plante ne correspond (empty state)
### Météo de la pépinière
- Recherche d'une ville marocaine via l'API **Open-Meteo** (sans clé API)
- Affichage de la température, du vent, des précipitations et de l'humidité
- **Conseil d'entretien** selon les conditions (pluie, chaleur, gel, vent)
- Indicateur de chargement et message d'erreur en cas d'échec réseau ou de ville introuvable (`try / catch`)
### Persistance
- Sauvegarde de l'inventaire dans le **`localStorage`** : les modifications sont conservées après rechargement
- Sauvegarde de la dernière ville météo recherchée
### Interface et accessibilité
- Design **responsive** (mobile, tablette, desktop)
- Balises HTML5 sémantiques (`header`, `main`, `section`, `article`, `footer`)
- Formulaires accessibles (`label` associés, attributs ARIA)
## Technologies utilisées
 
| Domaine | Technologie |
|---|---|
| Structure | HTML5 sémantique |
| Style | Tailwind CSS |
| Logique | JavaScript ES6+ (modules, `async/await`, `fetch`) |
| Données | Fichier local `plants.json` + `localStorage` |
| API | [Open-Meteo](https://open-meteo.com/) (géocodage + prévisions) |
| Versioning | Git / GitHub, commits conventionnels |
| Déploiement | GitHub Pages |
 
## Structure du projet
 
```
FloraDesk/
├── assets/
│   └── images/          # images et captures d'écran
├── data/
│   └── plants.json      # données initiales des plantes
├── js/
│   ├── api.js           # appels à l'API météo
│   ├── getData.js       # chargement du fichier JSON
│   └── script.js        # logique principale (état, CRUD, filtres, rendu)
├── index.html
├── tailwind.config.js
├── .gitignore
└── README.md
```
 
## Lancer le projet
 
1. Cloner le dépôt :
```bash
git clone https://github.com/yassine-dzaouha/FloraDesk.git
cd FloraDesk
```
 
2. Lancer un **serveur local** (obligatoire : `fetch` et les modules ES ne fonctionnent pas en `file://`) :
   - **VS Code** : installer l'extension *Live Server*, puis clic droit sur `index.html` → *Open with Live Server*
   - ou en terminal :
```bash
npx serve
```
 
3. Ouvrir l'adresse indiquée (par exemple `http://127.0.0.1:5500`).
> ⚠️ Ne pas ouvrir `index.html` par double-clic : le navigateur bloquerait le chargement de `plants.json`.
 
## Réinitialiser les données
 
L'inventaire est sauvegardé dans le navigateur. Pour revenir aux données d'origine :
ouvrir les outils de développement (F12) → **Application** → **Local Storage** → supprimer la clé `plants`, puis recharger la page.
 
## Organisation du travail
 
- Workflow Git avec organisation gitFlow
- Suivi des user stories sur un tableau Agile (lien en haut de ce fichier)
## Auteur
 
**Yassine Dzaouha** – Projet Front-End, Simplon, décembre 2026
 