import { ResponseBlogAll } from '@/app/api/blog/interface/response-blog-all.interface.';

export type BlogListProps = {
  blogs: ResponseBlogAll[];
  onSelect: (blog: ResponseBlogAll) => void;
  refresh: () => Promise<void> | void;
  loading?: boolean;
};
