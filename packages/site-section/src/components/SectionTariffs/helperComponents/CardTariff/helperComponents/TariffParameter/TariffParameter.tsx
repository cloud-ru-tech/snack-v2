import { SkeletonText } from '@ds/skeleton';

import { CardTariffParameter } from '../../../../types';
import { TEST_IDS } from '../../constants';
import styles from '../../styles.module.scss';

export type TariffParameterProps = CardTariffParameter & { loading?: boolean };

export function TariffParameter({ label, value, loading = false }: TariffParameterProps) {
  return (
    <div className={styles.parameter}>
      <dt>{label}</dt>
      <dd>
        <SkeletonText
          loading={loading}
          lines={1}
          variant='title'
          size='m'
          className={styles.parameterSkeleton}
          aria-hidden={loading || undefined}
          data-test-id={TEST_IDS.parameterSkeleton}
        >
          {value}
        </SkeletonText>
      </dd>
    </div>
  );
}
