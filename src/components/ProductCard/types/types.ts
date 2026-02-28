import { ResponseProduct } from '@/app/api/product/interface/response-product';

export type Props = {
  product: ResponseProduct;
  onDetails?: (product: ResponseProduct) => void;
  className?: string;
};

export type Category = {
  id: number;
  name: string;
  products?: ResponseProduct[];
};

export type BrandProductsResponse = {
  categories: Category[];
};
