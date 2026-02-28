import { AdminRole } from '../type/AdminRole.type';

 

export class UpdateAdminInterface {
  email?: string;

  name?: string;

  password?: string;

  role?: AdminRole;
}
