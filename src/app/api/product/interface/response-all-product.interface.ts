import { ResponseProduct } from './response-product';

export interface ResponseAllProduct {
  items: ResponseProduct[];
  total: number;
}
