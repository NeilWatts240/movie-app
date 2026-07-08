import { useState } from "react";
import VideoModal from "../VideoModal/VideoModal";
import styles from "./VideoPreview.module.css";

type VideoPreviewProps = {
  videoKey: string | null;
  title: string;
};

const VideoPreview = ({ videoKey, title }: VideoPreviewProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!videoKey) return null;

  return (
    <>
      <div className={styles.preview} onClick={() => setIsModalOpen(true)}>
        <img
          src={`https://img.youtube.com/vi/${videoKey}/hqdefault.jpg`}
          alt={`${title} trailer`}
          className={styles.thumbnail}
        />
        <div className={styles.playButton}>
          <div className={styles.playIcon}>▶</div>
        </div>
        <div className={styles.overlay}>
          <span>Смотреть трейлер</span>
        </div>
      </div>
      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoKey={videoKey}
      />
    </>
  );
};

export default VideoPreview;
