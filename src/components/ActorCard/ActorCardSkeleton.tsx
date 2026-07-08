import styles from "./ActorCardSkeleton.module.css";

const ActorCardSkeleton = () => {
  return (
    <div className={styles.card}>
      <div className={styles.avatarSkeleton}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.infoSkeleton}>
        <div className={styles.nameSkeleton}>
          <div className={styles.shimmer} />
        </div>
        <div className={styles.characterSkeleton}>
          <div className={styles.shimmer} />
        </div>
      </div>
    </div>
  );
};

export default ActorCardSkeleton;
