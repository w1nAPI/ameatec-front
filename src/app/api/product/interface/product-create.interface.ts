export interface CreateProduct {
  name: string;
  description: string;
  offerId?: string | null;
  typeId?: number | null;
  price: number;
  oldPrice?: number | null;
  currencyCode?: string;
  hasPrice?: boolean;
  hasStock: boolean;
  hasTotalStock?: boolean | null;
  statusName?: string | null;
  statusDescription?: string | null;
  ozonLink?: string | null;
  descriptionCategoryId?: number;
  brandId?: number;
}
