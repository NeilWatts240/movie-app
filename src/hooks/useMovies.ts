import { useEffect, useState, useRef } from "react";
import type { Movie } from "../types/movie";
import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
} from "../api/movies";
import { useLanguage } from "../context/LanguageContext";

const useMovies = (
  category: "popular" | "top_rated" | "now_playing" = "popular",
) => {
  const { language } = useLanguage();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const initialFetchDone = useRef(false);

  const fetchMovies = async (pageNum: number, isNewSearch: boolean = false) => {
    setIsLoading(true);
    try {
      let data;
      if (category === "top_rated") {
        data = await getTopRatedMovies(pageNum);
      } else if (category === "now_playing") {
        data = await getNowPlayingMovies(pageNum);
      } else {
        data = await getPopularMovies(pageNum);
      }

      setMovies((prev) => {
        if (isNewSearch || pageNum === 1) {
          return data.results || [];
        }
        // Удаляем дубликаты по id
        const existingIds = new Set(prev.map((m) => m.id));
        const newMovies = (data.results || []).filter(
          (m: Movie) => !existingIds.has(m.id),
        );
        return [...prev, ...newMovies];
      });

      setHasMore(data.page < data.total_pages);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialFetchDone.current) return;
    initialFetchDone.current = true;

    setMovies([]);
    setPage(1);
    setHasMore(true);
    fetchMovies(1, true);
  }, [language, category]);

  const loadMore = () => {
    if (!isLoading && hasMore) {
      fetchMovies(page + 1, false);
    }
  };

  return { movies, isLoading, error, hasMore, loadMore };
};

export default useMovies;
