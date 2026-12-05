import { SkeletonText } from '@ds/skeleton';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';

import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type NotificationCardSkeletonProps = WithSupportProps<{
  /** CSS-класс */
  className?: string;
}>;

/** Скелетон карточки уведомления для состояния загрузки */
export function NotificationCardSkeleton(
  { className, ...rest }: NotificationCardSkeletonProps = { 'data-test-id': TEST_IDS.card.skeleton },
) {
  return (
    <div
      className={cn(styles.notificationCard, className)}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.card.skeleton}
    >
      <SkeletonText data-test-id={TEST_IDS.notificationDateSkeleton} width={140} variant='body' size='s' lines={1} />

      <div className={styles.notificationCardTitle}>
        <div className={styles.notificationCardTitleIcon}>
          <SkeletonText
            data-test-id={TEST_IDS.notificationIconSkeleton}
            width={16}
            variant='label'
            size='l'
            lines={1}
          />
        </div>
        <SkeletonText
          data-test-id={TEST_IDS.notificationTitleSkeleton}
          width={140}
          variant='label'
          size='l'
          lines={1}
        />
      </div>

      <div className={styles.notificationCardContent}>
        <SkeletonText data-test-id={TEST_IDS.notificationBodySkeleton} lines={3} variant='body' size='s' />
      </div>

      <div className={styles.notificationCardFooter}>
        <SkeletonText
          data-test-id={TEST_IDS.notificationActionSkeleton}
          width={140}
          variant='body'
          size='s'
          lines={1}
        />
        <SkeletonText
          data-test-id={TEST_IDS.notificationStatusSkeleton}
          width={140}
          variant='body'
          size='s'
          lines={1}
        />
      </div>
    </div>
  );
}
