import { http } from "../http";
import { ozonEndpoints } from "../config";
import { getAuthHeaders, getToken } from "../getAuthHeaders";

export const OzonApi = {
  getAll: async (token?: string): Promise<boolean> => {
    const t = getToken(token);
    const { data } = await http.get(ozonEndpoints.getAll, {
      headers: getAuthHeaders(t),
    });
    return !!data;
  },

  updatePrices: async (token?: string): Promise<{ success: boolean }> => {
    const t = getToken(token);
    await http.get(ozonEndpoints.updatePrices, {
      headers: getAuthHeaders(t),
    });
    return { success: true };
  },

  toggleCron: async (
    token?: string,
  ): Promise<{ success: boolean; enabled: boolean }> => {
    const t = getToken(token);
    const { data } = await http.get<{ success: boolean; enabled: boolean }>(
      ozonEndpoints.toggleCron,
      { headers: getAuthHeaders(t) },
    );
    return data;
  },

  getCronStatus: async (token?: string): Promise<{ enabled: boolean }> => {
    const t = getToken(token);
    const { data } = await http.get<{ enabled: boolean }>(
      ozonEndpoints.cronStatus,
      {
        headers: getAuthHeaders(t),
      },
    );
    return data;
  },
};
