import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../api/movieApi';
import { isFavorite, addFavorite, removeFavorite } from '../utils/favorites';
import Loading from '../components/Loading';

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  const loadMovieDetails = async () => {
    try {
      setLoading(true);
      const data = await getMovieDetails(id);
      setMovie(data);
      setFavorite(isFavorite(data.id));
    } catch (error) {
      console.error('Error loading movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(movie.id);
      setFavorite(false);
    } else {
      addFavorite({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average
      });
      setFavorite(true);
    }
  };

  if (loading) return <Loading />;
  if (!movie) return <div className="container">Movie not found</div>;

  const posterUrl = movie.poster_path || 'https://via.placeholder.com/500x750?text=No+Poster';
  const backdropUrl = movie.backdrop_path;

  const director = movie.credits?.crew?.find(
    person => person.job === 'Director'
  );

  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const year = movie.release_date ? movie.release_date.toString().split('-')[0] : '';

  return (
    <div className="movie-details">
      {backdropUrl && (
        <div
          className="backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}
      
      <div className="container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="details-content">
          <div className="poster-section">
            <img src={posterUrl} alt={movie.title} className="poster" />
            <button
              className={`favorite-btn-large ${favorite ? 'active' : ''}`}
              onClick={handleFavoriteClick}
            >
              {favorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
            </button>
          </div>

          <div className="info-section">
            <h1 className="title">{movie.title}</h1>
            
            {movie.tagline && movie.tagline !== movie.overview && (
              <p className="tagline">"{movie.tagline}"</p>
            )}

            <div className="meta">
              {year && <span className="year">📅 {year}</span>}
              {movie.runtime > 0 && <span className="runtime">⏱️ {movie.runtime} min</span>}
              {movie.vote_average > 0 && (
                <span className="rating">⭐ {movie.vote_average?.toFixed(1)}/10</span>
              )}
              {movie.rated && movie.rated !== 'N/A' && (
                <span className="rated">🎬 {movie.rated}</span>
              )}
            </div>

            <div className="genres">
              {movie.genres?.map(genre => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="section">
              <h2>📖 Overview</h2>
              <p className="overview">{movie.overview}</p>
            </div>

            {/* Ratings & Votes */}
            <div className="section">
              <h2>📊 Ratings & Reviews</h2>
              <div className="ratings-grid">
                {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                  <div className="rating-item">
                    <span className="rating-label">IMDb Rating</span>
                    <span className="rating-value">⭐ {movie.imdbRating}/10</span>
                  </div>
                )}
                {movie.vote_count && movie.vote_count !== 'N/A' && (
                  <div className="rating-item">
                    <span className="rating-label">Total Votes</span>
                    <span className="rating-value">👥 {movie.vote_count}</span>
                  </div>
                )}
                {movie.metascore && movie.metascore !== 'N/A' && (
                  <div className="rating-item">
                    <span className="rating-label">Metascore</span>
                    <span className="rating-value">📈 {movie.metascore}/100</span>
                  </div>
                )}
              </div>
            </div>

            {/* Cast */}
            {cast.length > 0 && (
              <div className="section">
                <h2>🎭 Cast</h2>
                <div className="cast-list">
                  {cast.map((actor, index) => (
                    <div key={actor.id || index} className="cast-member">
                      <img
                        src={actor.profile_path}
                        alt={actor.name}
                        className="cast-photo"
                      />
                      <div className="cast-info">
                        <p className="cast-name">{actor.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Crew */}
            {movie.credits?.crew && movie.credits.crew.length > 0 && (
              <div className="section">
                <h2>🎬 Crew</h2>
                <div className="crew-grid">
                  {movie.credits.crew.slice(0, 6).map((person, index) => (
                    <div key={person.id || index} className="crew-member">
                      <p className="crew-name">{person.name}</p>
                      <p className="crew-job">{person.job}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Details */}
            <div className="section">
              <h2>🎥 Production Details</h2>
              <div className="details-grid">
                {movie.released && movie.released !== 'N/A' && (
                  <div className="detail-item">
                    <span className="detail-label">Release Date</span>
                    <span className="detail-value">{movie.released}</span>
                  </div>
                )}
                {movie.production_countries && movie.production_countries.length > 0 && (
                  <div className="detail-item">
                    <span className="detail-label">Country</span>
                    <span className="detail-value">
                      {movie.production_countries.map(c => c.name).join(', ')}
                    </span>
                  </div>
                )}
                {movie.spoken_languages && movie.spoken_languages.length > 0 && (
                  <div className="detail-item">
                    <span className="detail-label">Language</span>
                    <span className="detail-value">
                      {movie.spoken_languages.map(l => l.name).join(', ')}
                    </span>
                  </div>
                )}
                {movie.production_companies && movie.production_companies.length > 0 && (
                  <div className="detail-item">
                    <span className="detail-label">Production</span>
                    <span className="detail-value">
                      {movie.production_companies.map(c => c.name).join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Awards */}
            {movie.awards && movie.awards !== 'N/A' && (
              <div className="section">
                <h2>🏆 Awards & Nominations</h2>
                <p className="awards-text">{movie.awards}</p>
              </div>
            )}

            {/* Box Office */}
            {movie.boxOffice && movie.boxOffice !== 'N/A' && (
              <div className="section">
                <h2>💰 Box Office</h2>
                <div className="box-office-grid">
                  <div className="box-office-item">
                    <span className="box-office-label">Worldwide Gross</span>
                    <span className="box-office-value">{movie.boxOffice}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="section">
              <h2>ℹ️ Additional Information</h2>
              <div className="details-grid">
                {movie.type && movie.type !== 'N/A' && (
                  <div className="detail-item">
                    <span className="detail-label">Type</span>
                    <span className="detail-value">{movie.type}</span>
                  </div>
                )}
                {movie.dvd && movie.dvd !== 'N/A' && (
                  <div className="detail-item">
                    <span className="detail-label">DVD Release</span>
                    <span className="detail-value">{movie.dvd}</span>
                  </div>
                )}
                {movie.imdbID && (
                  <div className="detail-item">
                    <span className="detail-label">IMDb ID</span>
                    <span className="detail-value">
                      <a 
                        href={`https://www.imdb.com/title/${movie.imdbID}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="imdb-link"
                      >
                        {movie.imdbID} →
                      </a>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
