import styles from "./SidebarSectionSkeleton.module.css";

type SidebarSectionSkeletonProps = {
  count?: number;
};

const SidebarSectionSkeleton = ({ count = 5 }: SidebarSectionSkeletonProps) => {
  return (
    <div className={styles.sidebarSection}>
      <div className={styles.titleSkeleton}>
        <div className={styles.shimmer} />
      </div>
      <div className={styles.list}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={styles.itemSkeleton}>
            <div className={styles.shimmer} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarSectionSkeleton;
