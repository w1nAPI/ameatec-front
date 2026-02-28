import { categoryTypesEndpoints } from "../config";
import { getAdmin, getAuthHeaders, getToken } from "../getAuthHeaders";
import { http } from "../http";
import { CreateCategoryType } from "./interface/create-category-type.interface";
import { FullResponseCategoryTypes } from "./interface/full-response-category-types.interface";
import { ResponseCategoryTypes } from "./interface/response-category-types.interface";
import { UpdateCategoryType } from "./interface/update-category-type.interface";

export const CategoryTypesApi = {
  create: async (
    dto: CreateCategoryType,
    token?: string,
  ): Promise<FullResponseCategoryTypes> => {
    const t = getToken(token);

    const { data } = await http.post(categoryTypesEndpoints.create, dto, {
      headers: getAuthHeaders(t),
    });

    return data;
  },

  getAll: async (): Promise<ResponseCategoryTypes[]> => {
    const { data } = await http.get(categoryTypesEndpoints.getAll);
    return data;
  },
  getUnlinked: async (): Promise<ResponseCategoryTypes[]> => {
    const { data } = await http.get(`${categoryTypesEndpoints.unlinked}`);
    return data;
  },

  getById: async (id: string | number): Promise<FullResponseCategoryTypes> => {
    const { data } = await http.get(categoryTypesEndpoints.getById(id));
    return data;
  },

  update: async (
    id: string | number,
    dto: UpdateCategoryType,
    token?: string,
  ): Promise<FullResponseCategoryTypes> => {
    const t = token || getAdmin();

    const { data } = await http.put(categoryTypesEndpoints.update(id), dto, {
      headers: getAuthHeaders(t),
    });

    return data;
  },

  delete: async (
    id: string | number,
    token?: string,
  ): Promise<FullResponseCategoryTypes> => {
    const t = token || getAdmin();

    const { data } = await http.delete(categoryTypesEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });

    return data;
  },
  getByIds: async (
    ids: number[],
    token?: string,
  ): Promise<FullResponseCategoryTypes[]> => {
    const t = token || getAdmin();

    const { data } = await http.post(
      categoryTypesEndpoints.byIds,
      { ids },
      {
        headers: getAuthHeaders(t),
      },
    );

    return data;
  },
};
