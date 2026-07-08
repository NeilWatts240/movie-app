import styles from "./MovieContent.module.css";
import PageHeader from "../PageHeader/PageHeader";
import MovieInfo from "../MovieInfo/MovieInfo";

type MovieContentProps = {
  title: string;
  releaseYear: string;
  tagline?: string;
  movieInfo: any;
};

const MovieContent = ({
  title,
  releaseYear,
  tagline,
  movieInfo,
}: MovieContentProps) => (
  <div className={styles.movieContent}>
    <PageHeader title={`${title} (${releaseYear})`} subtitle={tagline} />
    <MovieInfo {...movieInfo} />
  </div>
);

export default MovieContent;
