export interface FilteredDescriptionCategory {
  id: number;
  name: string;
  categoryTypes: { id: number; name: string }[];
  brands: { id: number; name: string }[];
}
export interface FilteredContentCategory {
  id: number;
  name: string;
  categoryTypes: { id: number; name: string }[];
}
