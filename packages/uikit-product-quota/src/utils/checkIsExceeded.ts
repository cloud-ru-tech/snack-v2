import { QuotaItem } from '../types';
import { BINARY_QUOTA_DENIED } from './binaryQuota';

export const checkIsExceeded = (quota: QuotaItem) =>
  quota.isBinary ? quota.limit === BINARY_QUOTA_DENIED : quota.remains <= 0;
