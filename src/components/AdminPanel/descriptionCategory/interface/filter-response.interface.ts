import { Option } from './option.interface';

export interface FilterResponse {
  products: Option[];
  brands: Option[];
  categories: Option[];
  types: Option[];
}
