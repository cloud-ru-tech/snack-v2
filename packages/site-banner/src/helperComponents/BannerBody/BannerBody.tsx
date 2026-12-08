import { useAdaptiveLayout } from '@ds/adaptive';
import { ReactNode } from 'react';

import { BannerAppearance, BannerButton, BannerType } from '../../types';
import { isFullWidthButtons } from '../../utils';
import { BannerButtons } from '../BannerButtons';
import { BannerMedia } from '../BannerMedia';
import { BannerTitle } from '../BannerTitle';
import styles from './styles.module.scss';

export type BannerBodyProps = {
  /** Тип баннера. */
  type: BannerType;
  /** Оформление баннера. */
  appearance: BannerAppearance;
  /** Слот над заголовком (теги). */
  top?: ReactNode;
  /** Заголовок. */
  title: string;
  /** Описание. */
  description?: string;
  /** Кнопки: основная и дополнительная. */
  buttons?: [BannerButton, BannerButton?];
  /** Ссылка на изображение. */
  img?: string;
};

export function BannerBody({ type, appearance, top, title, description, buttons, img }: BannerBodyProps) {
  const { layoutType } = useAdaptiveLayout();

  return (
    <>
      <div className={styles.content} data-type={type} data-layout-type={layoutType}>
        <div className={styles.info}>
          {top}
          <BannerTitle type={type} appearance={appearance} title={title} description={description} />
        </div>
        {buttons && (
          <BannerButtons primary={buttons[0]} secondary={buttons[1]} fullWidth={isFullWidthButtons(type, layoutType)} />
        )}
      </div>
      {img && <BannerMedia type={type} src={img} />}
    </>
  );
}
