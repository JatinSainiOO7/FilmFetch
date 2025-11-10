import { useState, useEffect, useRef } from 'react';
import { searchMovies } from '../api/movieApi';
import { suggestCorrection, popularMovies } from '../utils/fuzzySearch';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [correctedQuery, setCorrectedQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length > 2) {
        setLoading(true);
        try {
          // Try to correct the query
          const corrected = suggestCorrection(query);
          setCorrectedQuery(corrected !== query ? corrected : '');
          
          // Search with corrected query if different
          const searchQuery = corrected;
          const data = await searchMovies(searchQuery);
          
          if (data.results && data.results.length > 0) {
            setSuggestions(data.results.slice(0, 5));
          } else {
            // If no results, show popular movies
            setSuggestions([]);
          }
          setShowSuggestions(true);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
          setSuggestions([]);
        } finally {
          setLoading(false);
        }
      } else if (query.length === 0) {
        // Show popular movies when input is empty and focused
        setSuggestions([]);
        setShowSuggestions(false);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
        setCorrectedQuery('');
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      const searchQuery = correctedQuery || query;
      onSearch(searchQuery);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (movie) => {
    setQuery(movie.title);
    onSearch(movie.title);
    setShowSuggestions(false);
    setCorrectedQuery('');
  };

  const handleCorrectionClick = () => {
    setQuery(correctedQuery);
    onSearch(correctedQuery);
    setShowSuggestions(false);
    setCorrectedQuery('');
  };

  const handleInputFocus = () => {
    if (query.length === 0) {
      // Show popular suggestions when empty
      setShowSuggestions(false);
    } else if (query.length > 2 && suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  return (
    <div className="search-bar-wrapper" ref={searchRef}>
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search for movies... (Try: incption, avtar, titnic)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
        />
        <button type="submit" className="search-button">
          🔍 Search
        </button>
      </form>

      {correctedQuery && query.length > 2 && (
        <div className="search-correction">
          <span className="correction-text">Did you mean:</span>
          <button className="correction-suggestion" onClick={handleCorrectionClick}>
            {correctedQuery}
          </button>
        </div>
      )}

      {showSuggestions && suggestions.length > 0 && (
        <div className="search-suggestions">
          {correctedQuery && (
            <div className="suggestion-header">
              Showing results for: <strong>{correctedQuery}</strong>
            </div>
          )}
          {suggestions.map((movie) => (
            <div
              key={movie.id}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(movie)}
            >
              <div className="suggestion-poster">
                {movie.poster_path ? (
                  <img src={movie.poster_path} alt={movie.title} />
                ) : (
                  <div className="suggestion-placeholder">🎬</div>
                )}
              </div>
              <div className="suggestion-info">
                <div className="suggestion-title">{movie.title}</div>
                <div className="suggestion-year">{movie.release_date}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showSuggestions && suggestions.length === 0 && !loading && query.length > 2 && (
        <div className="search-no-results">
          <p>No movies found for "{query}"</p>
          {correctedQuery && (
            <button className="try-correction" onClick={handleCorrectionClick}>
              Try "{correctedQuery}" instead
            </button>
          )}
        </div>
      )}

      {loading && query.length > 2 && (
        <div className="search-loading">
          <span className="loading-spinner">🔍</span>
          Searching...
        </div>
      )}
    </div>
  );
}

export default SearchBar;
