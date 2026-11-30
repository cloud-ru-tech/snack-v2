import { useAdaptiveLayout } from '@ds/adaptive';
import { APPEARANCE, Appearance, CardFeature } from '@ds/site-card-feature';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { ReactNode } from 'react';

import { SectionBenefitsColumns, SectionBenefitsItem } from '../../components/SectionBenefits/types';
import { BENEFITS_TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

type SectionBenefitsContentProps = {
  items: SectionBenefitsItem[];
  appearance: Appearance;
  columns: SectionBenefitsColumns;
  emptyState: ReactNode;
  panelId: string;
  tabLabel?: string;
};

const CARDS_THEME = {
  [APPEARANCE.Filled]: { colorScheme: COLOR_SCHEME.Dark },
  [APPEARANCE.Plain]: {},
};

export function SectionBenefitsContent({
  items,
  appearance,
  columns,
  emptyState,
  panelId,
  tabLabel,
}: SectionBenefitsContentProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <div
      id={panelId}
      role={tabLabel ? 'tabpanel' : undefined}
      tabIndex={tabLabel ? 0 : undefined}
      aria-label={tabLabel}
      data-test-id={BENEFITS_TEST_IDS.content}
    >
      {items.length > 0 ? (
        <ChildThemeProvider value={CARDS_THEME[appearance]}>
          {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari скрывает семантику списка при list-style: none. */}
          <ul
            className={styles.grid}
            data-layout-type={layoutType}
            data-appearance={appearance}
            data-columns={columns}
            role='list'
          >
            {items.map(({ id, ...item }) => (
              <li key={id} className={styles.item}>
                <CardFeature
                  {...item}
                  appearance={appearance}
                  inlineTags
                  data-test-id={item['data-test-id'] ?? BENEFITS_TEST_IDS.card}
                />
              </li>
            ))}
          </ul>
        </ChildThemeProvider>
      ) : (
        emptyState
      )}
    </div>
  );
}
