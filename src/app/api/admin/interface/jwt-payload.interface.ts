import { AdminRole } from "../type/AdminRole.type";

export interface JwtPayload {
  sub?: string;
  email?: string;
  role?: AdminRole;
  iat?: number;
  exp?: number;
}
