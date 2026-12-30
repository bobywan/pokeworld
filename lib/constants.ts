// Types Gen 1 uniquement — le type Fée (Fairy) n'existait pas dans Rouge/Bleu
export const TYPE_COLORS: Record<string, string> = {
  normal: "#9FA19F",
  fire: "#E62829",
  water: "#2980EF",
  electric: "#FAC000",
  grass: "#3FA129",
  ice: "#3DCEF3",
  fighting: "#FF8000",
  poison: "#8F41CB",
  ground: "#915121",
  flying: "#81B9EF",
  psychic: "#EF4179",
  bug: "#91A119",
  rock: "#AFA981",
  ghost: "#704170",
  dragon: "#5060E1",
  dark: "#624D4E",
  steel: "#60A1B8",
  fairy: "#D685AD",
};

export const TYPE_FR: Record<string, string> = {
  normal: "Normal",
  fire: "Feu",
  water: "Eau",
  electric: "Électrik",
  grass: "Plante",
  ice: "Glace",
  fighting: "Combat",
  poison: "Poison",
  ground: "Sol",
  flying: "Vol",
  psychic: "Psy",
  bug: "Insecte",
  rock: "Roche",
  ghost: "Spectre",
  dragon: "Dragon",
  dark: "Ténèbres",
  steel: "Acier",
  fairy: "Fée",
};

// Génération où chaque type est apparu (absent = génération 1). Ténèbres et Acier restent gardés par convention.
export const TYPE_INTRODUCED: Record<string, number> = { fairy: 6 };

// Types utilisables dans une génération, dans l'ordre d'affichage des filtres
export function typesForGen(gen: number): string[] {
  return Object.keys(TYPE_FR).filter((t) => (TYPE_INTRODUCED[t] ?? 1) <= gen);
}

// Régions = plages de numéros nationaux de chaque génération
export const REGIONS = [
  { slug: "kanto", name: "Kanto", gen: 1, start: 1, end: 151 },
  { slug: "johto", name: "Johto", gen: 2, start: 152, end: 251 },
  { slug: "hoenn", name: "Hoenn", gen: 3, start: 252, end: 386 },
  { slug: "sinnoh", name: "Sinnoh", gen: 4, start: 387, end: 493 },
  { slug: "unys", name: "Unys", gen: 5, start: 494, end: 649 },
  { slug: "kalos", name: "Kalos", gen: 6, start: 650, end: 721 },
  { slug: "alola", name: "Alola", gen: 7, start: 722, end: 809 },
  { slug: "galar", name: "Galar", gen: 8, start: 810, end: 905 },
  { slug: "paldea", name: "Paldea", gen: 9, start: 906, end: 1025 },
] as const;

export type Region = (typeof REGIONS)[number];

export function getRegion(slug: string | undefined): Region | undefined {
  return REGIONS.find((r) => r.slug === slug);
}

export const STAT_FR: Record<string, string> = {
  hp: "PV",
  attack: "Atk",
  defense: "Déf",
  "special-attack": "Atk Spé",
  "special-defense": "Déf Spé",
  speed: "Vitesse",
};

export const STAT_MAX: Record<string, number> = {
  hp: 255,
  attack: 190,
  defense: 230,
  "special-attack": 194,
  "special-defense": 230,
  speed: 200,
};

export const HABITAT_FR: Record<string, string> = {
  cave: "Grottes",
  forest: "Forêts",
  grassland: "Champs",
  mountain: "Montagnes",
  rare: "Rares",
  "rough-terrain": "Milieux hostiles",
  sea: "Mers",
  urban: "Urbains",
  "waters-edge": "Marécages",
};

export const COLOR_FR: Record<string, string> = {
  black: "Noir",
  blue: "Bleu",
  brown: "Marron",
  gray: "Gris",
  green: "Vert",
  pink: "Rose",
  purple: "Violet",
  red: "Rouge",
  white: "Blanc",
  yellow: "Jaune",
};

export const STAGE_FR: Record<number, string> = {
  1: "Forme de base",
  2: "1ère évolution",
  3: "2ème évolution",
};
