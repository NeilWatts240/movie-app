import { translateDepartment } from "../../utils/departmentTranslations";
import styles from "./PersonInfo.module.css";

type PersonInfoProps = {
  person: any;
  language: any;
  t: any;
};

const PersonInfo = ({ person, language, t }: PersonInfoProps) => {
  const isDead = person.deathday !== null;
  const translatedDepartment = translateDepartment(
    person.known_for_department || "",
    language.code,
  );

  return (
    <div className={styles.detailsGrid}>
      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>{t.birth_date}</span>
        <span className={styles.detailValue}>{person.birthday || "—"}</span>
      </div>

      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>{t.birth_place}</span>
        <span className={styles.detailValue}>
          {person.place_of_birth || "—"}
        </span>
      </div>

      {isDead && (
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>{t.death_date}</span>
          <span className={styles.detailValue}>{person.deathday}</span>
        </div>
      )}

      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>{t.career}</span>
        <span className={styles.detailValue}>{translatedDepartment}</span>
      </div>

      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>{t.total_movies}</span>
        <span className={styles.detailValue}>{person.totalMovies}</span>
      </div>

      <div className={styles.detailItem}>
        <span className={styles.detailLabel}>{t.gender}</span>
        <span className={styles.detailValue}>
          {person.gender === 1 ? t.female : person.gender === 2 ? t.male : "—"}
        </span>
      </div>

      {person.homepage && (
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>{t.website}</span>
          <a
            href={person.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.detailLink}
          >
            {t.website}
          </a>
        </div>
      )}
    </div>
  );
};

export default PersonInfo;
