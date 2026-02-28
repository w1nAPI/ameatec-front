import { ResponseVipBrandAll } from '@/app/api/vipBrand/interface/response-vip-brand-all.interface';

 
export interface VipBrandUpdateFormProps {
  brand: ResponseVipBrandAll;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => Promise<void> | void;
}
