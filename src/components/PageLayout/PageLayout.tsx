import styles from "./PageLayout.module.css";

type PageLayoutProps = {
  leftColumn: React.ReactNode;
  centerColumn: React.ReactNode;
  rightColumn: React.ReactNode;
};

const PageLayout = ({
  leftColumn,
  centerColumn,
  rightColumn,
}: PageLayoutProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.leftColumn}>{leftColumn}</div>
        <div className={styles.centerColumn}>{centerColumn}</div>
        <div className={styles.rightColumn}>{rightColumn}</div>
      </div>
    </div>
  );
};

export default PageLayout;
