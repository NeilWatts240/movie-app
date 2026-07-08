import { useEffect, useState } from "react";
import { discoverMovies } from "../api/movies";
import type { Movie } from "../types/movie";
import { useLanguage } from "../context/LanguageContext";

type Filters = {
  genre: string;
  year: string;
  rating: string;
};

const useFilteredMovies = (filters: Filters) => {
  const { language } = useLanguage();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchMovies = async (pageNum: number, isNewSearch: boolean = true) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await discoverMovies({
        with_genres: filters.genre || undefined,
        year: filters.year ? parseInt(filters.year) : undefined,
        vote_average_gte: filters.rating ? parseInt(filters.rating) : undefined,
        sort_by: "popularity.desc",
        page: pageNum,
      });

      if (isNewSearch) {
        setMovies(data.results || []);
      } else {
        setMovies((prev) => [...prev, ...(data.results || [])]);
      }
      setHasMore(data.page < data.total_pages);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
    fetchMovies(1, true);
  }, [filters.genre, filters.year, filters.rating, language]);

  const loadMore = () => {
    if (!isLoading && hasMore) {
      fetchMovies(page + 1, false);
    }
  };

  return { movies, isLoading, error, hasMore, loadMore };
};

export default useFilteredMovies;
