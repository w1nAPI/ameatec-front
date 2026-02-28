import { CategoryType } from "../enum/category-type.enum";

export class UpdateCategory {
  name?: string;
  type?: CategoryType;
  contentBlocks?: number[];
  descriptionCategories?: number[];
}
