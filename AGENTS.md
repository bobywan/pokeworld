# Pokeworld

Pokédex des 151 Pokémon de Kanto (Rouge et Bleu), interface en français, données de PokéAPI, hébergé sur Vercel.

## Stack

Next.js (App Router), React, TypeScript strict, Tailwind CSS v4, Biome. Versions : voir `package.json`. Dossiers à la racine : `app/`, `components/`, `lib/` (api, constantes, recherche), `types/`. Alias `@/`.

## Règles propres au projet

- Données Pokémon fidèles à la génération 1 : voir [docs/donnees-pokemon-gen1.md](docs/donnees-pokemon-gen1.md) avant de toucher aux types, filtres, noms ou évolutions.
- Style : voir [docs/design-system.md](docs/design-system.md) avant de toucher aux classes Tailwind ou aux couleurs.
- Interface entièrement en français, mobile-first.
- Server Components par défaut : le fetch se fait côté serveur avec `next: { revalidate: 86400 }`. Pas de `useEffect` + `fetch`. `"use client"` seulement si nécessaire.
- Props typées avec `type`, exports nommés (sauf `page`, `layout`, etc.), un composant par fichier.
- Images de Pokémon avec `loading="lazy"`. Chargement initial par `loading.tsx` (squelette, pas de spinner seul).

## Vérification et lint

Biome est le seul outil de lint et de format. Avant de livrer : `npm run check`, `npm run typecheck`, puis `npm run build`. La CI lance `npm run ci` et le typecheck.
