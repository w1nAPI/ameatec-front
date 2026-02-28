import { ResponseBrandPrisma } from "@/app/api/brand/interface/response-brand-prisma.interface";

export interface BrandListProps {
  brands: ResponseBrandPrisma[];
  onSelect: (brand: ResponseBrandPrisma) => void;
  refresh: () => void;
  loading?: boolean;
}
