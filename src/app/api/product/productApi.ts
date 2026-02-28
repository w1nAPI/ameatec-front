import { http } from "../http";
import { productEndpoints } from "../config";
import { CreateProduct } from "./interface/product-create.interface";
import { UpdateProductDto } from "./interface/product-update.interface";
import { ResponseAllProduct } from "./interface/response-all-product.interface";
import { ResponseProduct } from "./interface/response-product";
import { SearchQuery } from "./interface/search-query.interface";
import { getAuthHeaders, getToken } from "../getAuthHeaders";

export const ProductApi = {
  getAll: async (offset = 0, limit = 20): Promise<ResponseAllProduct> => {
    const { data } = await http.get(productEndpoints.getAll(offset, limit));
    return data;
  },

  getById: async (id: number): Promise<ResponseProduct> => {
    const { data } = await http.get(productEndpoints.getById(id));
    return data;
  },

  findUnlinked: async (offset = 0, limit = 20): Promise<ResponseAllProduct> => {
    const { data } = await http.get(
      `${productEndpoints.unlinked}?offset=${offset}&limit=${limit}`,
    );
    return data;
  },

  filter: async (dto: SearchQuery): Promise<ResponseAllProduct> => {
    const { data } = await http.get(productEndpoints.filter, {
      params: { ...dto },
    });
    return data;
  },

  searchProducts: async (dto: SearchQuery): Promise<ResponseAllProduct> => {
    const { data } = await http.post(productEndpoints.search, dto);
    return data;
  },

  searchMissingRelations: async (
    dto: SearchQuery,
  ): Promise<ResponseAllProduct> => {
    const { data } = await http.post(
      productEndpoints.searchMissingRelations,
      dto,
    );
    return data;
  },

  create: async (
    dto: CreateProduct | FormData,
    token?: string,
  ): Promise<ResponseProduct> => {
    const t = getToken(token);
    const { data } = await http.post(productEndpoints.create, dto, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  },

  update: async (
    id: number,
    dto: UpdateProductDto | FormData,
    token?: string,
  ): Promise<ResponseProduct> => {
    const t = getToken(token);
    const { data } = await http.patch(productEndpoints.update(id), dto, {
      headers: {
        ...getAuthHeaders(t),
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  },
  
  delete: async (id: number, token?: string): Promise<ResponseProduct> => {
    const t = getToken(token);
    const { data } = await http.delete(productEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  getFilteredOptions: async (params: {
    brandIds?: number[];
    descriptionCategoryIds?: number[];
    typeIds?: number[];
  }): Promise<{
    brands: { id: number; name: string }[];
    descriptionCategories: { id: number; name: string }[];
    types: { id: number; name: string }[];
  }> => {
    const query = new URLSearchParams();

    if (params.brandIds?.length) {
      query.append("brandIds", params.brandIds.join(","));
    }
    if (params.descriptionCategoryIds?.length) {
      query.append(
        "descriptionCategoryIds",
        params.descriptionCategoryIds.join(","),
      );
    }
    if (params.typeIds?.length) {
      query.append("typeIds", params.typeIds.join(","));
    }

    const { data } = await http.get(
      `${productEndpoints.filteredOptions}?${query.toString()}`,
    );

    return {
      brands: data.brands ?? [],
      descriptionCategories: data.descriptionCategories ?? [],
      types: data.types ?? [],
    };
  },
  searchFilteredProducts: async (params: {
    q?: string;
    descriptionCategoryId?: number;
    typeId?: number;
    brandId?: number;
    categoryId?: number;
    limit?: number;
    offset?: number;
  }): Promise<ResponseAllProduct> => {
    const { data } = await http.get(productEndpoints.search, {
      params,
    });

    return data;
  },

  getFilteredOptionsFull: async (params: {
    typeId?: number;
    brandId?: number;
    descriptionCategoryId?: number;
    categoryId?: number;
  }): Promise<{
    brands: { id: number; name: string }[];
    descriptionCategories: { id: number; name: string }[];
    types: { id: number; name: string }[];
    categories: { id: number; name: string }[];
  }> => {
    const { data } = await http.get(productEndpoints.filteredOptionsFull, {
      params,
    });

    return {
      brands: data.brands ?? [],
      descriptionCategories: data.descriptionCategories ?? [],
      types: data.types ?? [],
      categories: data.categories ?? [],
    };
  },
};
