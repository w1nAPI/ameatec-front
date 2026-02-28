import { CategoryType } from "../../category/enum/category-type.enum";

export interface StoredFile {
  id: number;
  filePrimaryImageName: string[];
  primaryImage: string[];
  fileImagesName: string[];
  images: string[];
  createdAt: Date;
  updatedAt: Date;
  productId: number;
}

export interface DescriptionCategory {
  id: number;
  ozonId?: number | null;
  name: string;
  description?: string | null;
  categoryId?: number | null;
  category: Category;
  updatedAt: string;
  createdAt: string;
}

export interface Brand {
  id: number;
  name: string;
  image: string;
  description?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  type: CategoryType;
  image?: string | null;
  updatedAt: string;
  createdAt: string;
}

export interface ResponseProduct {
  id: number;
  idOzon?: string | null;
  name: string;
  description: string;
  offerId?: string | null;

  typeId?: number | null;
  typeName?: string | null;
  price: number;
  oldPrice?: number | null;
  currencyCode: string;
  images: string[];
  primaryImage: string[];

  hasPrice: boolean;
  hasStock: boolean;
  hasTotalStock: boolean | null;

  statusName: string | null;
  statusDescription: string | null;

  ozonLink: string | null;

  useStoredFile: boolean;

  brandId?: number | null;
  brand?: Brand | null;

  descriptionCategoryId?: number | null;
  descriptionCategory?: DescriptionCategory | null;

  categoryId?: number | null;
  categories?: Category | null;

  storedFile?: StoredFile | null;

  updatedAt: string;
  createdAt: string;
}
