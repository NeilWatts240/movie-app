import { useEffect, useState } from "react";
import { searchMovies } from "../api/movies";
import type { Movie } from "../types/movie";
import { useLanguage } from "../context/LanguageContext";

const useSearchMovies = (query: string, debounceMs: number = 500) => {
  const { language } = useLanguage();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchMovies = async (pageNum: number, isNewSearch: boolean = true) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await searchMovies(query, pageNum);
      if (isNewSearch) {
        setMovies(data.results || []);
      } else {
        setMovies((prev) => [...prev, ...(data.results || [])]);
      }
      setHasMore(data.page < data.total_pages);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка поиска");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setHasMore(false);
      return;
    }

    const timer = setTimeout(() => {
      fetchMovies(1, true);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [query, language, debounceMs]);

  const loadMore = () => {
    if (!isLoading && hasMore && query.trim()) {
      fetchMovies(page + 1, false);
    }
  };

  return { movies, isLoading, error, hasMore, loadMore };
};

export default useSearchMovies;
