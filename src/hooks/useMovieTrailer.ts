import { useEffect, useState } from "react";
import { getMovieVideos } from "../api/movies";

const useMovieTrailer = (movieId: string | undefined) => {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!movieId) return;

    const fetchTrailer = async () => {
      setIsLoading(true);
      try {
        const data = await getMovieVideos(movieId);
        const trailer = data.results?.find(
          (video: any) => video.type === "Trailer" && video.site === "YouTube",
        );
        setTrailerKey(trailer?.key || null);
      } catch (err) {
        console.error("Failed to load trailer", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrailer();
  }, [movieId]);

  return { trailerKey, isLoading };
};

export default useMovieTrailer;
