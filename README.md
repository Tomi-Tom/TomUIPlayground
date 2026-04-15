<div align="center">

# 🎨 Tom UI Playground

### *Votre bac a sable interactif pour creer des interfaces React + Tailwind CSS*

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

---

**Ecrivez du JSX/TSX, voyez le resultat en temps reel.**
Un playground complet inspire de VS Code, entierement dans le navigateur.

</div>

<br />

## 📸 Captures d'ecran

> *A venir — l'application presente une interface sombre inspiree de VS Code avec un editeur Monaco a gauche et un panneau de previsualisation en direct a droite.*

<br />

## ✨ Fonctionnalites

🔥 **Previsualisation en direct** — Vos modifications apparaissent instantanement dans le panneau de preview grace a un systeme de transpilation JSX/TSX en temps reel (Sucrase)

📝 **Editeur Monaco** — Le meme moteur que VS Code, avec coloration syntaxique TypeScript/TSX/CSS, autocompletion et mise en forme automatique

📁 **Systeme de fichiers multi-fichiers** — Creez, renommez et supprimez jusqu'a 20 fichiers `.tsx`, `.ts` et `.css` avec support des imports relatifs entre modules

🧩 **Bibliotheque de snippets** — Plus de 15 templates prets a l'emploi classes par categories (Layout, Formulaires, Navigation, Affichage de donnees, Feedback)

💾 **Sauvegardes multiples** — Jusqu'a 30 slots de sauvegarde nommes avec auto-save automatique, export/import JSON

🎯 **Quick Open** — Navigation rapide entre fichiers avec `Cmd+P` / `Ctrl+P`

🖥️ **Console integree** — Capture des `console.log`, `warn`, `error` et `info` avec filtrage par niveau et horodatage

📐 **Panneaux redimensionnables** — Layout horizontal ou vertical avec ratio ajustable par glisser-deposer

📘 **Cheat Sheet Tailwind** — Reference rapide des classes Tailwind CSS integree directement dans l'application

⌨️ **Raccourcis clavier** — Workflow rapide avec les raccourcis VS Code classiques

<br />

## ⌨️ Raccourcis clavier

| Raccourci | Action |
|---|---|
| `Cmd/Ctrl + S` | Sauvegarder |
| `Cmd/Ctrl + P` | Ouverture rapide de fichier |
| `Cmd/Ctrl + Shift + B` | Afficher/masquer le panneau lateral |
| `Cmd/Ctrl + J` | Afficher/masquer la console |
| `Cmd/Ctrl + \` | Basculer orientation horizontale/verticale |

<br />

## 🛠️ Stack technique

| Technologie | Utilisation |
|---|---|
| **React 19** | Framework UI avec hooks modernes |
| **TypeScript 5.9** | Typage statique et securite du code |
| **Vite 8** | Bundler ultra-rapide avec HMR |
| **Tailwind CSS 4** | Framework CSS utilitaire |
| **Monaco Editor** | Editeur de code (moteur VS Code) |
| **Sucrase** | Transpilation JSX/TSX en temps reel dans le navigateur |
| **ESLint** | Linting et qualite de code |
| **localStorage** | Persistance des sauvegardes et auto-save |

<br />

## 🚀 Installation

### Prerequis

- **Node.js** >= 18
- **npm** >= 9

### Etapes

```bash
# 1. Cloner le depot
git clone https://github.com/Tomi-Tom/TomUIPlayground.git
cd TomUIPlayground

# 2. Installer les dependances
npm install

# 3. Lancer le serveur de developpement
npm run dev
```

L'application sera accessible a l'adresse [http://localhost:5173](http://localhost:5173).

### Autres commandes

```bash
# Build de production
npm run build

# Previsualiser le build de production
npm run preview

# Linter le code
npm run lint
```

<br />

## 📂 Structure du projet

```
TomUIPlayground/
├── public/
│   ├── favicon.svg              # Icone de l'application
│   ├── icons.svg                # Sprite d'icones SVG
│   └── preview.html             # Iframe de previsualisation (runtime React + Sucrase)
├── src/
│   ├── components/
│   │   ├── ActivityBar.tsx      # Barre d'activite laterale (icones)
│   │   ├── ConsolePanel.tsx     # Console integree avec filtres
│   │   ├── Drawer.tsx           # Panneau lateral coulissant
│   │   ├── EditorPanel.tsx      # Editeur Monaco configure pour TSX
│   │   ├── EditorTabs.tsx       # Onglets de fichiers ouverts
│   │   ├── FileExplorer.tsx     # Explorateur de fichiers (CRUD)
│   │   ├── Header.tsx           # Barre de titre avec controles
│   │   ├── PreviewPanel.tsx     # Panneau de previsualisation en direct
│   │   ├── QuickOpen.tsx        # Palette de commande (Cmd+P)
│   │   ├── ResizablePanel.tsx   # Panneaux redimensionnables
│   │   ├── SavesBrowser.tsx     # Gestionnaire de sauvegardes
│   │   ├── SnippetBrowser.tsx   # Navigateur de snippets
│   │   └── TailwindCheatSheet.tsx # Reference Tailwind CSS
│   ├── contexts/
│   │   ├── FileSystemContext.tsx  # Gestion de l'etat des fichiers
│   │   ├── LayoutContext.tsx      # Gestion du layout (orientation, ratio, console)
│   │   └── PlaygroundContext.tsx  # Etat global du playground (nom, sauvegarde, auto-save)
│   ├── data/
│   │   └── snippets.ts           # Collection de 15+ templates UI
│   ├── hooks/
│   │   └── useKeyboardShortcuts.ts # Hook de raccourcis clavier
│   ├── utils/
│   │   └── storage.ts            # API localStorage (auto-save, saves, export/import)
│   ├── types.ts                  # Types TypeScript partages
│   ├── defaultCode.ts            # Code par defaut du playground
│   ├── index.css                 # Styles globaux Tailwind
│   ├── main.tsx                  # Point d'entree React
│   └── App.tsx                   # Composant racine et orchestration
├── index.html                    # Page HTML principale
├── vite.config.ts                # Configuration Vite + Tailwind
├── tsconfig.json                 # Configuration TypeScript
├── eslint.config.js              # Configuration ESLint
└── package.json                  # Dependances et scripts
```

<br />

## 🏗️ Architecture

L'application repose sur une architecture a **trois contextes React** :

- **`FileSystemContext`** — Gere l'etat des fichiers (contenu, onglets ouverts, fichier actif) avec validation des noms de fichiers
- **`LayoutContext`** — Controle la disposition de l'interface (orientation, ratio de split, hauteur de la console)
- **`PlaygroundContext`** — Orchestre la logique metier (nom du projet, statut de sauvegarde, auto-save periodique, alertes de stockage)

Le panneau de **previsualisation** fonctionne dans une `<iframe>` sandboxee qui :
1. Recoit les fichiers via `postMessage`
2. Transpile le JSX/TSX avec **Sucrase** directement dans le navigateur
3. Resout les imports relatifs entre modules
4. Rend le composant avec **React 19** et **Tailwind CSS** (via CDN)
5. Capture les sorties console et les erreurs pour les relayer a l'application parente

<br />

## 👤 Auteur

<div align="center">

Cree avec ❤️ par **[Tomi-Tom](https://github.com/Tomi-Tom)**

</div>

<br />

## 📄 Licence

Ce projet est un projet personnel. Aucune licence n'est specifiee pour le moment.
Pour toute question d'utilisation, contactez l'auteur.

---

<div align="center">

*Tom UI Playground — Parce que prototyper devrait etre aussi fun que coder.* 🚀

</div>
