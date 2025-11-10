import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const searchMovies = async (query, page = 1) => {
  const response = await axios.get(`${API_BASE_URL}/search`, {
    params: { query, page }
  });
  return response.data;
};

export const getMovieDetails = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/movie/${id}`);
  return response.data;
};

export const getTrendingMovies = async (page = 1) => {
  const response = await axios.get(`${API_BASE_URL}/trending`, {
    params: { page }
  });
  return response.data;
};

export const getMoviesByCategory = async (category, page = 1) => {
  const response = await axios.get(`${API_BASE_URL}/category/${category}`, {
    params: { page }
  });
  return response.data;
};

export const getPopularMovies = async (page = 1) => {
  const response = await axios.get(`${API_BASE_URL}/popular`, {
    params: { page }
  });
  return response.data;
};
