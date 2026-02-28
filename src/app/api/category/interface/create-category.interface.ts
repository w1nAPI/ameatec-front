import { CategoryType } from "../enum/category-type.enum";

export interface CreateCategory {
  name: string;
  type: CategoryType;
  contentBlocks: number[];
  descriptionCategories: number[];
}
