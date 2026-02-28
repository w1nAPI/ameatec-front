import { ResponseVipBrandAll } from '@/app/api/vipBrand/interface/response-vip-brand-all.interface';

 
export interface VipBrandListProps {
  brands: ResponseVipBrandAll[];
  onSelect: (brand: ResponseVipBrandAll) => void;
  refresh: () => Promise<void> | void;
  loading?: boolean;
}
