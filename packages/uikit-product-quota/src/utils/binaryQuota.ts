export const BINARY_QUOTA_ALLOWED = 1;
export const BINARY_QUOTA_DENIED = 0;
export const BINARY_QUOTA_UNSET = -1;

export type BinaryQuotaStatus = 'allowed' | 'denied' | 'unset';

export function getBinaryQuotaStatus(limit: number): BinaryQuotaStatus {
  switch (limit) {
    case BINARY_QUOTA_ALLOWED:
      return 'allowed';
    case BINARY_QUOTA_DENIED:
      return 'denied';
    case BINARY_QUOTA_UNSET:
    default:
      return 'unset';
  }
}
