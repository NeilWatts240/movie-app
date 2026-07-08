import styles from "./SectionTitle.module.css";

type SectionTitleProps = {
  children: React.ReactNode;
};

const SectionTitle = ({ children }: SectionTitleProps) => {
  return <div className={styles.title}>{children}</div>;
};

export default SectionTitle;
