import { FullResponseDescriptionCategory } from '@/app/api/description-category/interface/full-response-description-category.interface';

export interface Props {
  item: FullResponseDescriptionCategory;
  onUpdated: () => Promise<void>;
  onDeleted?: () => void;
}
