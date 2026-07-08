import { useState } from "react";
import styles from "./PersonContent.module.css";
import PageHeader from "../PageHeader/PageHeader";

type PersonContentProps = {
  person: any;
  totalMovies: number;
};

const PersonContent = ({ person, totalMovies }: PersonContentProps) => {
  const [showFullBio, setShowFullBio] = useState(false);
  const shortBio = person.biography?.slice(0, 300);
  const isDead = person.deathday !== null;

  return (
    <div className={styles.personContent}>
      <PageHeader title={person.name} />

      <div className={styles.detailsGrid}>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Дата рождения</span>
          <span className={styles.detailValue}>{person.birthday || "—"}</span>
        </div>

        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Место рождения</span>
          <span className={styles.detailValue}>
            {person.place_of_birth || "—"}
          </span>
        </div>

        {isDead && (
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Дата смерти</span>
            <span className={styles.detailValue}>{person.deathday}</span>
          </div>
        )}

        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Карьера</span>
          <span className={styles.detailValue}>
            {person.known_for_department || "—"}
          </span>
        </div>

        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Всего фильмов</span>
          <span className={styles.detailValue}>{totalMovies}</span>
        </div>

        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Пол</span>
          <span className={styles.detailValue}>
            {person.gender === 1
              ? "Женщина"
              : person.gender === 2
                ? "Мужчина"
                : "—"}
          </span>
        </div>

        {person.homepage && (
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Сайт</span>
            <a
              href={person.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.detailLink}
            >
              перейти
            </a>
          </div>
        )}
      </div>

      {person.biography && (
        <div className={styles.bioSection}>
          <div className={styles.bioPreview}>
            {showFullBio ? person.biography : `${shortBio}...`}
          </div>
          <button
            className={styles.bioButton}
            onClick={() => setShowFullBio(!showFullBio)}
          >
            {showFullBio ? "Свернуть" : "Читать полностью"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PersonContent;
