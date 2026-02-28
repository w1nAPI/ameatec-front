export interface FullResponseDescriptionCategory {
  id: number;
  ozonId?: number | null;
  name: string;
  description?: string | null;
  categoryId?: number | null;
  createdAt: Date;
  updatedAt: Date;
  categoryTypes: number[];
  products?: number[] | null;
  brands: number[];
}
