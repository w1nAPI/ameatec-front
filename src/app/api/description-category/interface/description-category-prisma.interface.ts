export type DescriptionCategoryPrisma = {
  id: number;
  ozonId?: number | null;
  name: string;
  description: string | null;
  categoriesId?: number | null;
  createdAt: Date;
  updatedAt: Date;
  categoryTypes?: { id: number }[] | null;
  brands?: { id: number }[] | null;
  products?: { id: number }[] | null;
};
