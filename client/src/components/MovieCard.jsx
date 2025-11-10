import { Link } from 'react-router-dom';
import { isFavorite, addFavorite, removeFavorite } from '../utils/favorites';
import { useState } from 'react';

function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(isFavorite(movie.id));
  const posterUrl = movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Poster';

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(movie.id);
      setFavorite(false);
    } else {
      addFavorite(movie);
      setFavorite(true);
    }
  };

  // Extract year from release_date (could be "2010" or "2010-01-01")
  const year = movie.release_date ? movie.release_date.toString().split('-')[0] : '';

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-poster">
        <img src={posterUrl} alt={movie.title} />
        <button
          className={`favorite-btn ${favorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
        >
          {favorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div className="movie-card-meta">
          {year && <span className="year">{year}</span>}
          {movie.vote_average > 0 && (
            <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
