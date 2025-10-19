'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { searchMovies } from '../services/omdb';
import { Movie } from '../types';

// Esta página usa CSR (Client Side Rendering) con 'use client'
// Permite interactividad en tiempo real sin recargar la página
export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchParams = useSearchParams();

  // useEffect para manejar el movieId de la URL (cuando vienen de la página principal)
  useEffect(() => {
    const movieId = searchParams.get('movieId');
    if (movieId) {
      setSelectedMovieId(movieId);
      setIsModalOpen(true);
    }
  }, [searchParams]);

  // useEffect para búsqueda automática con debounce
  useEffect(() => {
    if (query.trim().length < 2) {
      setMovies([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      handleSearch();
    }, 500); // Debounce de 500ms

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSearch = async () => {
    if (query.trim().length < 2) return;

    setLoading(true);
    setError(null);

    try {
      const response = await searchMovies(query.trim());
      setMovies(response.results);
    } catch (err) {
      setError('Error al buscar películas');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovieId(movie.imdbID);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovieId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header limpio */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link
              href="/movies"
              className="flex items-center space-x-3 hover:text-blue-600 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl">
                🔍
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Buscar Películas
                </h1>
                <p className="text-gray-600 text-sm">Encuentra cualquier película</p>
              </div>
            </Link>
            <Link
              href="/movies"
              className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md text-gray-700 font-medium transition-colors"
            >
              ← Volver a Populares
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Barra de búsqueda */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1">
                <input
                  type="text"
                  placeholder="Buscar películas... (mínimo 2 caracteres)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-12 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-md"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
                {loading && (
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div>
          {error && (
            <div className="text-center py-12">
              <div className="bg-white rounded-lg p-8 max-w-md mx-auto shadow-md border border-gray-200">
                <div className="text-4xl mb-4">❌</div>
                <p className="text-red-600 font-medium">{error}</p>
              </div>
            </div>
          )}

          {query.trim().length > 0 && query.trim().length < 2 && (
            <div className="text-center py-12">
              <div className="bg-white rounded-lg p-8 max-w-md mx-auto shadow-md border border-gray-200">
                <div className="text-4xl mb-4">✏️</div>
                <p className="text-gray-600">Escribe al menos 2 caracteres para buscar</p>
              </div>
            </div>
          )}

          {query.trim().length >= 2 && movies.length === 0 && !loading && !error && (
            <div className="text-center py-12">
              <div className="bg-white rounded-lg p-8 max-w-md mx-auto shadow-md border border-gray-200">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron resultados</h3>
                <p className="text-gray-600">No hay películas para "<span className="text-blue-600 font-medium">{query}</span>"</p>
              </div>
            </div>
          )}

          {movies.length > 0 && (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Resultados para "{query}"
                </h2>
                <p className="text-gray-600">
                  {movies.length} película{movies.length !== 1 ? 's' : ''} encontrada{movies.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={handleMovieClick}
                  />
                ))}
              </div>
            </>
          )}

          {query.trim().length === 0 && (
            <div className="text-center py-20">
              <div className="bg-white rounded-lg p-12 max-w-lg mx-auto shadow-md border border-gray-200">
                <div className="text-6xl mb-6">🎬</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Busca tu película favorita
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Escribe el nombre de una película en el buscador de arriba y descubre información detallada
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal de detalles */}
      <MovieModal
        movieId={selectedMovieId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}