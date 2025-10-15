import { useState, useEffect } from "react";
import type { pokemon } from "../types/pokemon";
const useUsers = () => {
  const [pokemons, setPokemons] = useState<pokemon[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<boolean>(true);

  const searchById = (id: number) => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) =>
        setPokemons([{ id: data.id, name: data.name, url: data.url }])
      )
      .catch(() => setError("No encontrado"));
  };

  useEffect(() => {
    const getUsers = async () => {
      try {
        const datos = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
          .then((res) => res.json())

          .then((d: { results: { name: string; url: string }[] }) =>
            d.results.map(({ name, url }) => {
              const id = Number(url.split("/").filter(Boolean).pop());
              return { id, name, url } as pokemon;
            })
          );
        setPokemons(datos);
      } catch (error) {
        setError(String(error));
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);

  return { pokemons, error, loading, searchById };
};

export default useUsers;
