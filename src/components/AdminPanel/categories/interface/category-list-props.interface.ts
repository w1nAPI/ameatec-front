import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

export interface CategoryListProps {
  items: ResponseCategory[];
  onSelect: (item: ResponseCategory) => void;
  refresh: () => Promise<void> | void;
  loading?: boolean;
}
