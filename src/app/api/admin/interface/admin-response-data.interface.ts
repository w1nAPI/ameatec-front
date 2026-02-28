import { AdminRole } from '../type/AdminRole.type';
 
export interface AdminResponseData {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
}
