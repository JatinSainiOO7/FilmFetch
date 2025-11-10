import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const OMDB_API_KEY = process.env.OMDB_API_KEY || '28a2913d'; // Free public key
const OMDB_BASE_URL = 'http://www.omdbapi.com';

app.use(cors());
app.use(express.json());

// Search movies
app.get('/api/search', async (req, res) => {
  try {
    const { query } = req.query;
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        s: query,
        type: 'movie'
      }
    });
    
    if (response.data.Response === 'True') {
      // Transform OMDb format to match our frontend expectations
      const results = response.data.Search.map(movie => ({
        id: movie.imdbID,
        title: movie.Title,
        release_date: movie.Year,
        poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
        vote_average: 0 // Will be fetched in details
      }));
      
      res.json({ results });
    } else {
      res.json({ results: [], message: response.data.Error });
    }
  } catch (error) {
    console.error('Search error:', error.message);
    if (error.response?.status === 401) {
      console.error('⚠️  INVALID API KEY! Please get a free key from http://www.omdbapi.com/apikey.aspx');
      res.status(401).json({ 
        error: 'Invalid API key. Please get a free key from http://www.omdbapi.com/apikey.aspx and update server/.env file' 
      });
    } else {
      res.status(500).json({ error: 'Failed to search movies' });
    }
  }
});

