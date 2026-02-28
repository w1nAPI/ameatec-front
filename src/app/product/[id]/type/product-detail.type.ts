import { StoredFile } from "@/app/api/stored-file/interface/stored-file.interface";

export type CategoryNode = {
  id?: number;
  name?: string | null;
};

export type ProductDetail = {
  id: number;
  idOzon?: string | null;
  name: string;
  description: string;
  offerId?: string | null;
  typeName: string;
  typeId?: number | null;

  type?: { id?: number; name?: string } | null;
  price?: number | null;
  oldPrice?: number | null;
  currencyCode?: string | null;

  images?: string[];
  primaryImage?: string[];

  hasPrice?: boolean;
  hasStock?: boolean;
  hasTotalStock?: boolean | null;

  statusName?: string | null;
  statusDescription?: string | null;

  ozonLink?: string | null;

  useStoredFile?: boolean;

  brand?: {
    id?: number;
    name?: string | null;
    image?: string | null;
  } | null;

  storedFile?: StoredFile | null;

  descriptionCategory?: {
    id?: number;
    name?: string | null;
    categories?: CategoryNode | CategoryNode[] | null;
  } | null;
};
