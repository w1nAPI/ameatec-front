import { ResponseCategoryTypes } from "@/app/api/category-types/interface/response-category-types.interface";

export interface CategoryTypeListProps {
  categories: ResponseCategoryTypes[];
  onSelect: (item: ResponseCategoryTypes) => void;
  refresh: () => Promise<void> | void;
  loading?: boolean;
}
