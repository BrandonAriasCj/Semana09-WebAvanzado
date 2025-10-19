import { Movie } from '../types';
import { getImageUrl } from '../services/omdb';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const formatDate = (year: string) => {
    return year;
  };

  const formatRating = (rating: number) => {
    return rating.toFixed(1);
  };

  return (
    <div 
      className="bg-white rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all group border border-gray-200"
      onClick={() => onClick(movie)}
    >
      <div className="relative overflow-hidden">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-80 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder-movie.svg';
          }}
        />
        
        {/* Rating badge */}
        {movie.vote_average > 0 && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-gray-900 text-sm font-medium">
            {formatRating(movie.vote_average)}
          </div>
        )}

        {/* Year badge */}
        <div className="absolute top-3 left-3 bg-blue-600 px-2 py-1 rounded-md text-white text-xs font-medium">
          {formatDate(movie.year)}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-900">
          {movie.title}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-3">
          {movie.overview}
        </p>

        <div className="mt-3 text-blue-600 text-sm font-medium">
          Ver detalles →
        </div>
      </div>
    </div>
  );
}