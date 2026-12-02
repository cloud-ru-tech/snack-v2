import { AdaptiveProvider, LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { CardFeature } from '@ds/site-card-feature';
import { ChildThemeProvider, COLOR_SCHEME, PLATFORM } from '@ds/theme';
import { MouseEvent } from 'react';

import { CategoryElementItem } from '../../components';
import { CATALOG_TEST_IDS } from '../../constants';
import styles from './styles.module.scss';
import { getCatalogCardTags } from './utils';

const CARD_THEME = { colorScheme: COLOR_SCHEME.Dark };
const TABLET_CARD_THEME = { ...CARD_THEME, platform: PLATFORM.WebDesktop };

export type CatalogCardProps = {
  /** Данные продукта или сервиса для карточки каталога. */
  item: CategoryElementItem;
  /** Вызывается при выборе карточки. Например, чтобы закрыть меню. */
  onClickForClose?(): void;
};

export function CatalogCard({ item, onClickForClose }: CatalogCardProps) {
  const { layoutType } = useAdaptiveLayout();

  const { onClickElement, tags, ...props } = item;

  const cardLayoutType = layoutType === LAYOUT_TYPE.Tablet ? LAYOUT_TYPE.Desktop : layoutType;

  const handleClick = (event: MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
    onClickElement?.(event);
    onClickForClose?.();
  };

  return (
    <ChildThemeProvider
      value={layoutType === LAYOUT_TYPE.Tablet ? TABLET_CARD_THEME : CARD_THEME}
      className={styles.theme}
    >
      <AdaptiveProvider layoutType={cardLayoutType}>
        <CardFeature
          {...props}
          onClick={props.href || onClickElement ? handleClick : undefined}
          tags={getCatalogCardTags(tags)}
          data-test-id={item['data-test-id'] ?? CATALOG_TEST_IDS.card}
        />
      </AdaptiveProvider>
    </ChildThemeProvider>
  );
}
