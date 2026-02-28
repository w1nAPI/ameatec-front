"use client";

import React, { useEffect, useState } from "react";
import styles from "./blog-details.module.css";
import { ResponseBlog } from "@/app/api/blog/interface/response-blog.interface";
import { BlogApi } from "@/app/api/blog/BlogApi";
import { imageEndpoints } from "@/app/api/config";

export default function BlogDetailsClient({ id }: { id: string }) {
  const [blog, setBlog] = useState<ResponseBlog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    BlogApi.getById(id)
      .then((data) => {
        if (!mounted) return;
        setBlog(data);
      })
      .catch((err) => {
        console.error("Blog fetch error:", err);
        if (!mounted) return;
        setError("Не удалось загрузить статью.");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.skeletonHero} />
        <div className={styles.skeletonTitle} />
        <div className={styles.skeletonParagraph} />
        <div className={styles.skeletonParagraph} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.error}>Статья не найдена.</div>
      </div>
    );
  }

  const paragraphs = String(blog.text ?? "")
    .split(/\n{1,}/)
    .filter(Boolean);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <img
            src={imageEndpoints.blog(blog.image)}
            alt={blog.title}
            loading="lazy"
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
          />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>{blog.title}</h1>

          <div className={styles.meta}>
            Опубликовано: {new Date(blog.createdAt).toLocaleDateString()}
          </div>

          <div className={styles.text}>
            {paragraphs.length > 0 ? (
              paragraphs.map((p, i) => <p key={i}>{p}</p>)
            ) : (
              <p>{blog.shortText ?? ""}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
