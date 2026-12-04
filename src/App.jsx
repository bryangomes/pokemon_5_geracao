import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function buscarPokemons() {
      try {
        const resposta = await api.get("/pokemon?limit=156&offset=493");

        const detalhes = await Promise.all(
          resposta.data.results.map(async (pokemon) => {
            const resultado = await api.get(pokemon.url);
            return resultado.data;
          })
        );

        setPokemons(detalhes);
      } catch (error) {
        console.error(error);
        setErro("Erro ao carregar os Pokémon.");
      } finally {
        setCarregando(false);
      }
    }

    buscarPokemons();
  }, []);

  return (
    <div className="container py-5">
      <header className="text-center mb-5">
        <h1>Pokémon - Quinta Geração</h1>
        <p>Conheça os 156 Pokémon da região de Unova!</p>
      </header>

      {carregando && (
        <h3 className="text-center">Carregando Pokémon...</h3>
      )}

      {erro && (
        <p className="text-center text-danger">{erro}</p>
      )}

      {!carregando && !erro && (
        <div className="row">
          {pokemons.map((pokemon) => (
            <div
              className="col-6 col-md-4 col-lg-3 mb-4"
              key={pokemon.id}
            >
              <div className="card h-100 text-center shadow">
                <img
                  src={
                    pokemon.sprites.other["official-artwork"].front_default ||
                    pokemon.sprites.front_default
                  }
                  alt={pokemon.name}
                  className="card-img-top"
                />

                <div className="card-body">
                  <h5 className="text-capitalize">
                    {pokemon.name}
                  </h5>

                  <p>Número: #{pokemon.id}</p>

                  <p>
                    Tipo:{" "}
                    {pokemon.types
                      .map((tipo) => tipo.type.name)
                      .join(", ")}
                  </p>

                  <p>Altura: {pokemon.height / 10} m</p>

                  <p>Peso: {pokemon.weight / 10} kg</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;