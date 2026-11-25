import { TagProps } from '@ds/tag';
import { ValueOf } from '@ds/utils';

import { APPEARANCE } from './constants';

export type Appearance = ValueOf<typeof APPEARANCE>;

export type {
  IconComponent as CardFeatureIconComponent,
  IconImage as CardFeatureIconImage,
  IconSource as CardFeatureIcon,
} from '@ds/site-utils';

export type CardFeatureTag = Omit<TagProps, 'size'>;
