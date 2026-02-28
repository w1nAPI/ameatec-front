import { Option } from '@/components/AdminPanel/descriptionCategory/interface/option.interface';

export type FilterApiClient = {
  getFilteredOptionsFull: (params: {
    categoryId?: number;
    descriptionCategoryId?: number;
    typeId?: number;
    brandId?: number;
  }) => Promise<{
    categories: Option[];
    descriptionCategories: Option[];
    types: Option[];
    brands: Option[];
  }>;
};
