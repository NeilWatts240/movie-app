import styles from "./MovieInfoSkeleton.module.css";

const MovieInfoSkeleton = () => {
  return (
    <>
      <div className={styles.sectionTitleSkeleton}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.infoGridSkeleton}>
        <div className={styles.gridItem}>
          <div className={styles.labelSkeleton}>
            <div className={styles.shimmer} />
          </div>
          <div className={styles.valueSkeleton}>
            <div className={styles.shimmer} />
          </div>
        </div>
        <div className={styles.gridItem}>
          <div className={styles.labelSkeleton}>
            <div className={styles.shimmer} />
          </div>
          <div className={styles.valueSkeleton}>
            <div className={styles.shimmer} />
          </div>
        </div>
        <div className={styles.gridItem}>
          <div className={styles.labelSkeleton}>
            <div className={styles.shimmer} />
          </div>
          <div className={styles.valueSkeleton}>
            <div className={styles.shimmer} />
          </div>
        </div>
        <div className={styles.gridItem}>
          <div className={styles.labelSkeleton}>
            <div className={styles.shimmer} />
          </div>
          <div className={styles.valueSkeleton}>
            <div className={styles.shimmer} />
          </div>
        </div>
      </div>
      <div className={styles.sectionTitleSkeleton}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.overviewSkeleton}>
        <div className={styles.shimmer} />
      </div>
    </>
  );
};

export default MovieInfoSkeleton;
