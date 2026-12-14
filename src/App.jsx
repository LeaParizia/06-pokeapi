import FormularioBusqueda from "./components/FormularioBusqueda";
import PokemonCard from "./components/PokemonCard";
import pokeapiLogo from './assets/pokeapi.png'

function App() {
  return (
    <div className="bg-slate-900 min-h-screen py-11 px-4">
      <header className="flex flex-col items-center text-center">
        <img src={pokeapiLogo} alt="pokeapi logo" className="w-44 m-4"/>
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
