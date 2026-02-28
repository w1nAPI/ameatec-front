import { http } from "../http";
import { blogEndpoints } from "../config";
import { CreateBlog } from "./interface/create-blog.interface";
import { ResponseBlog } from "./interface/response-blog.interface";
import { ResponseBlogAll } from "./interface/response-blog-all.interface.";
import { UpdateBlog } from "./interface/update-blog.interface";
import { getToken, getAuthHeaders } from "../getAuthHeaders";

export const BlogApi = {
  getAll: async (offset = 0, limit = 12): Promise<ResponseBlogAll[]> => {
    const { data } = await http.get(blogEndpoints.getAll(offset, limit));
    return data;
  },

  getById: async (id: number | string): Promise<ResponseBlog> => {
    const { data } = await http.get(blogEndpoints.getById(id));
    return data;
  },

  create: async (
    dto: CreateBlog,
    image: File,
    token?: string,
  ): Promise<ResponseBlog> => {
    const t = getToken(token);
    const formData = new FormData();
    formData.append("title", dto.title);
    formData.append("text", dto.text);
    formData.append("image", image);

    const { data } = await http.post(blogEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  update: async (
    id: number | string,
    dto: UpdateBlog,
    image?: File,
    token?: string,
  ): Promise<ResponseBlog> => {
    const t = getToken(token);
    const formData = new FormData();
    if (dto.title !== undefined) formData.append("title", dto.title);
    if (dto.text !== undefined) formData.append("text", dto.text);
    if (image) formData.append("image", image);

    const { data } = await http.patch(blogEndpoints.update(id), formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  delete: async (
    id: number | string,
    token?: string,
  ): Promise<{ id: number }> => {
    const t = getToken(token);
    const { data } = await http.delete(blogEndpoints.delete(id), {
      headers: { ...getAuthHeaders(t) },
    });
    return data;
  },
};
