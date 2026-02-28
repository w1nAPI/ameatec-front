import { ContentBlockLayout } from "./content-block-layout.interface";

export interface UpdateContentBlock {
  title?: string;
  text?: string;
  layout?: ContentBlockLayout;
  order?: number;
  categoryId?: number;
}
