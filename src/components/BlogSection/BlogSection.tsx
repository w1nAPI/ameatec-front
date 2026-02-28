import React from "react";
import { BlogApi } from "@/app/api/blog/BlogApi";
import BlogSectionClient from "./BlogSection.client";
import { BlogItem } from "./interface/blog-item.interface";

export const revalidate = 60;

const BlogSection = async () => {
  let blogs: BlogItem[] = [];
  try {
    const response = await BlogApi.getAll(0, 12);
    blogs = response.map((item) => ({
      id: item.id,
      image: item.image,
      title: item.title,
      shortText: item.shortText,
    }));
  } catch (err) {
    console.error("Ошибка загрузки блогов (server):", err);
  }

  return <BlogSectionClient blogs={blogs} />;
};

export default BlogSection;
