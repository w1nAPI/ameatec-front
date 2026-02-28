import { ResponseBlogAll } from '@/app/api/blog/interface/response-blog-all.interface.';

export type BlogUpdateFormProps = {
  blog: ResponseBlogAll;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => void;
};
