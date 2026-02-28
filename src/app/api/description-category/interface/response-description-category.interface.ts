import { ResponseCategoryTypes } from "../../category-types/interface/response-category-types.interface";

export interface ResponseDescriptionCategory {
  id: number;
  ozonId: number | null;
  name: string;
  description: string | null;

  categoryId: number | null;

  createdAt: Date;
  updatedAt: Date;
  categoryTypes: ResponseCategoryTypes[];
  brands?: { id: number }[] | null;
  products?: { id: number }[] | null;
}
