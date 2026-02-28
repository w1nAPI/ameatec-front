export interface ResponseCategoryTypes {
  id: number;
  name: string;
  ozonId: number | null;
  createdAt: Date;
  updatedAt: Date;
  descriptionCategory?: { id: number }[] | null;
}
