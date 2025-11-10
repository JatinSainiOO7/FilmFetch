import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import MovieGrid from '../components/MovieGrid';
import Loading from '../components/Loading';
// import FlowFieldBackground from '../components/FlowFieldBackground';
import { searchMovies, getPopularMovies, getMoviesByCategory } from '../api/movieApi';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadInitialMovies();
  }, []);

  const loadInitialMovies = async () => {
    try {
      setLoading(true);
      const data = await getPopularMovies(1);
      setMovies(data.results || []);
      setHasMore(data.hasMore !== false);
      setPage(1);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreMovies = useCallback(async () => {
    if (!hasMore || loading) return;

    try {
      const nextPage = page + 1;
      const data = await getPopularMovies(nextPage);
      
      if (data.results && data.results.length > 0) {
        setMovies(prev => [...prev, ...data.results]);
        setPage(nextPage);
        setHasMore(data.hasMore !== false);
      }
    } catch (error) {
      console.error('Error loading more movies:', error);
    }
  }, [page, hasMore, loading]);

  const [isFetching, setIsFetching] = useInfiniteScroll(loadMoreMovies);

  useEffect(() => {
    if (!isFetching) return;
    setIsFetching(false);
  }, [isFetching, setIsFetching]);

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      setSearchPerformed(true);
      setSelectedCategory(null);
      setHasMore(false);
      const data = await searchMovies(query);
      setMovies(data.results || []);
    } catch (error) {
      console.error('Error searching movies:', error);
      if (error.response?.status === 401) {
        alert('⚠️ API Key Error!\n\nPlease get a FREE OMDb API key from:\nhttp://www.omdbapi.com/apikey.aspx\n\nThen update the key in server/.env file.\n\nSee GET_API_KEY.md for detailed instructions.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = async (category) => {
    try {
      setLoading(true);
      setSearchPerformed(false);
      setSelectedCategory(category.id);
      setHasMore(false);
      const data = await getMoviesByCategory(category.id);
      setMovies(data.results || []);
    } catch (error) {
      console.error('Error loading category movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetToPopular = () => {
    setSearchPerformed(false);
    setSelectedCategory(null);
    setHasMore(true);
    loadInitialMovies();
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1 className="hero-title">Discover Your Next Favorite Movie</h1>
          <p className="hero-subtitle">
            Search millions of movies and get detailed information instantly
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="container">
        <CategoryFilter 
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />

        {(searchPerformed || selectedCategory) && (
          <button 
            className="reset-button" 
            onClick={handleResetToPopular}
          >
            ← Back to Popular Movies
          </button>
        )}

        {loading && movies.length === 0 && <Loading />}
        
        {movies.length > 0 && (
          <MovieGrid 
            movies={movies} 
            title={
              searchPerformed 
                ? "Search Results" 
                : selectedCategory 
                  ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Movies`
                  : "Popular Movies"
            }
          />
        )}

        {!loading && movies.length === 0 && searchPerformed && (
          <div className="no-results">
            <p>No movies found. Try a different search term.</p>
          </div>
        )}

        {isFetching && hasMore && !searchPerformed && !selectedCategory && (
          <div className="loading-more">
            <div className="spinner"></div>
            <p>Loading more movies...</p>
          </div>
        )}

        {!hasMore && !searchPerformed && !selectedCategory && movies.length > 0 && (
          <div className="end-message">
            <p>🎬 You've reached the end! Scroll up to see more.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
