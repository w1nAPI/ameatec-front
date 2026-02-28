export type Brands = {
  id: number;
  name: string;
  color: string;
  image: string;
  slogan: string;
};

export type Brand = {
  id: number;
  name: string;
  color?: string | null; 
  image?: string | null;
  slogan?: string | null;
  description?: string | null;
};
