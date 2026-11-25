import { QuotaItem } from '../types';
import { BINARY_QUOTA_DENIED } from './binaryQuota';

export function getPercent(quota: QuotaItem): number {
  if (quota.isBinary) {
    return quota.limit === BINARY_QUOTA_DENIED ? 100 : 0;
  }

  if (quota.limit === 0) {
    return 100;
  }

  return (quota.usage / quota.limit) * 100;
}
