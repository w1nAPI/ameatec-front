import { ContentBlockLayout } from './content-block-layout.interface';

export interface CreateContentBlock {
  title: string;

  text: string;

  categoryId?: number;

  layout: ContentBlockLayout;
}
