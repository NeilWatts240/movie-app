import { useState, useEffect } from "react";
import { getPersonMovieCredits } from "../api/movies";
import { useLanguage } from "../context/LanguageContext";

type MovieCredit = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  character: string;
};

type PersonCredits = {
  cast: MovieCredit[];
  crew: MovieCredit[];
};

const usePersonMovieCredits = (id: string) => {
  const { language } = useLanguage();
  const [credits, setCredits] = useState<PersonCredits | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchCredits = async () => {
      setIsLoading(true);

      try {
        const data = await getPersonMovieCredits(id);
        setCredits({
          cast: data.cast.map((item: any) => ({
            id: item.id,
            title: item.title,
            poster_path: item.poster_path,
            vote_average: item.vote_average,
            release_date: item.release_date,
            character: item.character,
          })),
          crew: data.crew.map((item: any) => ({
            id: item.id,
            title: item.title,
            poster_path: item.poster_path,
            vote_average: item.vote_average,
            release_date: item.release_date,
            character: item.job,
          })),
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load credits");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCredits();
  }, [id, language]);

  return { credits, isLoading, error };
};

export default usePersonMovieCredits;
