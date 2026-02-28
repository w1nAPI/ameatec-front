export interface ResponseBrandPrisma {
  id: number;
  name: string;
  description: string;
  slogan: string;
  color: string;
  image: string;
  updatedAt: Date;
  createdAt: Date;
  descriptionCategories?: {
    id: number;
    name: string;
  }[];
}
