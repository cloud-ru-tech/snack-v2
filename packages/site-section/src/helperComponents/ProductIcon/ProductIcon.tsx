import { useAdaptiveLayout } from '@ds/adaptive';
import cn from 'classnames';
import { cloneElement } from 'react';

import { SectionProductIcon } from '../../components';
import { ICON_SIZE_BY_LAYOUT } from './constants';
import styles from './styles.module.scss';

export type ProductIconProps = {
  /** Иконка или изображение продукта. Компонент передаёт ей className и size. */
  icon: SectionProductIcon;
};

export function ProductIcon({ icon }: ProductIconProps) {
  const { layoutType } = useAdaptiveLayout();
  const size = ICON_SIZE_BY_LAYOUT[layoutType];
  return (
    <span className={styles.icon} data-layout-type={layoutType} aria-hidden>
      {cloneElement(icon, { size, className: cn(styles.glyph, icon.props.className) })}
    </span>
  );
}