// Get movie details
app.get('/api/movie/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        i: id,
        plot: 'full'
      }
    });
    
    if (response.data.Response === 'True') {
      const movie = response.data;
      
      // Get cast images from UI Avatars API (generates avatars from names)
      const castWithImages = movie.Actors !== 'N/A' 
        ? movie.Actors.split(', ').map((name, index) => {
            // Generate a consistent avatar for each actor
            const initials = name.split(' ').map(n => n[0]).join('');
            const colors = ['3b82f6', 'ef4444', '10b981', 'f59e0b', '8b5cf6', 'ec4899', '06b6d4', 'f97316'];
            const color = colors[index % colors.length];
            
            return {
              id: index,
              name,
              character: '', // OMDb doesn't provide character names
              profile_path: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=300&background=${color}&color=fff&bold=true`
            };
          })
        : [];
      
      // Transform OMDb format to match our frontend expectations
      const transformedMovie = {
        id: movie.imdbID,
        title: movie.Title,
        release_date: movie.Year,
        runtime: parseInt(movie.Runtime) || 0,
        vote_average: parseFloat(movie.imdbRating) || 0,
        vote_count: movie.imdbVotes !== 'N/A' ? movie.imdbVotes : '0',
        overview: movie.Plot !== 'N/A' ? movie.Plot : 'No description available.',
        poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
        backdrop_path: null,
        tagline: movie.Plot !== 'N/A' ? movie.Plot.split('.')[0] + '.' : '',
        
        // Genres
        genres: movie.Genre !== 'N/A' ? movie.Genre.split(', ').map((name, index) => ({
          id: index,
          name
        })) : [],
        
        // Production details
        production_companies: movie.Production !== 'N/A' ? [{
          name: movie.Production
        }] : [],
        production_countries: movie.Country !== 'N/A' ? movie.Country.split(', ').map(country => ({
          name: country
        })) : [],
        spoken_languages: movie.Language !== 'N/A' ? movie.Language.split(', ').map(lang => ({
          name: lang
        })) : [],
        
        // Credits
        credits: {
          crew: [
            ...(movie.Director !== 'N/A' ? movie.Director.split(', ').map((name, index) => ({
              id: `director-${index}`,
              name,
              job: 'Director',
              department: 'Directing'
            })) : []),
            ...(movie.Writer !== 'N/A' ? movie.Writer.split(', ').map((name, index) => ({
              id: `writer-${index}`,
              name,
              job: 'Writer',
              department: 'Writing'
            })) : [])
          ],
          cast: castWithImages
        },
        
        // Additional details
        imdbRating: movie.imdbRating,
        imdbVotes: movie.imdbVotes,
        imdbID: movie.imdbID,
        boxOffice: movie.BoxOffice,
        budget: movie.BoxOffice, // OMDb doesn't provide budget
        revenue: movie.BoxOffice,
        awards: movie.Awards,
        rated: movie.Rated,
        released: movie.Released,
        dvd: movie.DVD,
        metascore: movie.Metascore,
        type: movie.Type,
        website: movie.Website,
        response: movie.Response
      };
      
      res.json(transformedMovie);
    } else {
      res.status(404).json({ error: 'Movie not found' });
    }
  } catch (error) {
    console.error('Details error:', error.message);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
});

// Get trending/popular movies (using predefined popular movie IDs)
app.get('/api/trending', async (req, res) => {
  try {
    // Popular movie titles to search for
    const popularMovies = [
      'Inception', 'The Dark Knight', 'Interstellar', 'The Matrix',
      'Pulp Fiction', 'Fight Club', 'Forrest Gump', 'The Godfather',
      'The Shawshank Redemption', 'Gladiator', 'Avatar', 'Titanic'
    ];
    
    const moviePromises = popularMovies.map(async (title) => {
      try {
        const response = await axios.get(OMDB_BASE_URL, {
          params: {
            apikey: OMDB_API_KEY,
            t: title
          }
        });
        
        if (response.data.Response === 'True') {
          const movie = response.data;
          return {
            id: movie.imdbID,
            title: movie.Title,
            release_date: movie.Year,
            poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
            vote_average: parseFloat(movie.imdbRating) || 0
          };
        }
        return null;
      } catch (error) {
        return null;
      }
    });
    
    const movies = await Promise.all(moviePromises);
    const results = movies.filter(movie => movie !== null);
    
    res.json({ results });
  } catch (error) {
    console.error('Trending error:', error.message);
    res.status(500).json({ error: 'Failed to fetch trending movies' });
  }
});

// Get movies by category
app.get('/api/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    
    // Category-specific movie searches
    const categoryMovies = {
      action: ['Die Hard', 'Mad Max', 'John Wick', 'Terminator', 'Rambo', 'Mission Impossible'],
      comedy: ['The Hangover', 'Superbad', 'Bridesmaids', 'Anchorman', 'Step Brothers', 'Dumb and Dumber'],
      drama: ['The Shawshank Redemption', 'Forrest Gump', 'The Godfather', 'Schindler\'s List', 'Good Will Hunting', 'A Beautiful Mind'],
      horror: ['The Shining', 'Get Out', 'A Quiet Place', 'The Conjuring', 'Halloween', 'Scream'],
      romance: ['Titanic', 'The Notebook', 'La La Land', 'Pride and Prejudice', 'Eternal Sunshine', 'Before Sunrise'],
      'sci-fi': ['Inception', 'Interstellar', 'The Matrix', 'Blade Runner', 'Star Wars', 'Avatar'],
      thriller: ['Se7en', 'Gone Girl', 'Shutter Island', 'Prisoners', 'Zodiac', 'The Silence of the Lambs'],
      animation: ['Toy Story', 'Finding Nemo', 'The Lion King', 'Spirited Away', 'Up', 'Inside Out'],
      adventure: ['Indiana Jones', 'Jurassic Park', 'Pirates of the Caribbean', 'The Lord of the Rings', 'Jumanji', 'The Mummy'],
      fantasy: ['Harry Potter', 'The Lord of the Rings', 'The Hobbit', 'Pan\'s Labyrinth', 'Stardust', 'The Chronicles of Narnia']
    };
    
    const movieTitles = categoryMovies[category] || categoryMovies.action;
    
    const moviePromises = movieTitles.map(async (title) => {
      try {
        const response = await axios.get(OMDB_BASE_URL, {
          params: {
            apikey: OMDB_API_KEY,
            t: title
          }
        });
        
        if (response.data.Response === 'True') {
          const movie = response.data;
          return {
            id: movie.imdbID,
            title: movie.Title,
            release_date: movie.Year,
            poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
            vote_average: parseFloat(movie.imdbRating) || 0
          };
        }
        return null;
      } catch (error) {
        return null;
      }
    });
    
    const movies = await Promise.all(moviePromises);
    const results = movies.filter(movie => movie !== null);
    
    res.json({ results, category });
  } catch (error) {
    console.error('Category error:', error.message);
    res.status(500).json({ error: 'Failed to fetch category movies' });
  }
});

app.listen(PORT, () => {
  console.log(`\n🎬 Movie Search Server`);
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🔑 Using OMDb API key: ${OMDB_API_KEY}`);
  console.log(`\n⚠️  If you see 401 errors, you need a valid API key!`);
  console.log(`📝 Get a FREE key at: http://www.omdbapi.com/apikey.aspx`);
  console.log(`📄 See GET_API_KEY.md for instructions\n`);
});


// Get popular/endless movies
app.get('/api/popular', async (req, res) => {
  try {
    const { page = 1 } = req.query;
    
    // Large list of popular movies for endless scrolling
    const popularMovieTitles = [
      // Page 1
      'Inception', 'The Dark Knight', 'Interstellar', 'The Matrix', 'Avatar', 'Titanic',
      // Page 2
      'The Godfather', 'Pulp Fiction', 'Forrest Gump', 'The Shawshank Redemption', 'Fight Club', 'Gladiator',
      // Page 3
      'The Lord of the Rings', 'Star Wars', 'Jurassic Park', 'Harry Potter', 'Spider-Man', 'Iron Man',
      // Page 4
      'The Avengers', 'Toy Story', 'Finding Nemo', 'The Lion King', 'Frozen', 'Moana',
      // Page 5
      'Black Panther', 'Wonder Woman', 'Aquaman', 'Shazam', 'Joker', 'Deadpool',
      // Page 6
      'Logan', 'Thor', 'Captain America', 'Guardians of the Galaxy', 'Ant-Man', 'Doctor Strange',
      // Page 7
      'The Incredibles', 'Up', 'Wall-E', 'Ratatouille', 'Coco', 'Inside Out',
      // Page 8
      'Zootopia', 'Big Hero 6', 'Wreck-It Ralph', 'Tangled', 'Brave', 'Monsters Inc',
      // Page 9
      'Cars', 'A Bug\'s Life', 'The Good Dinosaur', 'Onward', 'Soul', 'Luca',
      // Page 10
      'Turning Red', 'Encanto', 'Raya', 'Mulan', 'Aladdin', 'Beauty and the Beast',
      // Page 11
      'The Little Mermaid', 'Pocahontas', 'Hercules', 'Tarzan', 'Atlantis', 'Treasure Planet',
      // Page 12
      'Brother Bear', 'Home on the Range', 'Chicken Little', 'Meet the Robinsons', 'Bolt', 'Tangled',
      // Page 13
      'The Terminator', 'Aliens', 'Predator', 'RoboCop', 'Total Recall', 'Blade Runner',
      // Page 14
      'Mad Max', 'Die Hard', 'Lethal Weapon', 'The Fifth Element', 'The Mummy', 'Indiana Jones',
      // Page 15
      'Back to the Future', 'Ghostbusters', 'Gremlins', 'The Goonies', 'E.T.', 'Jaws',
      // Page 16
      'Rocky', 'Rambo', 'Commando', 'Predator', 'The Running Man', 'Conan',
      // Page 17
      'Scarface', 'Goodfellas', 'Casino', 'Heat', 'Collateral', 'Miami Vice',
      // Page 18
      'Training Day', 'The Departed', 'Infernal Affairs', 'City of God', 'Elite Squad', 'Tropa de Elite',
      // Page 19
      'John Wick', 'The Equalizer', 'Taken', 'The Bourne Identity', 'Mission Impossible', 'James Bond',
      // Page 20
      'Fast and Furious', 'Need for Speed', 'Baby Driver', 'Drive', 'Gone in 60 Seconds', 'The Italian Job'
    ];
    
    const startIndex = (page - 1) * 6;
    const endIndex = startIndex + 6;
    const moviesToFetch = popularMovieTitles.slice(startIndex, endIndex);
    
    if (moviesToFetch.length === 0) {
      // Loop back to beginning for endless scroll
      const loopedMovies = popularMovieTitles.slice(0, 6);
      const moviePromises = loopedMovies.map(async (title) => {
        try {
          const response = await axios.get(OMDB_BASE_URL, {
            params: {
              apikey: OMDB_API_KEY,
              t: title
            }
          });
          
          if (response.data.Response === 'True') {
            const movie = response.data;
            return {
              id: movie.imdbID + '-' + page, // Unique ID for endless scroll
              title: movie.Title,
              release_date: movie.Year,
              poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
              vote_average: parseFloat(movie.imdbRating) || 0
            };
          }
          return null;
        } catch (error) {
          return null;
        }
      });
      
      const movies = await Promise.all(moviePromises);
      const results = movies.filter(movie => movie !== null);
      
      res.json({ results, hasMore: true });
      return;
    }
    
    const moviePromises = moviesToFetch.map(async (title) => {
      try {
        const response = await axios.get(OMDB_BASE_URL, {
          params: {
            apikey: OMDB_API_KEY,
            t: title
          }
        });
        
        if (response.data.Response === 'True') {
          const movie = response.data;
          return {
            id: movie.imdbID,
            title: movie.Title,
            release_date: movie.Year,
            poster_path: movie.Poster !== 'N/A' ? movie.Poster : null,
            vote_average: parseFloat(movie.imdbRating) || 0
          };
        }
        return null;
      } catch (error) {
        return null;
      }
    });
    
    const movies = await Promise.all(moviePromises);
    const results = movies.filter(movie => movie !== null);
    
    res.json({ results, hasMore: endIndex < popularMovieTitles.length });
  } catch (error) {
    console.error('Popular movies error:', error.message);
    res.status(500).json({ error: 'Failed to fetch popular movies' });
  }
});
