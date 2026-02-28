interface DescriptionCategory {
  id: number;
  ozonId: number;
  name: string;
  description: string | null;
  categoryId: number | null;
}

interface StoredFile {
  id: number;
  primaryImage?: string[];
}

interface Brand {
  id: number;
  name: string;
}

interface Type {
  id: number;
  name: string;
}

export interface ProductItem {
  id: number;
  idOzon: string;
  name: string;
  description: string;
  offerId: string;
  brand?: Brand | null;
  brandName?: string | null;
  brandId?: number | null;
  createdAt: string;
  updatedAt: string;
  currencyCode: string;
  descriptionCategory?: DescriptionCategory;
  descriptionCategoryName?: string;
  descriptionCategoryId?: number;
  hasPrice: boolean;
  hasStock: boolean;
  hasTotalStock: boolean;
  images: string[];
  primaryImage: string[];
  oldPrice: number;
  price: number;
  ozonLink: string;
  statusDescription: string;
  statusName: string;
  storedFile?: StoredFile | null;
  type?: Type;
  typeName?: string;
  typeId?: number;
  useStoredFile: boolean;
}
