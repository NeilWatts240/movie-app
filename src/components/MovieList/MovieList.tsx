import type { MovieBase } from "../../types/movie";
import MovieCard from "../MovieCard/MovieCard";

type MovieListProps = {
  movies: MovieBase[];
  isLoading: boolean;
  error: string | null;
};

const MovieList = ({ movies, isLoading, error }: MovieListProps) => {
  if (isLoading) {
    return <span>Loading</span>;
  }

  if (error) {
    return <span>{error}</span>;
  }

  return (
    <div>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
