# Pokédex Explorer

A responsive Pokémon discovery app built with React, Vite and PokéAPI.

## Features
- Responsive dashboard and Pokémon directory
- Live Pokémon data from PokéAPI
- Search by Pokémon name or Pokédex number
- Type filters
- Pagination
- Pokémon detail modal with species description, abilities and base stats
- Favorites saved in localStorage
- Responsive mobile navigation

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open the folder in VS Code.
3. Open the terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build for production

```bash
npm run build
npm run preview
```

## API
PokéAPI: https://pokeapi.co/

This project uses the public API without an API key. It loads 24 Pokémon per directory page and makes detail requests for the current page. Please be considerate of the public service and avoid aggressive request loops.

## Notes
- Favorites are stored in the browser's localStorage.
- The app does not require a backend.
- Pokémon names and imagery are property of their respective owners. This is an independent fan project and is not affiliated with or endorsed by Nintendo, Game Freak or The Pokémon Company.
