import { useParams } from "react-router-dom";
import useMovie from "../../hooks/useMovie";
import useMovieCredits from "../../hooks/useMovieCredits";
import useMovieTrailer from "../../hooks/useMovieTrailer";
import PageLayout from "../../components/PageLayout/PageLayout";
import MovieContent from "../../components/MovieContent/MovieContent";
import SidebarSection from "../../components/SidebarSection/SidebarSection";
import VideoPreview from "../../components/VideoPreview/VideoPreview";
import ActorCard from "../../components/ActorCard/ActorCard";
import MediaItem from "../../components/MediaItem/MediaItem";
import { BACKDROP_BASE, IMAGE_BASE } from "../../config/constants";
import ParallaxBackground from "../../components/ParallaxBackground/ParallaxBackground";
import { useTranslation } from "../../hooks/useTranslation";
import { useEffect } from "react";

const MoviePage = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const { movie, isLoading, error } = useMovie();
  const { credits, isLoading: creditsLoading } = useMovieCredits(id!);
  const { trailerKey } = useMovieTrailer(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (!movie && !isLoading) return <div>No movie</div>;

  const mainCast = credits?.cast?.slice(0, 10) || [];

  return (
    <ParallaxBackground
      imageUrl={
        movie?.backdrop_path ? `${BACKDROP_BASE}${movie.backdrop_path}` : ""
      }
      overlay="light"
    >
      <PageLayout
        leftColumn={
          isLoading ? (
            <div
              style={{
                width: "100%",
                aspectRatio: "2/3",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "16px",
              }}
            />
          ) : (
            <>
              <MediaItem
                src={
                  movie?.poster_path
                    ? `${IMAGE_BASE}/w500${movie.poster_path}`
                    : null
                }
                alt={movie?.title || ""}
                type="poster"
              />
              <VideoPreview videoKey={trailerKey} title={movie?.title || ""} />
            </>
          )
        }
        centerColumn={
          isLoading ? (
            <div>Loading...</div>
          ) : (
            <MovieContent
              title={movie!.title}
              releaseYear={movie!.release_date?.split("-")[0]}
              tagline={movie!.tagline}
              movieInfo={{
                production_countries: movie!.production_countries,
                genres: movie!.genres,
                release_date: movie!.release_date,
                runtime: movie!.runtime,
                budget: movie!.budget,
                revenue: movie!.revenue,
                vote_average: movie!.vote_average,
                vote_count: movie!.vote_count,
                overview: movie!.overview,
              }}
            />
          )
        }
        rightColumn={
          creditsLoading ? (
            <div>Loading actors...</div>
          ) : (
            <SidebarSection
              title={t.actors}
              items={mainCast}
              renderItem={(actor) => <ActorCard key={actor.id} actor={actor} />}
              emptyMessage={t.no_results}
            />
          )
        }
      />
    </ParallaxBackground>
  );
};

export default MoviePage;
