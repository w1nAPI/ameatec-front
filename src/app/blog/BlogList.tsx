"use client";
import Link from "next/link";
import { useState } from "react";
import styles from "./blog.module.css";
import { ResponseBlogAll } from "../api/blog/interface/response-blog-all.interface.";
import { imageEndpoints } from "../api/config";
import { BlogApi } from "../api/blog/BlogApi";

type Props = { initialBlogs: ResponseBlogAll[] };

export default function BlogList({ initialBlogs }: Props) {
  const [blogs, setBlogs] = useState<ResponseBlogAll[]>(initialBlogs);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadMore = async () => {
    setLoading(true);
    const nextBlogs = await BlogApi.getAll(page * 12, 12);
    setBlogs((prev) => [...prev, ...nextBlogs]);
    setPage((prev) => prev + 1);
    setLoading(false);
  };

  const makeShort = (b: ResponseBlogAll, max = 220) => {
    if (b.shortText && b.shortText.trim().length > 0) return b.shortText;
    return "";
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Блог</h1>
      <div className={styles.grid}>
        {blogs.map((blog) => {
          const excerpt = makeShort(blog);
          const full = blog.shortText ?? "";

          return (
            <Link
              href={`/blog/${blog.id}`}
              key={blog.id}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={imageEndpoints.blog(blog.image)}
                  alt={blog.title}
                  loading="lazy"
                  onError={(e) =>
                    ((e.currentTarget as HTMLImageElement).src =
                      "/placeholder.png")
                  }
                />
              </div>

              <div className={styles.content}>
                <h2 className={styles.cardTitle}>{blog.title}</h2>

                <p className={styles.excerpt} title={full}>
                  {excerpt}
                </p>

                <div className={styles.footer}>
                  <span className={styles.date}>
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <button onClick={loadMore} disabled={loading} className={styles.loadMore}>
        {loading ? "Загрузка..." : "Показать еще"}
      </button>
    </div>
  );
}
