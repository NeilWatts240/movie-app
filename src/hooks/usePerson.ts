import { useEffect, useState } from "react";
import { getPersonDetails } from "../api/movies";
import type { Actor } from "../types";
import { useLanguage } from "../context/LanguageContext";

const usePerson = (id: string) => {
  const { language } = useLanguage();
  const [person, setPerson] = useState<Actor>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPersonDetails = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await getPersonDetails(id);
      setPerson(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load movie");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPersonDetails();
  }, [id, language]);

  return { person, isLoading, error };
};

export default usePerson;
