import React from "react";
import styles from "./SidebarSection.module.css";

type SidebarSectionProps<T> = {
  title: string;
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  emptyMessage?: string;
};

const SidebarSection = <T,>({
  title,
  items,
  renderItem,
  emptyMessage = "Нет данных",
}: SidebarSectionProps<T>) => {
  return (
    <div className={styles.sidebarSection}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.list}>
        {items.length === 0 ? (
          <p className={styles.empty}>{emptyMessage}</p>
        ) : (
          items.map((item, index) => renderItem(item, index))
        )}
      </div>
    </div>
  );
};

export default SidebarSection;
