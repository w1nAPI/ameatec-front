import { descriptionCategoryEndpoints } from "../config";
import { getAuthHeaders, getToken } from "../getAuthHeaders";
import { http } from "../http";
import { CreateDescriptionCategory } from "./interface/create-description-category.interface";
import { DescriptionCategoryPrisma } from "./interface/description-category-prisma.interface";
import { FullResponseDescriptionCategory } from "./interface/full-response-description-category.interface";
import { ResponseDescriptionCategoryWithCategories } from "./interface/response-description-category-with-category.interface";
import { UpdateDescriptionCategory } from "./interface/update-description-category.interface";

export const DescriptionCategoryApi = {
  create: async (
    dto: CreateDescriptionCategory,
    token?: string,
  ): Promise<FullResponseDescriptionCategory> => {
    const t = getToken(token);

    const { data } = await http.post(descriptionCategoryEndpoints.create, dto, {
      headers: getAuthHeaders(t),
    });

    return data;
  },

  getAll: async (): Promise<FullResponseDescriptionCategory[]> => {
    const { data } = await http.get(descriptionCategoryEndpoints.getAll);

    return data;
  },

  getAllWithoutCategory: async (): Promise<
    ResponseDescriptionCategoryWithCategories[]
  > => {
    const { data } = await http.get(
      descriptionCategoryEndpoints.getAllWithoutCategory,
    );
    return data;
  },

  getById: async (id: number | string): Promise<DescriptionCategoryPrisma> => {
    const { data } = await http.get(descriptionCategoryEndpoints.getById(id));

    return data;
  },

  filter: async (params: {
    productIds?: number[];
    brandIds?: number[];
    categoryIds?: number[];
    typeIds?: number[];
  }) => {
    const query = new URLSearchParams();

    if (params.productIds?.length)
      query.set("productIds", params.productIds.join(","));
    if (params.brandIds?.length)
      query.set("brandIds", params.brandIds.join(","));
    if (params.categoryIds?.length)
      query.set("categoryIds", params.categoryIds.join(","));
    if (params.typeIds?.length) query.set("typeIds", params.typeIds.join(","));

    const { data } = await http.get(
      `${descriptionCategoryEndpoints.filter}?${query.toString()}`,
    );
    return data;
  },

  update: async (
    id: number | string,
    dto: UpdateDescriptionCategory,
    token?: string,
  ): Promise<FullResponseDescriptionCategory> => {
    const t = getToken(token);

    const { data } = await http.put(
      descriptionCategoryEndpoints.update(id),
      dto,
      {
        headers: getAuthHeaders(t),
      },
    );

    return data;
  },

  delete: async (
    id: number | string,
    token?: string,
  ): Promise<DescriptionCategoryPrisma> => {
    const t = getToken(token);

    const { data } = await http.delete(
      descriptionCategoryEndpoints.delete(id),
      {
        headers: getAuthHeaders(t),
      },
    );

    return data;
  },
};
