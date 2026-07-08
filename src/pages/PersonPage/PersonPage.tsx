import { useState } from "react";
import { useParams } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import usePerson from "../../hooks/usePerson";
import usePersonMovieCredits from "../../hooks/usePersonMovieCredits";
import PageLayout from "../../components/PageLayout/PageLayout";
import SidebarSection from "../../components/SidebarSection/SidebarSection";
import MovieCard from "../../components/MovieCard/MovieCard";
import MediaItem from "../../components/MediaItem/MediaItem";
import PersonInfo from "../../components/PersonInfo/PersonInfo";
import { useTranslation } from "../../hooks/useTranslation";
import styles from "./PersonPage.module.css";

const PersonPage = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { t } = useTranslation();
  const { person, isLoading, error } = usePerson(id!);
  const { credits } = usePersonMovieCredits(id!);
  const [showFullBio, setShowFullBio] = useState(false);
  const [showAllMovies, setShowAllMovies] = useState(false);

  if (isLoading) return <div>{t.loading}</div>;
  if (error)
    return (
      <div>
        {t.error}: {error}
      </div>
    );
  if (!person) return <div>No person</div>;

  const allMovies = credits?.cast || [];
  const totalMovies = allMovies.length;
  const displayedMovies = showAllMovies ? allMovies : allMovies.slice(0, 10);
  const shortBio = person.biography?.slice(0, 300);

  return (
    <PageLayout
      leftColumn={
        <MediaItem
          src={
            person.profile_path
              ? `https://image.tmdb.org/t/p/w400${person.profile_path}`
              : null
          }
          alt={person.name}
          type="profile"
        />
      }
      centerColumn={
        <div className={styles.centerContent}>
          <h1 className={styles.name}>{person.name}</h1>
          <PersonInfo
            person={{ ...person, totalMovies }}
            language={language}
            t={t}
          />

          {person.biography && (
            <div className={styles.bioSection}>
              <div className={styles.bioPreview}>
                {showFullBio ? person.biography : `${shortBio}...`}
              </div>
              <button
                className={styles.bioButton}
                onClick={() => setShowFullBio(!showFullBio)}
              >
                {showFullBio ? t.collapse : t.read_more}
              </button>
            </div>
          )}
        </div>
      }
      rightColumn={
        <div>
          <SidebarSection
            title={`${t.movies} (${totalMovies})`}
            items={displayedMovies}
            renderItem={(movie) => (
              <MovieCard key={movie.id} movie={movie} compact={true} />
            )}
            emptyMessage={t.no_results}
          />
          {!showAllMovies && totalMovies > 10 && (
            <button
              className={styles.showMoreButton}
              onClick={() => setShowAllMovies(true)}
            >
              {t.show_more} ({totalMovies - 10})
            </button>
          )}
        </div>
      }
    />
  );
};

export default PersonPage;
