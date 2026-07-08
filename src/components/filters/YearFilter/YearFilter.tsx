import { useTranslation } from "../../../hooks/useTranslation";
import styles from "./YearFilter.module.css";

type YearFilterProps = {
  selectedYear: string;
  onChange: (year: string) => void;
};

const YearFilter = ({ selectedYear, onChange }: YearFilterProps) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const years = [];

  for (let year = currentYear; year >= 1900; year--) {
    years.push(year);
  }

  return (
    <select
      className={styles.select}
      value={selectedYear}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{t.all_years}</option>
      {years.map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
};

export default YearFilter;
