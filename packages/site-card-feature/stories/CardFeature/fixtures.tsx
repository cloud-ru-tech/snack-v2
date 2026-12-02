import { MultiCloudSVG } from '@ds/icons/interface/web';
import { APPEARANCE, CardFeatureProps, LEADING } from '@ds/site-card-feature';

import { TEST_IDS } from './testIds';

export const EXAMPLE_NUMBER = 99;

export const TEST_IMAGE_SRC = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const CARD_PROPS: CardFeatureProps = {
  title: 'Заголовок',
  description: 'Описание карточки для примера длины строки',
  icon: MultiCloudSVG,
  href: '#product',
  appearance: APPEARANCE.Filled,
  leading: LEADING.Icon,
  showIcon: true,
  disabled: false,
  'data-test-id': TEST_IDS.root,
};

export const TAGS = [
  { label: 'Бесплатно', 'data-test-id': TEST_IDS.firstTag },
  { label: 'Новинка', 'data-test-id': TEST_IDS.secondTag },
  { label: 'Скрытый третий тег', 'data-test-id': TEST_IDS.hiddenTag },
];
