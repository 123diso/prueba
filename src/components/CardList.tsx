import PokemonCard from "./PokemonCard";
import type { pokemon } from "../types/pokemon";

const CardList = ({ pokemons }: { pokemons: pokemon[] }) => (
  <>
    {pokemons.map((p) => (
      <PokemonCard key={p.id} pokemon={p} />
    ))}
  </>
);

export default CardList;
