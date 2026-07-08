import { useState } from "react";
import useMovies from "../../hooks/useMovies";
import useSearchMovies from "../../hooks/useSearchMovies";
import useFilteredMovies from "../../hooks/useFilteredMovies";
import useInfiniteScroll from "../../hooks/useInfiniteScroll";
import { useTranslation } from "../../hooks/useTranslation";
import SearchBar from "../../components/SearchBar/SearchBar";
import {
  GenreFilter,
  YearFilter,
  RatingFilter,
} from "../../components/filters";
import MovieCard from "../../components/MovieCard/MovieCard";
import MovieCardSkeleton from "../../components/MovieCard/MovieCardSkeleton";
import styles from "./HomePage.module.css";

type Category = "popular" | "top_rated" | "now_playing";

const HomePage = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<Category>("popular");
  const [filters, setFilters] = useState({
    genre: "",
    year: "",
    rating: "",
  });

  const {
    movies: popularMovies,
    isLoading: popularLoading,
    error: popularError,
    hasMore: popularHasMore,
    loadMore: loadMorePopular,
  } = useMovies("popular");
  const {
    movies: topRatedMovies,
    isLoading: topRatedLoading,
    error: topRatedError,
    hasMore: topRatedHasMore,
    loadMore: loadMoreTopRated,
  } = useMovies("top_rated");
  const {
    movies: nowPlayingMovies,
    isLoading: nowPlayingLoading,
    error: nowPlayingError,
    hasMore: nowPlayingHasMore,
    loadMore: loadMoreNowPlaying,
  } = useMovies("now_playing");
  const {
    movies: searchResults,
    isLoading: searchLoading,
    error: searchError,
    hasMore: searchHasMore,
    loadMore: loadMoreSearch,
  } = useSearchMovies(searchQuery);
  const {
    movies: filteredMovies,
    isLoading: filteredLoading,
    error: filteredError,
    hasMore: filteredHasMore,
    loadMore: loadMoreFiltered,
  } = useFilteredMovies(filters);

  const hasActiveFilters = filters.genre || filters.year || filters.rating;
  const hasSearch = searchQuery.length > 0;

  let movies: any[] = [];
  let isLoading = false;
  let error = null;
  let hasMore = false;
  let loadMore = () => {};

  if (hasSearch) {
    movies = searchResults;
    isLoading = searchLoading;
    error = searchError;
    hasMore = searchHasMore;
    loadMore = loadMoreSearch;
  } else if (hasActiveFilters) {
    movies = filteredMovies;
    isLoading = filteredLoading;
    error = filteredError;
    hasMore = filteredHasMore;
    loadMore = loadMoreFiltered;
  } else {
    switch (category) {
      case "top_rated":
        movies = topRatedMovies;
        isLoading = topRatedLoading;
        error = topRatedError;
        hasMore = topRatedHasMore;
        loadMore = loadMoreTopRated;
        break;
      case "now_playing":
        movies = nowPlayingMovies;
        isLoading = nowPlayingLoading;
        error = nowPlayingError;
        hasMore = nowPlayingHasMore;
        loadMore = loadMoreNowPlaying;
        break;
      default:
        movies = popularMovies;
        isLoading = popularLoading;
        error = popularError;
        hasMore = popularHasMore;
        loadMore = loadMorePopular;
    }
  }

  const observerRef = useInfiniteScroll(loadMore, hasMore, isLoading);

  const getTitle = () => {
    if (hasSearch) return t.search_results;
    if (hasActiveFilters) return t.filtered_movies;
    switch (category) {
      case "top_rated":
        return "Топ 250 фильмов";
      case "now_playing":
        return "Сейчас в кино";
      default:
        return t.popular_movies;
    }
  };

  const getSubtitle = () => {
    if (hasSearch) return `${t.search_query} "${searchQuery}"`;
    if (hasActiveFilters) {
      const activeFilters = [];
      if (filters.genre) activeFilters.push(t.by_genre);
      if (filters.year) activeFilters.push(t.by_year);
      if (filters.rating) activeFilters.push(t.by_rating);
      return `${t.filters} ${activeFilters.join(", ")}`;
    }
    return "";
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${category === "popular" ? styles.activeTab : ""}`}
            onClick={() => setCategory("popular")}
          >
            {t.nav_popular}
          </button>
          <button
            className={`${styles.tab} ${category === "top_rated" ? styles.activeTab : ""}`}
            onClick={() => setCategory("top_rated")}
          >
            {t.nav_top250}
          </button>
          <button
            className={`${styles.tab} ${category === "now_playing" ? styles.activeTab : ""}`}
            onClick={() => setCategory("now_playing")}
          >
            {t.nav_now_playing}
          </button>
        </div>

        <div className={styles.titleWrapper}>
          <h1 className={styles.title}>{getTitle()}</h1>
          <p className={styles.subtitle}>{getSubtitle()}</p>
        </div>

        <div className={styles.filtersWrapper}>
          <SearchBar
            onSearch={setSearchQuery}
            placeholder={t.search_placeholder}
          />
          <div className={styles.filters}>
            <GenreFilter
              selectedGenre={filters.genre}
              onChange={(genre) => setFilters({ ...filters, genre })}
            />
            <YearFilter
              selectedYear={filters.year}
              onChange={(year) => setFilters({ ...filters, year })}
            />
            <RatingFilter
              selectedRating={filters.rating}
              onChange={(rating) => setFilters({ ...filters, rating })}
            />
          </div>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          {t.error}: {error}
        </div>
      )}

      {!isLoading && !error && movies.length === 0 && (
        <div className={styles.empty}>
          {hasSearch
            ? t.no_results
            : hasActiveFilters
              ? t.no_filters_results
              : "Нет фильмов"}
        </div>
      )}

      <div className={styles.grid}>
        {isLoading
          ? Array.from({ length: 20 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))
          : movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>

      {hasMore && !isLoading && movies.length > 0 && (
        <div ref={observerRef} className={styles.trigger} />
      )}

      {!hasMore && movies.length > 0 && (
        <div className={styles.endMessage}>🎬 {t.all_movies_watched}</div>
      )}
    </div>
  );
};

export default HomePage;
