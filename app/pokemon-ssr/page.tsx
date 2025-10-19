import axios from 'axios'

interface Pokemon {
  name: string
  sprites: {
    front_default: string
  }
  types: Array<{
    type: {
      name: string
    }
  }>
}

async function getPokemon(): Promise<Pokemon> {
  const randomId = Math.floor(Math.random() * 150) + 1
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  return response.data;
}

export default async function PokemonSSR() {
  const pokemon = await getPokemon()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-green-600 text-center py-4 px-6 rounded-t-lg">
          <h1 className="text-2xl font-bold text-white">⚡ Pokémon SSR</h1>
          <p className="text-green-100 text-sm mt-1">Server-Side Rendering</p>
        </div>
        
        <div className="bg-white rounded-b-lg shadow-md p-8 border border-gray-200 border-t-0">
          <div className="text-center">
            <img 
              src={pokemon.sprites.front_default} 
              alt={pokemon.name}
              className="w-40 h-40 mx-auto"
            />
            <h2 className="text-gray-900 text-3xl font-bold capitalize mt-4">{pokemon.name}</h2>
            <div className="flex gap-2 justify-center mt-4">
              {pokemon.types.map((type) => (
                <span 
                  key={type.type.name}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium text-sm"
                >
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              💡 <strong>SSR:</strong> Los datos se obtienen en el servidor antes de enviar el HTML.
              ¡Ve el código fuente de la página para ver el contenido ya renderizado!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

