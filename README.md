# Recipe Editor

A React app for searching cocktails and editing their ingredient names and measurements.

Live app: [mini-project-recipe-editor.vercel.app](https://mini-project-recipe-editor.vercel.app/)

Cocktail data is fetched from [TheCocktailDB](https://www.thecocktaildb.com/). The app displays the first result from a name search. Ingredient edits live only in Redux state in the current browser session; they are not persisted or sent to TheCocktailDB.

## Features

- Search cocktails by name.
- Display the first matching cocktail and its ingredients and measurements.
- Edit ingredient names and measurements in the editor; the ingredient table reflects those edits.
- Show loading, choose-a-drink, not-found, and request-error states.

## Tech stack

- React 19 and TypeScript
- Vite
- TanStack Query for fetching and caching search results
- Redux Toolkit and React Redux for search and ingredient state
- Material UI for the interface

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
├── app/                       # App composition, Redux store, and typed hooks
├── features/drink-search/
│   ├── api/                   # TheCocktailDB request and response mapping
│   ├── assets/                # Search feature background image
│   ├── components/            # Search form, ingredient table, and editor
│   └── model/                 # Drink types and Redux slices
├── shared/components/         # Shared UI components
└── main.tsx                   # React application entry point
```

## Search and editing behavior

Submitting the search form stores the search term in Redux. TanStack Query uses that term as its query key and calls TheCocktailDB's name-search endpoint. The response mapper keeps the drink name and up to 15 ingredient/measurement pairs, omitting entries with blank ingredient names. Both ingredient views use the first result. Selecting a result initializes the shared ingredient state; edits update that state and appear in both the table and editor. A new successful search replaces the ingredient state. No search term is sent until the form is submitted.
