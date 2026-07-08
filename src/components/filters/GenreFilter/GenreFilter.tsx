import { useTranslation } from "../../../hooks/useTranslation";
import styles from "./GenreFilter.module.css";

type Genre = {
  id: number;
  name: string;
};

const genres: Genre[] = [
  { id: 28, name: "Боевик" },
  { id: 12, name: "Приключения" },
  { id: 16, name: "Анимация" },
  { id: 35, name: "Комедия" },
  { id: 80, name: "Криминал" },
  { id: 18, name: "Драма" },
  { id: 14, name: "Фэнтези" },
  { id: 27, name: "Ужасы" },
  { id: 10749, name: "Мелодрама" },
  { id: 878, name: "Фантастика" },
  { id: 53, name: "Триллер" },
  { id: 37, name: "Вестерн" },
];

type GenreFilterProps = {
  selectedGenre: string;
  onChange: (genreId: string) => void;
};

const GenreFilter = ({ selectedGenre, onChange }: GenreFilterProps) => {
  const { t } = useTranslation();

  return (
    <select
      className={styles.select}
      value={selectedGenre}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{t.all_genres}</option>
      {genres.map((genre) => (
        <option key={genre.id} value={genre.id}>
          {genre.name}
        </option>
      ))}
    </select>
  );
};

export default GenreFilter;
