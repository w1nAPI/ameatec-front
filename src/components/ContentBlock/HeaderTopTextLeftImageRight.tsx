import React from "react";
import styles from "./HeaderStyles.module.css";
import { ResponseContentBlock } from "@/app/api/content-block/interface/response-content-block.interface";
import { imageEndpoints } from "@/app/api/config";

export const HeaderTopTextLeftImageRight: React.FC<{
  block: ResponseContentBlock;
}> = ({ block }) => {
  const getSrc = (img?: string) => {
    if (!img) return "/placeholder.png";
    try {
      if (typeof imageEndpoints !== "undefined" && imageEndpoints?.blog)
        return imageEndpoints.blog(img);
    } catch {}
    return img;
  };

  return (
    <section className={styles.leftImageTextRight}>
      {block.image && (
        <div className={styles.imageBlock}>
          <img
            src={getSrc(block.image)}
            alt={block.title ?? "image"}
            loading="lazy"
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.textBlock}>
        <h2 className={styles.title}>{block.title}</h2>
        <p className={styles.subtitle}>{block.text}</p>
      </div>
    </section>
  );
};
