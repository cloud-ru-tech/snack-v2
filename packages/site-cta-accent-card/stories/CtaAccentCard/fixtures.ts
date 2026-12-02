import { CtaAccentCardProps } from '@ds/site-cta-accent-card';

import { TEST_IDS } from './testIds';

export const CARD_PROPS: CtaAccentCardProps = {
  title: 'Заголовок',
  compactTitle: 'Текст ссылки',
  caption: 'Подпись',
  value: '99',
  disabled: false,
  'data-test-id': TEST_IDS.root,
};
