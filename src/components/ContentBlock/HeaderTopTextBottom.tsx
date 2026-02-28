import React from "react";
import styles from "./HeaderStyles.module.css";
import { ResponseContentBlock } from "@/app/api/content-block/interface/response-content-block.interface";
import { imageEndpoints } from "@/app/api/config";

export const HeaderTopTextBottom: React.FC<{ block: ResponseContentBlock }> = ({
  block,
}) => {
  const getSrc = (img?: string) => {
    if (!img) return "/placeholder.png";
    try {
      return imageEndpoints?.blog?.(img) ?? img;
    } catch {
      return img;
    }
  };

  return (
    <section className={styles.headerTopTextBottom}>
      <div className={styles.headerContent}>
        <h2 className={styles.title}>{block.title}</h2>
        <p className={styles.subtitle}>{block.text}</p>
      </div>

      {block.image && (
        <div className={styles.fullImageWrap}>
          <img
            src={getSrc(block.image)}
            alt={block.title ?? "image"}
            loading="lazy"
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
            className={styles.fullImage}
          />
        </div>
      )}
    </section>
  );
};
