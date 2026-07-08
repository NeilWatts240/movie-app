import { useState } from "react";
import styles from "./ParallaxBackground.module.css";

type ParallaxBackgroundProps = {
  imageUrl: string;
  children: React.ReactNode;
  zoom?: number;
  overlay?: "dark" | "light" | "none";
};

const ParallaxBackground = ({
  imageUrl,
  children,
  zoom = 2,
  overlay = "dark",
}: ParallaxBackgroundProps) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const x = clientX / innerWidth;
    const y = clientY / innerHeight;

    setMousePos({ x, y });
  };

  const bgX = 50 + (mousePos.x - 0.5) * 32;
  const bgY = 50 + (mousePos.y - 0.5) * 32;

  const overlayClass = {
    dark: styles.overlayDark,
    light: styles.overlayLight,
    none: "",
  }[overlay];

  return (
    <div
      className={styles.background}
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: `${zoom * 100}%`,
        backgroundPosition: `${bgX}% ${bgY}%`,
      }}
      onMouseMove={handleMouseMove}
    >
      {overlay !== "none" && <div className={overlayClass} />}
      {children}
    </div>
  );
};

export default ParallaxBackground;
