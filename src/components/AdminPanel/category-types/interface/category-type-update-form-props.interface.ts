 import { ResponseCategoryTypes } from "@/app/api/category-types/interface/response-category-types.interface";

export interface CategoryTypeUpdateFormProps {
  category: ResponseCategoryTypes;
  onUpdated: () => Promise<void> | void;
  onDeleted?: () => void;
}
