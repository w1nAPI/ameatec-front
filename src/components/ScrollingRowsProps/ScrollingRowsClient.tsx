"use client";
import React from "react";
import styles from "./ScrollingRowsProps.module.css";
import { imageEndpoints } from "@/app/api/config";
import type { ResponseVipBrandAll } from "@/app/api/vipBrand/interface/response-vip-brand-all.interface";

type Props = { brands: ResponseVipBrandAll[] };

const ScrollingRowsClient: React.FC<Props> = ({ brands }) => {
  const rows = 3;
  const visibleCount = 5;
  const placeholderImage = "/logo-footer.png";

  const getImages = () => {
    if (brands.length === 0)
      return Array.from({ length: visibleCount * 2 }, () => placeholderImage);
    const images = brands.map((b) => imageEndpoints.vipBrand(b.image));
    return Array.from(
      { length: visibleCount * 2 },
      (_, i) => images[i % images.length],
    );
  };

  const extendedImages = getImages();

  return (
    <div className={styles.container}>
      {[...Array(rows)].map((_, rowIndex) => (
        <div
          key={rowIndex}
          className={`${styles.row} ${rowIndex % 2 === 0 ? styles.leftToRight : styles.rightToLeft}`}
        >
          <div className={styles.inner}>
            {extendedImages.map((src, index) => (
              <div key={`${rowIndex}-${index}`} className={styles.imageWrapper}>
                <img
                  src={src}
                  alt={`brand-${index}`}
                  className={styles.brandImage}
                  onError={(e) => {
                    e.currentTarget.src = placeholderImage;
                    e.currentTarget.classList.add(styles.errorImage);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScrollingRowsClient;
