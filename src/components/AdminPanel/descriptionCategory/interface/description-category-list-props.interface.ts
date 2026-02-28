import { FullResponseDescriptionCategory } from '@/app/api/description-category/interface/full-response-description-category.interface';

export interface DescriptionCategoryListProps {
  items: FullResponseDescriptionCategory[];
  onSelect: (item: FullResponseDescriptionCategory) => void;
  refresh: () => Promise<void>;
  loading?: boolean;
}
