import { http } from "../http";
import { storedFileEndpoints } from "../config";
import { StoredFile } from "./interface/stored-file.interface";
import { getAuthHeaders, getToken } from "../getAuthHeaders";

export const StoredFileApi = {
  getAll: async (): Promise<StoredFile[]> => {
    const { data } = await http.get(storedFileEndpoints.getAll);
    return data;
  },

  getById: async (id: number | string): Promise<StoredFile> => {
    const { data } = await http.get(storedFileEndpoints.getById(id));
    return data;
  },

  switchById: async (
    id: number | string,
    token?: string,
  ): Promise<{ status: string }> => {
    const t = getToken(token);
    const { data } = await http.get(storedFileEndpoints.switchById(id), {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  switchAll: async (
    token?: string,
  ): Promise<{ status: string; result: boolean }> => {
    const t = getToken(token);
    const { data } = await http.get(storedFileEndpoints.switchAll, {
      headers: getAuthHeaders(t),
    });
    return data;
  },
};
