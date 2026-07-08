import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../api/movies";
import type { Movie } from "../types/movie";
import { useLanguage } from "../context/LanguageContext";

const useMovie = () => {
  const { language } = useLanguage();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();

  const fetchMovie = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await getMovieById(id!);
      setMovie(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load movie");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchMovie();
    }
  }, [id, language]);

  return { movie, isLoading, error };
};

export default useMovie;
