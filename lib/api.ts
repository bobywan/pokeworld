import { COLOR_FR, HABITAT_FR, type Region, STAT_FR, TYPE_INTRODUCED } from "@/lib/constants";
import type { PokemonData, RawPokemon, RawSpecies } from "@/types/pokemon";

const BASE = "https://pokeapi.co/api/v2";

async function fetchPokemon(id: number): Promise<RawPokemon> {
  const res = await fetch(`${BASE}/pokemon/${id}`, { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status} pour le Pokémon #${id}`);
  return res.json();
}

async function fetchSpecies(id: number): Promise<RawSpecies> {
  const res = await fetch(`${BASE}/pokemon-species/${id}`, { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status} pour l'espèce #${id}`);
  return res.json();
}

function getIdFromUrl(url: string): number {
  const parts = url.split("/");
  return parseInt(parts[parts.length - 2] ?? "0", 10);
}

function getFrName(species: RawSpecies): string {
  const fr = species.names.find((n) => n.language.name === "fr");
  return fr?.name ?? species.names[0]?.name ?? "";
}

// Remonte la chaîne d'évolution jusqu'à la base, même si le parent est dans une autre région
async function getEvolutionStage(species: RawSpecies): Promise<1 | 2 | 3> {
  let stage = 1;
  let current = species;
  while (current.evolves_from_species) {
    stage++;
    current = await fetchSpecies(getIdFromUrl(current.evolves_from_species.url));
  }
  return stage as 1 | 2 | 3;
}

// Avant la génération 6, les types étaient ceux de `past_types` (ex. Togetic : Normal/Vol, puis Fée/Vol)
function typesForRegion(p: RawPokemon, gen: number): string[] {
  const sorted = (types: { slot: number; type: { name: string } }[]) =>
    types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name);
  const past = p.past_types.find((e) => e.generation.name === "generation-v");
  const types = gen < 6 && past ? sorted(past.types) : sorted(p.types);
  // Un type introduit après la génération de la région est retiré (ex. Fée hors génération 6+)
  return types.filter((t) => (TYPE_INTRODUCED[t] ?? 1) <= gen);
}

export async function fetchRegionPokemon(region: Region): Promise<PokemonData[]> {
  const ids = Array.from({ length: region.end - region.start + 1 }, (_, i) => region.start + i);

  const BATCH = 20;
  const pokemonResults: RawPokemon[] = [];
  const speciesResults: RawSpecies[] = [];

  for (let i = 0; i < ids.length; i += BATCH) {
    const batch = ids.slice(i, i + BATCH);
    const [pBatch, sBatch] = await Promise.all([
      Promise.all(batch.map(fetchPokemon)),
      Promise.all(batch.map(fetchSpecies)),
    ]);
    pokemonResults.push(...pBatch);
    speciesResults.push(...sBatch);
  }

  return Promise.all(
    pokemonResults.map(async (p, i) => {
      const species = speciesResults[i];
      if (!species) throw new Error(`Espèce manquante pour le Pokémon #${p.id}`);

      const types = typesForRegion(p, region.gen);

      return {
        id: p.id,
        name: getFrName(species),
        frName: getFrName(species),
        height: p.height,
        weight: p.weight,
        // Un Pokémon qui n'avait que le type Fée était Normal avant la génération 6
        types: types.length > 0 ? types : ["normal"],
        stats: p.stats.map((s) => ({
          name: STAT_FR[s.stat.name] ?? s.stat.name,
          rawName: s.stat.name,
          value: s.base_stat,
        })),
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`,
        habitat: species.habitat
          ? (HABITAT_FR[species.habitat.name] ?? species.habitat.name)
          : null,
        color: COLOR_FR[species.color.name] ?? species.color.name,
        stage: await getEvolutionStage(species),
      };
    }),
  );
}
