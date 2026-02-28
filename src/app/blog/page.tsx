import BlogList from "./BlogList";
import { BlogApi } from "../api/blog/BlogApi";
 
export const revalidate = 86400;

export default async function BlogPage() {
  const blogs = await BlogApi.getAll(0, 12);

  return <BlogList initialBlogs={blogs} />;
}
