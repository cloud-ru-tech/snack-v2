import { APPEARANCE, SIZE, Tag } from '@ds/tag';
import { PLACEMENT, Tooltip } from '@ds/tooltip';
import { ReactNode, useId, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { siteBannerLocale } from '../../locale';
import styles from './styles.module.scss';

export type BannerEridProps = {
  /** Содержимое подсказки. */
  tip: ReactNode;
};

export function BannerErid({ tip }: BannerEridProps) {
  const { t } = siteBannerLocale.useTranslations();
  const descriptionId = useId();
  const [tipElement, setTipElement] = useState<HTMLDivElement | null>(null);

  const description = typeof tip === 'string' || typeof tip === 'number' ? String(tip) : undefined;

  return (
    <>
      <Tooltip
        tip={
          description ?? (
            <div ref={setTipElement} id={descriptionId}>
              {tip}
            </div>
          )
        }
        placement={PLACEMENT.BottomEnd}
        disableSpanWrapper
        data-test-id={TEST_IDS.eridTip}
      >
        <button
          type='button'
          className={styles.erid}
          aria-describedby={description !== undefined || tipElement ? descriptionId : undefined}
          data-test-id={TEST_IDS.erid}
        >
          <Tag size={SIZE.S} appearance={APPEARANCE.Neutral} label={t('ad')} data-test-id={TEST_IDS.eridTag} />
        </button>
      </Tooltip>
      {description !== undefined && (
        <span id={descriptionId} hidden>
          {description}
        </span>
      )}
    </>
  );
}
