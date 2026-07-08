import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IMAGE_BASE, IMAGE_SIZES } from "../../config/constants";
import type { MovieBase } from "../../types";
import styles from "./MovieCard.module.css";

type MovieCardProps = {
  movie: MovieBase;
  compact?: boolean;
};

const MovieCard = ({ movie, compact = false }: MovieCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const voteAverage = movie.vote_average?.toFixed(1);
  const releaseDate = movie.release_date?.split("-")[0];
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE}/${IMAGE_SIZES.poster}${movie.poster_path}`
    : null;
  const firstLetter = movie.title?.charAt(0) || "?";

  useEffect(() => {
    if (!posterUrl) {
      setImageLoaded(true);
      return;
    }

    const img = new Image();
    img.src = posterUrl;
    img.onload = () => setImageLoaded(true);
    img.onerror = () => {
      setImageLoaded(true);
      setImageError(true);
    };
  }, [posterUrl]);

  const showPlaceholder = !posterUrl || imageError;

  if (compact) {
    return (
      <Link to={`/movie/${movie.id}`} className={styles.compactCard}>
        <div className={styles.compactPosterWrapper}>
          {showPlaceholder ? (
            <div className={styles.compactPlaceholder}>
              <span className={styles.compactLetter}>{firstLetter}</span>
            </div>
          ) : (
            <img
              src={posterUrl!}
              alt={movie.title}
              className={styles.compactPoster}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        <div className={styles.compactInfo}>
          <div className={styles.compactTitle}>{movie.title}</div>
          <div className={styles.compactYear}>{releaseDate}</div>
          <div className={styles.compactRating}>⭐ {voteAverage}</div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
      <div className={styles.posterWrapper}>
        {!imageLoaded && !showPlaceholder && (
          <div className={styles.imageSkeleton}>
            <div className={styles.shimmer} />
          </div>
        )}
        {showPlaceholder ? (
          <div className={styles.posterPlaceholder}>
            <span className={styles.placeholderLetter}>{firstLetter}</span>
            <span className={styles.placeholderLabel}>Нет постера</span>
          </div>
        ) : (
          <img
            src={posterUrl!}
            alt={movie.title}
            className={styles.poster}
            style={{ display: imageLoaded ? "block" : "none" }}
            onError={() => setImageError(true)}
          />
        )}
        <div className={styles.rating}>⭐ {voteAverage}</div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.year}>{releaseDate}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
