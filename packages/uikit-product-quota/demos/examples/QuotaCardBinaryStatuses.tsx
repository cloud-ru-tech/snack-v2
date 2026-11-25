import { QuotaItem, QuotaWidgetCard } from '@ds/uikit-product-quota';

const binaryQuotas: QuotaItem[] = [
  { name: 'Network', isBinary: true, limit: 1, usage: 0, remains: 1, unitDisplayName: '' },
  { name: 'Public IP', isBinary: true, limit: 0, usage: 0, remains: 0, unitDisplayName: '' },
  { name: 'S3 Storage', isBinary: true, limit: -1, usage: 0, remains: -1, unitDisplayName: '' },
];

export function QuotaCardBinaryStatuses() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {binaryQuotas.map(quota => (
        <QuotaWidgetCard key={quota.name} quota={quota} />
      ))}
    </div>
  );
}
