# Données Pokémon

Règles métier pour les données affichées, région par région.

## Régions

- Une région = une génération : Kanto (gen 1, n° 1 à 151), Johto (gen 2, 152 à 251), Hoenn (gen 3, 252 à 386), Sinnoh (gen 4, 387 à 493), Unys (gen 5, 494 à 649), Kalos (gen 6, 650 à 721), Alola (gen 7, 722 à 809), Galar (gen 8, 810 à 905), Paldea (gen 9, 906 à 1025).
- Les plages sont définies dans `REGIONS` de [lib/constants.ts](../lib/constants.ts). Une région est choisie par `?region=<slug>` ; Kanto est la région par défaut.
- Les filtres de type viennent de `typesForGen(gen)` dans [lib/constants.ts](../lib/constants.ts), jamais de `Object.keys(TYPE_FR)` seul.

## Types

- Le type Fée n'existe qu'à partir de la génération 6 (`TYPE_INTRODUCED`). Dans une région antérieure, il n'est ni affiché ni filtré. Avant la génération 6, les types d'un Pokémon sont ceux de `past_types` (entrée `generation-v`) quand elle existe : Togetic est Normal/Vol en Johto, Mélofée devient Normal en Kanto.
- Ténèbres et Acier datent de la génération 2. Ils sont gardés dans toutes les régions par convention des données PokéAPI.

## Noms et évolutions

- Afficher le nom français (`frName`, issu de `/pokemon-species/{id}`), avec repli sur le nom anglais s'il manque.
- Stade 1 : forme de base. Stade 2 : première évolution. Stade 3 : seconde évolution. Le stade remonte la chaîne jusqu'à la base, même si le parent est dans une autre région (ex. Pikachu, n° 25, parent Pichu, n° 172).
