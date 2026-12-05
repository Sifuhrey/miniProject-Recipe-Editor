# Recipe Editor

A small React app for looking up cocktails and editing their ingredient list. Search for a drink by name, view its ingredients and measurements, then edit the values in the editor.

Live app: [mini-project-recipe-editor.vercel.app](https://mini-project-recipe-editor.vercel.app/)

Drink data comes from [TheCocktailDB](https://www.thecocktaildb.com/). The app currently displays the first result returned by the search. Edits are held in the browser's in-memory state; they are not saved to a database or sent back to the cocktail API.

## Features

- Search cocktails by name.
- View the selected cocktail's ingredient list and total ingredient count.
- Edit ingredient names and quantities in the editor.
- Show loading, empty-search, not-found, and request-error states.

## Tech stack

- React 19 and TypeScript
- Vite
- TanStack Query for fetching and caching search results
- Zustand for search and ingredient state
- Material UI for cards, buttons, input fields, and typography
- Tailwind CSS 4

## Getting started

You'll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available commands

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create a production build in dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Project structure

```text
src/
├── app/                       # Main application component and global styles
├── features/drink-search/
│   ├── api/                   # TheCocktailDB request and response mapping
│   ├── assets/                # Cocktail search feature images and icons
│   ├── components/            # Search form and ingredient display/editor
│   └── model/                 # Drink types and Zustand stores
├── shared/components/         # Components shared across features
└── main.tsx                   # React application entry point
```

## Search behavior

Submitting the search form updates the query used by TanStack Query. The app requests matching drinks from TheCocktailDB's name-search endpoint, then maps the drink name and up to 15 ingredient/measurement pairs into the app's data model. Blank ingredient entries are omitted. The static and editable ingredient panels both use the first result. Material UI provides the search controls, editable fields, content card, and title typography.
