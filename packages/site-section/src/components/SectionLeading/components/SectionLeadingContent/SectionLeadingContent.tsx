import { useAdaptiveLayout } from '@ds/adaptive';
import { ChildThemeProvider } from '@ds/theme';

import { LEADING_TEST_IDS as TEST_IDS } from '../../constants';
import type { CardLeadingItem } from '../../types';
import { CardLeading, type CardLeadingProps } from '../CardLeading';
import { CARD_THEME, MAX_CARDS } from './constants';
import styles from './styles.module.scss';

type SectionLeadingContentProps = Pick<CardLeadingProps, 'titleTag'> & {
  items: CardLeadingItem[];
};

export function SectionLeadingContent({ items, titleTag }: SectionLeadingContentProps) {
  const { layoutType } = useAdaptiveLayout();

  if (items.length === 0) {
    return null;
  }

  const cards = items
    .slice(0, MAX_CARDS)
    .map((item, index) => <CardLeading key={`${item.label}-${index}`} {...item} titleTag={titleTag} />);

  return (
    <ChildThemeProvider value={CARD_THEME} className={styles.cardsTheme}>
      <div role='list' className={styles.cards} data-layout-type={layoutType} data-test-id={TEST_IDS.cards}>
        {cards}
      </div>
    </ChildThemeProvider>
  );
}
