import { brandEndpoints } from "../config";
import { getAdmin, getAuthHeaders, getToken } from "../getAuthHeaders";
import { http } from "../http";
import { CreateBrandInterface } from "./interface/create-brand.interface";
import { ResponseBrandAll } from "./interface/response-brand-all.interface";
import { ResponseBrandPrisma } from "./interface/response-brand-prisma.interface";
import { ResponseBrand } from "./interface/response-brand.interface";
import { ResponseGetProduct } from "./interface/response-get-product-brand.interface";
import { UpdateBrandInterface } from "./interface/update-brand.interface";

export const BrandApi = {
  create: async (
    dto: CreateBrandInterface,
    image?: File,
    token?: string,
  ): Promise<ResponseBrand> => {
    const t = getToken(token);

    const formData = new FormData();
    Object.entries(dto).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (image) {
      formData.append("image", image);
    }

    const { data } = await http.post(brandEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  getAll: async (
    offset: number,
    limit: number,
  ): Promise<{ items: ResponseBrandAll[]; total: number }> => {
    const { data } = await http.get(brandEndpoints.getAll(offset, limit));
    return data;
  },

  findAllForEditing: async (): Promise<ResponseBrandPrisma[]> => {
    const { data } = await http.get(brandEndpoints.findAllForEditing());
    return data;
  },
  getById: async (id: string | number): Promise<ResponseBrand> => {
    const { data } = await http.get(brandEndpoints.getById(id));
    return data;
  },

  getByName: async (name: string): Promise<ResponseBrand> => {
    const { data } = await http.get(brandEndpoints.getByName(name));
    return data;
  },

  update: async (
    id: string | number,
    dto: UpdateBrandInterface,
    image?: File,
    token?: string,
  ): Promise<ResponseBrand> => {
    const t = token || getAdmin();

    const formData = new FormData();
    Object.entries(dto).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (image) {
      formData.append("image", image);
    }

    const { data } = await http.put(brandEndpoints.update(id), formData, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  delete: async (
    id: string | number,
    token?: string,
  ): Promise<ResponseBrand> => {
    const t = token || getAdmin();

    const { data } = await http.delete(brandEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });

    return data;
  },
  getCategories: async (
    brandId: number | string,
  ): Promise<{ id: number; name: string }[]> => {
    const { data } = await http.get(brandEndpoints.getCategories(brandId));
    return data;
  },

  getProducts: async (
    brandId: number | string,
    limit = 12,
    offset = 0,
  ): Promise<ResponseGetProduct[]> => {
    const { data } = await http.get(
      brandEndpoints.getProducts(brandId, limit, offset),
    );
    return data;
  },
};
