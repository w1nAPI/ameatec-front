import { Dispatch, SetStateAction } from 'react';

export interface SidebarProps {
  token: string | null;
  admin: { name: string; role: string } | null;
  role: string | null;
  tab: string;
  setTab: Dispatch<SetStateAction<string>>; 
  logout: () => void;
  sidebarOpen?: boolean;
  setSidebarOpen?: (open: boolean) => void;
}
