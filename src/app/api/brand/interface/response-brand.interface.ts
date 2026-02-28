export interface ResponseBrand {
  id: number;
  name: string;
  description: string;
  slogan: string;
  color: string;
  image: string;

  descriptionCategories?: {
    id: number;
    name: string;
  }[];
}
