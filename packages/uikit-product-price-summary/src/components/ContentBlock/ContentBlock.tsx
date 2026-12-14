import { Button } from '@ds/button';
import { UpdateSVG } from '@ds/icons/interface/system';
import { Sun } from '@ds/loader';
import { SIZE, Typography, VARIANT } from '@ds/typography';
import { PropsWithChildren } from 'react';

import { TEST_IDS } from '../../constants';
import { priceSummaryLocale } from '../../locale';
import styles from './styles.module.scss';

export type ContentBlockProps = {
  loading?: boolean;
  dataError?: boolean;
  onRetry?(): void;
};

export function ContentBlock({ loading, dataError, onRetry, children }: PropsWithChildren<ContentBlockProps>) {
  const { t } = priceSummaryLocale.useTranslations();

  if (loading) {
    return (
      <div className={styles.loadingBlock} data-test-id={TEST_IDS.loadingBlock}>
        <Sun data-test-id={TEST_IDS.contentBlockSun} size='m' />
      </div>
    );
  }

  if (dataError) {
    return (
      <div className={styles.dataErrorBlock}>
        {onRetry && (
          <Button
            view='function'
            appearance='neutral'
            aria-label={t('retry')}
            icon={<UpdateSVG />}
            onClick={onRetry}
            data-test-id={TEST_IDS.contentBlockRetry}
          />
        )}

        <Typography data-test-id={TEST_IDS.contentBlockTypography} variant={VARIANT.body} size={SIZE.s}>
          {t('dataError')}
        </Typography>
      </div>
    );
  }

  return children;
}
