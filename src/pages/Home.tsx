import useUsers from "../hooks/pokeapi";
import CardList from "../components/CardList";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const { pokemons, loading, error, searchById } = useUsers();

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <SearchBar onSearch={searchById} />
      <CardList pokemons={pokemons} />;
    </>
  );
};

export default Home;
