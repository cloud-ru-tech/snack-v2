import { useAdaptiveLayout } from '@ds/adaptive';
import { Button } from '@ds/button';
import { ReactNode } from 'react';

import { TEST_IDS } from '../../constants';
import { MediaPosition, SectionContentButton } from '../../types';
import { isDesktopLayout } from '../../utils';
import { CONTENT_TYPE } from './constants';
import styles from './styles.module.scss';
import { ContentType } from './types';

export type SectionContentLayoutProps = {
  /** Тип текстового блока: от него зависят ширина колонки и ширина кнопки. */
  type: ContentType;
  /** Сторона медиа на desktop. */
  mediaPosition: MediaPosition;
  /** Медиа. */
  media: ReactNode;
  /** Кнопка под текстом. */
  button?: SectionContentButton;
  /** Текстовый блок. */
  children: ReactNode;
};

/**
 * Раскладка секций `SectionContent*` (Figma `sectionContentContent`): медиа и колонка с текстом и кнопкой
 * (`sectionContentType`). На desktop — в ряд, сторона медиа по `mediaPosition`; на tablet и mobile —
 * колонка над медиа. Колонка в DOM всегда первая: порядок чтения не зависит от стороны медиа.
 */
export function SectionContentLayout({ type, mediaPosition, media, button, children }: SectionContentLayoutProps) {
  const { layoutType } = useAdaptiveLayout();
  // Figma: у `titleDescription` на tablet и mobile кнопка растянута на колонку, у вкладок — по содержимому.
  const fullWidthButton = type === CONTENT_TYPE.TitleDescription && !isDesktopLayout(layoutType);

  return (
    <div
      className={styles.layout}
      data-layout-type={layoutType}
      data-media-position={mediaPosition}
      data-test-id={TEST_IDS.contentLayout}
    >
      <div className={styles.column} data-type={type}>
        {children}
        {button && (
          <Button
            {...(button.href ? { as: 'a', href: button.href } : { type: 'button' })}
            label={button.label}
            onClick={button.onClick}
            view='filled'
            appearance='primary'
            size='l'
            fullWidth={fullWidthButton}
            className={styles.button}
            data-test-id={button['data-test-id'] ?? TEST_IDS.actionButton}
          />
        )}
      </div>
      <div className={styles.media} data-test-id={TEST_IDS.media}>
        {media}
      </div>
    </div>
  );
}
