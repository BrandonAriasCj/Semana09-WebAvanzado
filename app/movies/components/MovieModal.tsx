'use client';

import { useEffect, useState } from 'react';
import { MovieDetails } from '../types';
import { getMovieDetails, getImageUrl } from '../services/omdb';

interface MovieModalProps {
  movieId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieModal({ movieId, isOpen, onClose }: MovieModalProps) {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (movieId && isOpen) {
      fetchMovieDetails();
    }
  }, [movieId, isOpen]);

  const fetchMovieDetails = async () => {
    if (!movieId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const details = await getMovieDetails(movieId);
      setMovie(details);
    } catch (err) {
      setError('Error al cargar los detalles de la película');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        {loading && (
          <div className="flex items-center justify-center p-20">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando detalles...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-6">
              ⚠️
            </div>
            <p className="text-red-600 mb-6">{error}</p>
            <button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-white font-medium transition-colors"
            >
              Cerrar
            </button>
          </div>
        )}

        {movie && (
          <div className="relative">
            {/* Header simple */}
            <div className="flex justify-between items-start p-6 border-b border-gray-200">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {movie.Title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{movie.Year}</span>
                  <span>{movie.Runtime}</span>
                  <span>{movie.Rated}</span>
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-medium">
                      {movie.imdbRating}/10
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Contenido principal - Layout más simple */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Poster */}
                <div className="md:col-span-1">
                  <img
                    src={getImageUrl(movie.Poster)}
                    alt={movie.Title}
                    className="w-full max-w-sm mx-auto rounded-lg shadow-sm"
                  />
                </div>

                {/* Información principal */}
                <div className="md:col-span-2 space-y-4">
                  {/* Sinopsis */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Sinopsis</h3>
                    <p className="text-gray-600 leading-relaxed">{movie.Plot}</p>
                  </div>

                  {/* Géneros */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Géneros</h3>
                    <div className="flex flex-wrap gap-2">
                      {movie.Genre.split(', ').map((genre, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 px-3 py-1 rounded-full text-gray-700 text-sm"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Información básica */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Director</h4>
                      <p className="text-gray-600 text-sm">{movie.Director}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Actores</h4>
                      <p className="text-gray-600 text-sm">{movie.Actors}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Estreno</h4>
                      <p className="text-gray-600 text-sm">{movie.Released}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">País</h4>
                      <p className="text-gray-600 text-sm">{movie.Country}</p>
                    </div>
                  </div>

                  {/* Premios (solo si existen) */}
                  {movie.Awards && movie.Awards !== 'N/A' && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Premios</h4>
                      <p className="text-gray-600 text-sm">{movie.Awards}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}