import { http } from "../http";
import { contentBlockEndpoints } from "../config";
import { CreateContentBlock } from "./interface/create-content-block.interface";
import { UpdateContentBlock } from "./interface/update-content-block.interface";
import { ResponseContentBlock } from "./interface/response-content-block.interface";
import { getAuthHeaders, getToken } from "../getAuthHeaders";

export const ContentBlockApi = {
  getAll: async (): Promise<ResponseContentBlock[]> => {
    const { data } = await http.get(contentBlockEndpoints.getAll);
    return data;
  },

  getById: async (id: number | string): Promise<ResponseContentBlock> => {
    const { data } = await http.get(contentBlockEndpoints.getById(id));
    return data;
  },

  getAllWithoutCategory: async (): Promise<ResponseContentBlock[]> => {
    const { data } = await http.get(
      contentBlockEndpoints.getAllWithoutCategory,
    );
    return data;
  },
  getByCategoryId: async (
    categoryId: number | string,
  ): Promise<ResponseContentBlock[]> => { 
    const { data } = await http.get(
      contentBlockEndpoints.getByCategoryId(categoryId),
    );
    return data;
  },
  create: async (
    dto: CreateContentBlock,
    file: File,
    token?: string,
  ): Promise<ResponseContentBlock> => {
    const t = getToken(token);
    const formData = new FormData();
    formData.append("title", dto.title);
    formData.append("text", dto.text);
    formData.append("layout", dto.layout);
    if (dto.categoryId !== undefined)
      formData.append("categoryId", dto.categoryId.toString());
    formData.append("image", file);

    const { data } = await http.post(contentBlockEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  },

  update: async (
    id: number | string,
    dto: UpdateContentBlock,
    file?: File,
    token?: string,
  ): Promise<ResponseContentBlock> => {
    const t = getToken(token);
    const formData = new FormData();
    if (dto.title !== undefined) formData.append("title", dto.title);
    if (dto.text !== undefined) formData.append("text", dto.text);
    if (dto.layout !== undefined) formData.append("layout", dto.layout);
    if (dto.categoryId !== undefined)
      formData.append("categoryId", dto.categoryId.toString());
    if (dto.order !== undefined) formData.append("order", dto.order.toString());
    if (file) formData.append("image", file);

    const { data } = await http.put(
      contentBlockEndpoints.update(id),
      formData,
      {
        headers: {
          ...getAuthHeaders(t),
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return data;
  },

  delete: async (
    id: number | string,
    token?: string,
  ): Promise<{ id: number }> => {
    const t = getToken(token);
    const { data } = await http.delete(contentBlockEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });
    return data;
  },
};
