"use client";

import React, { useRef, useState, useEffect } from "react";
import styles from "./BlogSection.module.css";
import CustomButton from "../CustomButton/CustomButton";
import { imageEndpoints } from "@/app/api/config";
import { BlogItem } from './interface/blog-item.interface';

const GAP_PX = 20;


type Props = { blogs: BlogItem[] };

const BlogSectionClient: React.FC<Props> = ({ blogs }) => {
  const [cardsToShow, setCardsToShow] = useState(3);
  const [startIndex, setStartIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setCardsToShow(window.innerWidth > 1350 ? 3 : 1);
      setStartIndex(0);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!blogs || blogs.length === 0) return null;

  const [mainCard, ...otherCards] = blogs;
  const maxIndex = Math.max(otherCards.length - cardsToShow, 0);
  const next = () => setStartIndex((i) => Math.min(i + 1, maxIndex));
  const prev = () => setStartIndex((i) => Math.max(i - 1, 0));
  const visibleCards = otherCards.slice(startIndex, startIndex + cardsToShow);
  const showArrows = otherCards.length > cardsToShow;
  const totalGaps = (cardsToShow - 1) * GAP_PX;
  const cardWidth = `calc((100% - ${totalGaps}px) / ${cardsToShow})`;

  return (
    <section className={styles.blog_section}>
      <h1>БЛОГ</h1>
      <div className={styles.main_card}>
        <div className={styles.main_left}>
          <img
            src={imageEndpoints.blog(mainCard.image)}
            alt={mainCard.title}
            className={styles.main_img}
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
          />
        </div>
        <div className={styles.main_right}>
          <h3>{mainCard.title}</h3>
          <p className={styles.main_sub}>{mainCard.shortText}</p>
          <div className={styles.blog_btn}>
            <CustomButton
              buttonText="ЧИТАТЬ ДАЛЬШЕ"
              buttonLink={`/blog/${mainCard.id}`}
            />
          </div>
        </div>
      </div>

      <h2 className={styles.sub_header}>Блог</h2>
      <div className={styles.slider_container}>
        {showArrows && (
          <button
            className={styles.arrowBtn}
            onClick={prev}
            disabled={startIndex === 0}
          >
            ←
          </button>
        )}
        <div className={styles.cards_wrapper} ref={wrapperRef}>
          <div className={styles.cards_row}>
            {visibleCards.map((card, index) => (
              <div
                className={`${styles.card} ${styles.card_animated}`}
                key={card.id}
                style={{
                  flex: `0 0 ${cardWidth}`,
                  maxWidth: cardWidth,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className={styles.card_image_wrap}>
                  <img
                    src={imageEndpoints.blog(card.image)}
                    alt={card.title}
                    className={styles.card_img}
                    onError={(e) =>
                      ((e.currentTarget as HTMLImageElement).src =
                        "/placeholder.png")
                    }
                  />
                </div>
                <div className={styles.card_content}>
                  <h3 className={styles.card_title}>
                    {card.shortText.length > 100
                      ? card.shortText.slice(0, 97) + "..."
                      : card.shortText}
                  </h3>
                  <div className={styles.blog_btn}>
                    <CustomButton
                      buttonText="ЧИТАТЬ ДАЛЬШЕ"
                      buttonLink={`/blog/${card.id}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {showArrows && (
          <button
            className={styles.arrowBtn}
            onClick={next}
            disabled={startIndex >= maxIndex}
          >
            →
          </button>
        )}
      </div>
    </section>
  );
};

export default BlogSectionClient;
