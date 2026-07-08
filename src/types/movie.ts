// Базовый тип для минимальной информации о фильме
export type MovieBase = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
};

// Полный тип для страницы фильма
export type Movie = MovieBase & {
  overview: string;
  runtime: number;
  genres: { id: number; name: string }[];
  backdrop_path: string | null;
  budget?: number;
  revenue?: number;
  tagline?: string;
  vote_count?: number;
  production_countries?: { name: string }[];
};

// Фильм в фильмографии актёра (базовые поля + роль)
export type ActorMovieCredit = MovieBase & {
  character: string;
};

// Фильм в фильмографии съёмочной группы (базовые поля + должность)
export type ActorMovieCrew = MovieBase & {
  job: string;
};

// Полный ответ по фильмографии актёра
export type ActorMovieCredits = {
  cast: ActorMovieCredit[];
  crew: ActorMovieCrew[];
};

export type CreditsCast = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

export type CreditsCrew = {
  id: number;
  name: string;
  job: string;
  profile_path: string | null;
};

export type Credits = {
  cast: CreditsCast[];
  crew: CreditsCrew[];
};
