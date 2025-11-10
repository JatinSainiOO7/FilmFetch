# Movie Search App

A modern, responsive web application for searching movies and viewing detailed information using the OMDb API (IMDb data). Built with React (Vite), Express.js, and SCSS.

## Features

- 🔍 **Search Movies**: Search for any movie by title
- 📊 **Detailed Information**: View movie details including title, year, genre, cast, director, runtime, rating, poster, and description
- ❤️ **Favorites**: Save favorite movies (stored in localStorage)
- 🔥 **Trending Movies**: Browse trending movies on the homepage
- 📱 **Responsive Design**: Clean, modern UI that works on all devices
- 🔐 **Secure API**: Backend proxy to hide API keys

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- SCSS

### Backend
- Node.js
- Express
- Axios
- CORS
- dotenv

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OMDb API Key (included - free public key, or get your own from http://www.omdbapi.com/apikey.aspx)

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd movie-search-app
```

### 2. Install dependencies

```bash
npm run install-all
```

This will install dependencies for both frontend and backend.

Alternatively, install manually:

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### 3. Get Your Free OMDb API Key

**IMPORTANT**: You need a free OMDb API key to use this app.

1. Visit: http://www.omdbapi.com/apikey.aspx
2. Select the **FREE** tier (1,000 daily requests)
3. Enter your email address
4. Check your email and click the activation link
5. Copy your API key

Then update `server/.env`:
```
OMDB_API_KEY=your_actual_api_key_here
PORT=5000
```

See `GET_API_KEY.md` for detailed instructions with screenshots.

## Running the Application

### Development Mode

**Option 1**: Run both servers separately (recommended):

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
cd client
npm run dev
```

**Option 2**: Run both concurrently (requires concurrently package):

```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000 (or 3001 if 3000 is busy)
- Backend: http://localhost:5000

**Note**: Make sure you have a valid OMDb API key in `server/.env` before running!

### Production Build

Build the frontend:

```bash
cd client
npm run build
```

## Project Structure

```
movie-search-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── api/           # API service functions
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── styles/        # SCSS styles
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main App component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                # Express backend
│   ├── server.js          # Express server
│   ├── .env.example       # Environment variables template
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## API Endpoints

### Backend API

- `GET /api/search?query={query}` - Search movies by title
- `GET /api/movie/:id` - Get detailed movie information
- `GET /api/trending` - Get trending movies

## Features in Detail

### Search Movies
- Real-time search functionality
- Displays movie cards with poster, title, year, and rating
- Click any movie to view full details

### Movie Details
- Comprehensive movie information
- Cast members with photos
- Director information
- Genres, runtime, and ratings
- High-quality backdrop and poster images

### Favorites
- Add/remove movies from favorites
- Favorites stored in browser localStorage
- Dedicated favorites page
- Heart icon indicator on movie cards

### Trending Movies
- Displays on homepage before search
- Shows popular movies of the week
- Automatically loaded on page load

## Customization

### Styling

All styles are in `client/src/styles/`:
- `_variables.scss` - Colors, spacing, breakpoints
- `_base.scss` - Base styles and resets
- `_components.scss` - Component styles
- `_pages.scss` - Page-specific styles

### API Configuration

To change the backend URL, edit `client/src/api/movieApi.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Troubleshooting

### Port already in use

If port 3000 or 5000 is already in use, you can change them:

**Frontend**: Edit `client/vite.config.js`
```javascript
server: {
  port: 3001  // Change to any available port
}
```

**Backend**: Edit `server/.env`
```
PORT=5001  # Change to any available port
```

### API Key Issues

- The app comes with a working OMDb API key
- If you get rate limit errors, get your own free key from http://www.omdbapi.com/apikey.aspx
- Check that `.env` file is in the `server` directory
- Restart the backend server after changing the API key

### CORS Errors

The backend is configured with CORS enabled. If you still face issues, check that:
- Backend is running on port 5000
- Frontend is making requests to the correct URL

## License

MIT

## Credits

- Movie data provided by [OMDb API](http://www.omdbapi.com/) (IMDb data)
- This product uses the OMDb API but is not endorsed or certified by OMDb or IMDb
