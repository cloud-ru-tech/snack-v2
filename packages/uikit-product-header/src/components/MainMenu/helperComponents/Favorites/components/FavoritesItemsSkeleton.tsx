import { Skeleton, SkeletonContext } from '@ds/skeleton';

import { TEST_IDS } from '../../../../../constants';
import styles from '../styles.module.scss';

export function FavoritesItemsSkeleton() {
  return (
    <SkeletonContext.Provider value={true}>
      <div className={styles.skeleton}>
        <Skeleton data-test-id={TEST_IDS.favoritesItemsSkeletonItemSkeleton} className={styles.skeletonItem} />
        <Skeleton data-test-id={TEST_IDS.favoritesItemsSkeletonItemSkeleton} className={styles.skeletonItem} />
        <Skeleton data-test-id={TEST_IDS.favoritesItemsSkeletonItemSkeleton} className={styles.skeletonItem} />
      </div>
    </SkeletonContext.Provider>
  );
}
