import { useState } from "react";
import { useTranslation } from "../../hooks/useTranslation";
import styles from "./MediaItem.module.css";

type MediaItemProps = {
  src: string | null;
  alt: string;
  type: "poster" | "profile";
};

const MediaItem = ({ src, alt, type }: MediaItemProps) => {
  const { t } = useTranslation();
  const [imageError, setImageError] = useState(false);
  const firstLetter = alt?.charAt(0) || "?";

  const getPlaceholder = () => {
    if (type === "poster") {
      return (
        <div className={`${styles.placeholder} ${styles.posterPlaceholder}`}>
          <span className={styles.placeholderText}>{firstLetter}</span>
          <span className={styles.placeholderLabel}>{t.no_poster}</span>
        </div>
      );
    }
    return (
      <div className={`${styles.placeholder} ${styles.profilePlaceholder}`}>
        <span className={styles.placeholderText}>{firstLetter}</span>
        <span className={styles.placeholderLabel}>{t.no_photo}</span>
      </div>
    );
  };

  if (!src || imageError) {
    return getPlaceholder();
  }

  return (
    <img
      className={`${styles.media} ${styles[type]}`}
      src={src}
      alt={alt}
      onError={() => setImageError(true)}
    />
  );
};

export default MediaItem;
