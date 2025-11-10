import { useState, useEffect } from 'react';
import MovieGrid from '../components/MovieGrid';
import { getFavorites } from '../utils/favorites';

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadFavorites();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const loadFavorites = () => {
    setFavorites(getFavorites());
  };

  return (
    <div className="favorites-page">
      <div className="container">
        <h1 className="page-title">My Favorite Movies</h1>
        
        {favorites.length > 0 ? (
          <MovieGrid movies={favorites} />
        ) : (
          <div className="empty-state">
            <p className="empty-icon">💔</p>
            <p className="empty-text">No favorite movies yet.</p>
            <p className="empty-subtext">
              Start adding movies to your favorites by clicking the heart icon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;
