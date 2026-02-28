export interface ResponseContentBlock {
  id: number;
  title: string;
  text: string;
  image: string;
  order: number;
  categoryId: number | null;
  layout: string;
  updatedAt: Date;
  createdAt: Date;
}
