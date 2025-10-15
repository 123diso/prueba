import type { pokemon } from "../types/pokemon";

type Props = { pokemon: pokemon };

const PokemonCard = ({ pokemon }: Props) => (
  <>
    <h3>
      {pokemon.id} {pokemon.name}
    </h3>
    <p>{pokemon.url}</p>
  </>
);

export default PokemonCard;
