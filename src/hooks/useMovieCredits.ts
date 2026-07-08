import { useState, useEffect } from "react";
import { getMovieCredits } from "../api/movies";
import type { Credits } from "../types/movie";

const useMovieCredits = (id: string) => {
  const [credits, setCredits] = useState<Credits | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovieCredits = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await getMovieCredits(id);
      setCredits(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load movie");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieCredits();
  }, [id]);

  return { credits, isLoading, error };
};

export default useMovieCredits;
