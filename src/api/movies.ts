import { API_BASE } from "../config/constants";

const API_KEY = import.meta.env.VITE_API_KEY;

const getLanguage = () => {
  return localStorage.getItem("language") || "ru-RU";
};

export const getPopularMovies = async (page: number = 1) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/movie/popular?api_key=${API_KEY}&page=${page}&language=${language}`,
  );
  return response.json();
};

export const getMovieById = async (id: string) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/movie/${id}?api_key=${API_KEY}&language=${language}`,
  );
  return response.json();
};

export const getMovieCredits = async (id: string) => {
  const response = await fetch(
    `${API_BASE}/movie/${id}/credits?api_key=${API_KEY}`,
  );
  return response.json();
};

export const getPersonDetails = async (id: string) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/person/${id}?api_key=${API_KEY}&language=${language}`,
  );
  return response.json();
};

export const getPersonMovieCredits = async (id: string) => {
  const response = await fetch(
    `${API_BASE}/person/${id}/movie_credits?api_key=${API_KEY}`,
  );
  return response.json();
};

export const searchMovies = async (query: string, page: number = 1) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&language=${language}`,
  );
  return response.json();
};

export const discoverMovies = async (filters: {
  with_genres?: string;
  year?: number;
  vote_average_gte?: number;
  sort_by?: string;
  page?: number;
}) => {
  const language = getLanguage();
  const params = new URLSearchParams();
  params.append("api_key", API_KEY);
  params.append("language", language);
  params.append("sort_by", filters.sort_by || "popularity.desc");

  if (filters.with_genres) params.append("with_genres", filters.with_genres);
  if (filters.year)
    params.append("primary_release_year", filters.year.toString());
  if (filters.vote_average_gte)
    params.append("vote_average.gte", filters.vote_average_gte.toString());
  if (filters.page) params.append("page", filters.page.toString());

  const response = await fetch(`${API_BASE}/discover/movie?${params}`);
  return response.json();
};

export const getMovieVideos = async (id: string) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/movie/${id}/videos?api_key=${API_KEY}&language=${language}`,
  );
  return response.json();
};

export const getTopRatedMovies = async (page: number = 1) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/movie/top_rated?api_key=${API_KEY}&page=${page}&language=${language}`,
  );
  return response.json();
};

export const getNowPlayingMovies = async (page: number = 1) => {
  const language = getLanguage();
  const response = await fetch(
    `${API_BASE}/movie/now_playing?api_key=${API_KEY}&page=${page}&language=${language}`,
  );
  return response.json();
};
