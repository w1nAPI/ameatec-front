import { ResponseContentBlock } from '@/app/api/content-block/interface/response-content-block.interface';

export interface Props {
  blocks: ResponseContentBlock[];
  onSelect: (b: ResponseContentBlock) => void;
  refresh: () => void;
  loading?: boolean;
}
