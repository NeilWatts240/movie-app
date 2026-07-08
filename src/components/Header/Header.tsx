import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "../../hooks/useTranslation";
import styles from "./Header.module.css";

const Header = () => {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          🎬 {t.app_title}
        </Link>

        <div className={styles.rightSection}>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

export default Header;
