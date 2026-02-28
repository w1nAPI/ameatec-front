 import { vipBrandEndpoints } from "../config";
import { http } from "../http";
import { CreateVipBrand } from "./interface/create-vip-brand.interface";
import { UpdateVipBrand } from "./interface/update-vip-brand.interface";
import { ResponseVipBrand } from "./interface/response-vip-brand.interface";
import { ResponseVipBrandAll } from "./interface/response-vip-brand-all.interface";
import { getAuthHeaders, getToken } from "../getAuthHeaders";

export const VipBrandApi = {
  create: async (
    dto: CreateVipBrand,
    image: File,
    token?: string,
  ): Promise<ResponseVipBrand> => {
    const t = getToken(token);

    const formData = new FormData();
    formData.append("title", dto.title); 

    if (image) {
      formData.append("image", image);  
    }

    const { data } = await http.post(vipBrandEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  getAll: async (): Promise<ResponseVipBrandAll[]> => {
    const { data } = await http.get(vipBrandEndpoints.getAll());
    return data;
  },

  getById: async (id: number): Promise<ResponseVipBrand> => {
    const { data } = await http.get(vipBrandEndpoints.getById(id));
    return data;
  },

  update: async (
    id: number,
    dto: UpdateVipBrand,
    file?: File,
    token?: string,
  ): Promise<ResponseVipBrand> => {
    const t = getToken(token);
    const formData = new FormData();
    if (dto.title !== undefined) formData.append("title", dto.title);
    if (file) formData.append("image", file);

    const { data } = await http.patch(vipBrandEndpoints.update(id), formData, {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  delete: async (id: number, token?: string): Promise<ResponseVipBrand> => {
    const t = getToken(token);
    const { data } = await http.delete(vipBrandEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });
    return data;
  },
};
