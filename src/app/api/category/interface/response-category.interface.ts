import { ResponseContentBlock } from "../../content-block/interface/response-content-block.interface";
import { DescriptionCategoryPrisma } from "../../description-category/interface/description-category-prisma.interface";
import { CategoryType } from "../enum/category-type.enum";

export interface ResponseCategory {
  id: number;
  name: string;
  type?: CategoryType;
  image?: string;
  descriptionCategories?: DescriptionCategoryPrisma[];
  contentBlocks?: ResponseContentBlock[];
  updatedAt: Date;
  createdAt: Date;
}
