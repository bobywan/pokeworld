# Données Pokémon génération 1

Règles métier pour que les données restent fidèles à Rouge et Bleu.

## Contraintes

- Uniquement les Pokémon 1 à 151.
- Le type Fée n'existe pas : ne jamais l'afficher ni le filtrer. Les Pokémon qui l'ont reçu en génération 6 (Rondoudou, Leveinard…) s'affichent sans ce type.
- Les filtres de type utilisent `GEN1_TYPES` dans [lib/constants.ts](../lib/constants.ts), jamais `Object.keys(TYPE_FR)`.
- Ténèbres et Acier datent de la génération 2. Ils sont gardés par convention des données PokéAPI.

## Noms et évolutions

- Afficher le nom français (`frName`, issu de `/pokemon-species/{id}`), avec repli sur le nom anglais s'il manque.
- Stade 1 : forme de base. Stade 2 : première évolution. Stade 3 : seconde évolution.
