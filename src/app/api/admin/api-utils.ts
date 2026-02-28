import { adminEndpoints } from "../config";
import { http } from "../http";
import axios from "axios";
import { AdminResponseData } from "./interface/admin-response-data.interface";
import { UpdateAdminInterface } from "./interface/update-admin.interface";
import { AdminSession } from "./interface/admin-session.interface";
import { UpdateHolder } from "./interface/update-holder.interface";
import { LoginAdmin } from "./interface/login-admin.interface";
import { RegisterAdmin } from "./interface/register-admin.interface";
import { getAdmin, getAuthHeaders, getToken } from "../getAuthHeaders";

export const AdminApi = {
  login: async (
    dto: LoginAdmin,
  ): Promise<{
    accessToken: string;
    admin: AdminResponseData;
    sessionToken: string;
  }> => {
    const { data } = await http.post(adminEndpoints.login, dto);
    if (data?.accessToken) {
      localStorage.setItem("admin_token", data.accessToken);
      localStorage.setItem("admin", JSON.stringify(data.admin));
      localStorage.setItem("admin_sessionToken", data.sessionToken);
    }
    return data;
  },

  checkFreshToken: async (
    token?: string,
  ): Promise<{ valid: true } | { valid: false }> => {
    const t = getToken(token);
    if (!t) return { valid: false };
    try {
      const { data } = await http.get(adminEndpoints.validate, {
        headers: getAuthHeaders(t),
      });
      return { valid: data.valid };
    } catch {
      return { valid: false };
    }
  },

  register: async (
    dto: RegisterAdmin,
    token?: string,
  ): Promise<AdminResponseData> => {
    const t = getToken(token);
    const { data } = await http.post(adminEndpoints.register, dto, {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  getAll: async (token?: string): Promise<AdminResponseData[]> => {
    const t = getToken(token);
    const { data } = await http.get(adminEndpoints.getAll, {
      headers: getAuthHeaders(t),
    });
    return data.admins || data || [];
  },

  update: async (
    id: string,
    dto: UpdateAdminInterface,
    token?: string,
  ): Promise<AdminResponseData> => {
    const t = getToken(token);
    const { data } = await http.patch(adminEndpoints.update(id), dto, {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  delete: async (id: string, token?: string): Promise<{ id: string }> => {
    const t = getToken(token);
    const { data } = await http.delete(adminEndpoints.delete(id), {
      headers: getAuthHeaders(t),
    });
    return data;
  },

  logout: async (): Promise<void> => {
    const accessToken = getAdmin();
    const sessionToken = localStorage.getItem("admin_sessionToken");

    try {
      if (accessToken && sessionToken) {
        await http.delete(`${adminEndpoints.logout}/${sessionToken}`, {
          headers: getAuthHeaders(accessToken),
        });
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        console.error("Ошибка при logout:", err.response?.data ?? err.message);
      } else if (err instanceof Error) {
        console.error("Ошибка при logout:", err.message);
      } else {
        console.error("Ошибка при logout:", err);
      }
    } finally {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin");
      localStorage.removeItem("admin_sessionToken");
      window.location.href = "/admin/login";
    }
  },

  getAllSessions: (
    token: string,
  ): Promise<{ adminId: string; sessions: AdminSession[] }[]> =>
    http.get(adminEndpoints.sessionsAll, {
      headers: getAuthHeaders(token),
    }),

  getSessionsForAdmin: (
    adminId: string,
    token: string,
  ): Promise<AdminSession[]> =>
    http.get(adminEndpoints.sessionsByAdmin(adminId), {
      headers: getAuthHeaders(token),
    }),

  revokeSession: (tokenId: string, token: string): Promise<void> =>
    http.delete(adminEndpoints.revokeSession(tokenId), {
      headers: getAuthHeaders(token),
    }),

  revokeAllForAdmin: (adminId: string, token: string): Promise<void> =>
    http.delete(adminEndpoints.revokeAllSessions(adminId), {
      headers: getAuthHeaders(token),
    }),

  holderUpdate: async (
    id: string | number,
    dto: UpdateHolder,
    token?: string,
  ): Promise<AdminResponseData> => {
    const t = getToken(token);

    const { data } = await http.patch(adminEndpoints.updateHolder(id), dto, {
      headers: getAuthHeaders(t),
    });

    return data;
  },
};
