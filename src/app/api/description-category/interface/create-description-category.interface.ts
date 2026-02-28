export interface CreateDescriptionCategory {
  name: string;
  description?: string | null;
  categoryTypes?: number[] | null;
  categories?: number | null;
  brand?: number[] | null;
  products?: number[] | null;
}
