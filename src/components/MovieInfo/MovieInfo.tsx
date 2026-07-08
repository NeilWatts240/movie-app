import { useTranslation } from "../../hooks/useTranslation";
import styles from "./MovieInfo.module.css";

type MovieInfoProps = {
  production_countries?: { name: string }[];
  genres?: { id: number; name: string }[];
  release_date: string;
  runtime: number;
  budget?: number;
  revenue?: number;
  vote_average?: number;
  vote_count?: number;
  overview: string;
};

const MovieInfo = ({
  production_countries,
  genres,
  release_date,
  runtime,
  budget,
  revenue,
  vote_average,
  vote_count,
  overview,
}: MovieInfoProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div className={styles.sectionTitle}>{t.about_movie}</div>
      <div className={styles.infoGrid}>
        <div className={styles.infoLabel}>{t.country}</div>
        <div className={styles.infoValue}>
          {production_countries?.map((c) => c.name).join(", ") || "—"}
        </div>

        <div className={styles.infoLabel}>{t.genre}</div>
        <div className={styles.infoValue}>
          {genres?.map((g) => g.name).join(", ") || "—"}
        </div>

        <div className={styles.infoLabel}>{t.release_year}</div>
        <div className={styles.infoValue}>
          {release_date?.split("-")[0] || "—"}
        </div>

        <div className={styles.infoLabel}>{t.duration}</div>
        <div className={styles.infoValue}>
          {runtime ? `${runtime} ${t.minutes}` : "—"}
        </div>

        <div className={styles.infoLabel}>{t.budget}</div>
        <div className={styles.infoValue}>
          {budget ? `$${budget.toLocaleString()}` : "—"}
        </div>

        <div className={styles.infoLabel}>{t.revenue}</div>
        <div className={styles.infoValue}>
          {revenue ? `$${revenue.toLocaleString()}` : "—"}
        </div>

        <div className={styles.infoLabel}>{t.rating}</div>
        <div className={styles.infoValue}>
          {vote_average ? `⭐ ${vote_average.toFixed(1)}` : "—"}
          {vote_count ? ` (${vote_count})` : ""}
        </div>
      </div>

      <div className={styles.sectionTitle}>{t.overview}</div>
      <p className={styles.overview}>{overview || "—"}</p>
    </>
  );
};

export default MovieInfo;
