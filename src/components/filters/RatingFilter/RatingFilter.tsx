import { useTranslation } from "../../../hooks/useTranslation";
import styles from "./RatingFilter.module.css";

type RatingFilterProps = {
  selectedRating: string;
  onChange: (rating: string) => void;
};

const RatingFilter = ({ selectedRating, onChange }: RatingFilterProps) => {
  const { t } = useTranslation();
  const ratings = [0, 5, 6, 7, 8, 9];

  return (
    <select
      className={styles.select}
      value={selectedRating}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{t.any_rating}</option>
      {ratings.map((rating) => (
        <option key={rating} value={rating}>
          {rating === 0 ? "0+" : `${t.from_rating} ${rating}`}
        </option>
      ))}
    </select>
  );
};

export default RatingFilter;
