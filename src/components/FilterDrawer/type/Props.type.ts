import { FilterApiClient } from './FilterApiClient.type';
import { SelectedFilters } from './SelectedFilters.types';

export type Props = {
  open: boolean;
  onClose: () => void;
  client: FilterApiClient;
  initial?: Partial<SelectedFilters>;
  onApply?: (filters: SelectedFilters) => void;
};
