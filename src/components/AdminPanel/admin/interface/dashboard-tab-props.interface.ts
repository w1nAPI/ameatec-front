import { AdminRole } from "@/app/api/admin/type/AdminRole.type";

export interface DashboardTabProps {
  setMessage: (msg: string) => void;
  refreshAdmins: () => void;
  adminRole: AdminRole | null;
}
