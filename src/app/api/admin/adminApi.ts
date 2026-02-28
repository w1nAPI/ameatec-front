import axios from "axios";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { AdminRole } from "./type/AdminRole.type";

const api = axios.create({ baseURL: "/admin" });

export function setAuth(token: string | null): void {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

interface AdminJwtPayload extends JwtPayload {
  role: AdminRole;
}

export function decodeRole(token: string | null): AdminRole | null {
  if (!token) return null;

  try {
    const payload = jwtDecode<AdminJwtPayload>(token);
    return payload.role ?? null;
  } catch {
    return null;
  }
}

export default api;
