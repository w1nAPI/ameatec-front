export interface UpdateProductDto {
  id?: number;
  name?: string;
  description?: string;
  offerId?: string;
  typeId?: number;
  price?: number;
  oldPrice?: number;
  currencyCode?: string;
  hasPrice?: boolean;
  hasStock?: boolean;
  hasTotalStock?: boolean;
  statusName?: string;
  statusDescription?: string;
  ozonLink?: string;
  brandId?: number;
  descriptionCategoryId?: number;

  primaryImage?: File[];
  removePrimaryPaths?: string[];
  replacePrimaryMap?: Record<string, File>;

  images?: File[];
  removeGalleryPaths?: string[];
  replaceGalleryMap?: Record<string, File>;
}
