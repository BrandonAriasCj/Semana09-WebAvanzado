'use client'

import { useState, useEffect } from 'react'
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

export default function PokemonCSR() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPokemon = async () => {
      const randomId = Math.floor(Math.random() * 150) + 1
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
      setPokemon(response.data)
      setLoading(false)
    }
    fetchPokemon()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-blue-600 text-center py-4 px-6 rounded-t-lg">
          <h1 className="text-2xl font-bold text-white">🎮 Pokémon CSR</h1>
          <p className="text-blue-100 text-sm mt-1">Client-Side Rendering</p>
        </div>
        
        <div className="bg-white rounded-b-lg shadow-md p-8 border border-gray-200 border-t-0">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Cargando Pokémon...</p>
            </div>
          ) : pokemon ? (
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
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium text-sm"
                  >
                    {type.type.name}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              💡 <strong>CSR:</strong> Los datos se cargan en el navegador después de que la página se renderiza.
              ¡Mira el Network tab para ver la petición!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

