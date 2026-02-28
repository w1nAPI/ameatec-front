import { ResponseBrandAll } from '@/app/api/brand/interface/response-brand-all.interface';

 
export interface BrandUpdateFormProps {
  brand: ResponseBrandAll | null;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => Promise<void> | void;
}
