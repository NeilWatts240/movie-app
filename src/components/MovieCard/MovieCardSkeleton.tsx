import styles from "./MovieCardSkeleton.module.css";

const MovieCardSkeleton = () => {
  return (
    <div className={styles.card}>
      <div className={styles.posterSkeleton}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.infoSkeleton}>
        <div className={styles.titleSkeleton}>
          <div className={styles.shimmer} />
        </div>
        <div className={styles.yearSkeleton}>
          <div className={styles.shimmer} />
        </div>
      </div>
    </div>
  );
};

export default MovieCardSkeleton;
