import { AdminRole } from '@/app/api/admin/type/AdminRole.type';

 export interface AdminsTabProps {
  setMessage: (msg: string) => void;
  currentRole: AdminRole | null;
}
