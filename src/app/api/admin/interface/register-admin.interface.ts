import { AdminRole } from "../type/AdminRole.type";

export interface RegisterAdmin {
  email: string;
  password: string;
  name: string;
  role: AdminRole;
}
