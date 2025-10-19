import Link from 'next/link';
import MoviesGrid from './components/MoviesGrid';
import ErrorMessage from './components/ErrorMessage';
import { getPopularMovies } from './services/omdb';
import { Movie } from './types';

// Esta página usa SSR (Server Side Rendering)
// Los datos se obtienen en el servidor antes de enviar la página al cliente
export default async function MoviesPage() {
  let movies: Movie[] = [];
  let error: string | null = null;

  try {
    // Fetch de datos en el servidor usando async/await
    const response = await getPopularMovies(1);
    movies = response.results;
  } catch (err) {
    error = 'Error al cargar las películas populares';
    console.error('Error fetching movies:', err);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header limpio */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-xl">
                🎬
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Películas Populares
                </h1>
                <p className="text-gray-600 text-sm">Descubre las películas más populares del momento</p>
              </div>
            </div>
            <Link
              href="/movies/search"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white font-medium transition-colors"
            >
              Buscar Películas
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error ? (
          <ErrorMessage message={error} />
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Películas Más Populares
              </h2>
              <p className="text-gray-600">
                Descubre las películas más populares del momento
              </p>
            </div>

            <MoviesGrid movies={movies} />

            {movies.length === 0 && !error && (
              <div className="text-center py-20">
                <div className="bg-white rounded-lg p-12 max-w-md mx-auto shadow-md border border-gray-200">
                  <div className="text-4xl mb-4">🎬</div>
                  <p className="text-gray-600">No se encontraron películas</p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer limpio */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-sm">
                🎬
              </div>
              <span className="text-gray-900 font-medium">Películas Populares</span>
            </div>
            <p className="text-gray-500 text-sm">
              Datos proporcionados por <span className="text-blue-600">OMDB API</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}