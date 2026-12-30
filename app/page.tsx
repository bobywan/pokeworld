import { PokedexClient } from "@/components/PokedexClient";
import { fetchRegionPokemon } from "@/lib/api";
import { getRegion, REGIONS } from "@/lib/constants";

type Props = {
  searchParams: Promise<{ region?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const { region: slug } = await searchParams;
  const region = getRegion(slug) ?? REGIONS[0];
  const pokemon = await fetchRegionPokemon(region);
  return <PokedexClient key={region.slug} pokemon={pokemon} region={region} />;
}
