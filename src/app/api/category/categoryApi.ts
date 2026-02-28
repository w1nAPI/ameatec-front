import axios from "axios";
import { CreateCategory } from "./interface/create-category.interface";
import { ResponseCategory } from "./interface/response-category.interface";
import { UpdateCategory } from "./interface/update-category.interface";
import { FilteredDescriptionCategory } from "./interface/filtered-description-category.interface";
import { categoryEndpoints } from "../config";
import { getAuthHeaders } from '../getAuthHeaders';

export const CategoryApi = {
  async create(
    dto: CreateCategory,
    file: File,
    token: string,
  ): Promise<ResponseCategory> {
    const formData = new FormData();
    Object.entries(dto).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => formData.append(key, String(v)));
      } else if (value !== undefined) {
        formData.append(key, String(value));
      }
    });
    formData.append("image", file);

    const { data } = await axios.post(categoryEndpoints.create, formData, {
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  async getAll(): Promise<ResponseCategory[]> {
    const { data } = await axios.get(categoryEndpoints.getAll);
    return data;
  },

  async getById(id: number): Promise<ResponseCategory> {
    const { data } = await axios.get(categoryEndpoints.getById(id));
    return data;
  },

  async update(
    id: number,
    dto: UpdateCategory,
    file: File | null,
    token: string,
  ): Promise<ResponseCategory> {
    const formData = new FormData();
    Object.entries(dto).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => formData.append(key, String(v)));
      } else if (value !== undefined) {
        formData.append(key, String(value));
      }
    });
    if (file) formData.append("image", file);

    const { data } = await axios.put(categoryEndpoints.update(id), formData, {
      headers: {
        ...getAuthHeaders(token),
        "Content-Type": "multipart/form-data",
      },
    });

    return data;
  },

  async delete(id: number, token: string): Promise<ResponseCategory> {
    const { data } = await axios.delete(categoryEndpoints.delete(id), {
      headers: getAuthHeaders(token),
    });
    return data;
  },

  async filter(id: number): Promise<FilteredDescriptionCategory[]> {
    const { data } = await axios.get(categoryEndpoints.filter(id));
    return data;
  },
};
