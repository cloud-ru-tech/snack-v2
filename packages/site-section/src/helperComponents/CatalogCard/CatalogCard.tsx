import { CardFeature } from '@ds/site-card-feature';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import cn from 'classnames';
import { MouseEvent } from 'react';

import { CategoryElementItem } from '../../components';
import { CATALOG_TEST_IDS } from '../../constants';
import styles from './styles.module.scss';
import { getCatalogCardTags } from './utils';

const CARD_THEME = { colorScheme: COLOR_SCHEME.Dark };

export type CatalogCardProps = {
  /** Данные продукта или сервиса для карточки каталога. */
  item: CategoryElementItem;
  /** Вызывается при выборе карточки. Например, чтобы закрыть меню. */
  onClickForClose?(): void;
};

export function CatalogCard({ item, onClickForClose }: CatalogCardProps) {
  const { onClickElement, tags, ...props } = item;

  const handleClick = (event: MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
    onClickElement?.(event);
    onClickForClose?.();
  };

  return (
    <ChildThemeProvider value={CARD_THEME} className={styles.theme}>
      <CardFeature
        {...props}
        className={cn(props.className, styles.card)}
        onClick={props.href || onClickElement ? handleClick : undefined}
        tags={getCatalogCardTags(tags)}
        data-test-id={item['data-test-id'] ?? CATALOG_TEST_IDS.card}
      />
    </ChildThemeProvider>
  );
}
