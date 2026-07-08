import { useState } from "react";
import { Link } from "react-router-dom";
import { IMAGE_BASE, IMAGE_SIZES } from "../../config/constants";
import type { ActorCard as ActorCardType } from "../../types";
import styles from "./ActorCard.module.css";

type ActorCardProps = {
  actor: ActorCardType;
};

const ActorCard = ({ actor }: ActorCardProps) => {
  const [imageError, setImageError] = useState(false);
  const photoUrl = actor.profile_path
    ? `${IMAGE_BASE}/${IMAGE_SIZES.profile}${actor.profile_path}`
    : null;
  const firstLetter = actor.name?.charAt(0) || "?";

  return (
    <Link to={`/person/${actor.id}`} className={styles.card}>
      <div className={styles.avatarWrapper}>
        {!photoUrl || imageError ? (
          <div className={styles.avatarPlaceholder}>
            <span className={styles.avatarLetter}>{firstLetter}</span>
          </div>
        ) : (
          <img
            src={photoUrl}
            alt={actor.name}
            className={styles.avatar}
            onError={() => setImageError(true)}
          />
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.name}>{actor.name}</div>
        <div className={styles.character}>{actor.character}</div>
      </div>
    </Link>
  );
};

export default ActorCard;
