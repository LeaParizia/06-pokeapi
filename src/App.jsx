import FormularioBusqueda from "./components/FormularioBusqueda";
import PokemonCard from "./components/PokemonCard";
import pokeapiLogo from './assets/pokeapi.png'

function App() {
  return (
    <div className="bg-slate-800 min-h-screen py-11 px">
      <header>
        <img src={pokeapiLogo} alt="pokeapi logo" />
        <h1 className="text-red-600 text-4xl font-black trackin-tight">Pokedex React + Tailwindcss</h1>
        <p className="text-slate-300 mt-2">Busca tu pokemon favorito usando PokeApi</p>
      </header>
      <main className="max-w-4xl mx-auto mt-6">
        <FormularioBusqueda></FormularioBusqueda>
        <PokemonCard></PokemonCard>
      </main>
    </div>
  );
}

export default App;
