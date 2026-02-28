import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

export interface CategoryUpdateFormProps {
  category: ResponseCategory;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => void;
}
