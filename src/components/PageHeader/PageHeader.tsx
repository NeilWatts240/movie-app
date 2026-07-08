import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  title?: string;
  subtitle?: string;
  extra?: React.ReactNode;
};

const PageHeader = ({ title, subtitle, extra }: PageHeaderProps) => (
  <div>
    <h1 className={styles.title}>{title}</h1>
    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    {extra && <div className={styles.extra}>{extra}</div>}
  </div>
);

export default PageHeader;
