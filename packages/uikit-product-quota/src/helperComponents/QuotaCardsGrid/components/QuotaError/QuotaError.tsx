import { Button } from '@ds/button';
import { CrossSVG, UpdateSVG } from '@ds/icons/interface/system';
import { InfoBlock } from '@ds/info-block';

import { TEST_IDS } from '../../../../constants';
import { quotaLocale } from '../../../../locale';

type QuotaErrorProps = {
  onRefresh: () => void;
};

export function QuotaError({ onRefresh }: QuotaErrorProps) {
  const { t } = quotaLocale.useTranslations();

  return (
    <InfoBlock
      data-test-id={TEST_IDS.quotaErrorInfoBlock}
      size='m'
      align='vertical'
      content={t('errorText')}
      icon={{ 'data-test-id': TEST_IDS.quotaErrorCrossIcon, icon: CrossSVG, appearance: 'neutral', background: true }}
      footer={
        <Button
          data-test-id={TEST_IDS.quotaErrorButton}
          appearance='neutral'
          size='m'
          label={t('errorButton')}
          icon={<UpdateSVG size={24} />}
          onClick={onRefresh}
        />
      }
    />
  );
}
