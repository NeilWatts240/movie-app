export type Actor = {
  id: number;
  name: string;
  biography: string;
  birthday: string;
  deathday: string | null;
  place_of_birth: string | null;
  also_known_as: string[];
  homepage: string | null;
  imdb_id: string;
  known_for_department: string;
  popularity: number;
  adult: boolean;
  gender: number; // 1 — женщина, 2 — мужчина, 0 — не указано
  profile_path: string | null;
};

export type ActorCard = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};
