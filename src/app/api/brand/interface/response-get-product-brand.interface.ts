export interface ResponseGetProduct {
  categories: {
    id: number;
    name: string;
    products: {
      id: number;
      name: string;
      description: string;
      oldPrice: number | null;
      price: number;
      primaryImage: string[];
      useStoredFile: boolean;
      
      type?: { name: string };
      brand?: {
        id: number;
        name: string;
        color?: string;
        image?: string;
        slogan?: string;
      };
      descriptionCategory?: {
        name: string;
        categories: { id: number; name: string }[];
      };
    }[];
  };
}
