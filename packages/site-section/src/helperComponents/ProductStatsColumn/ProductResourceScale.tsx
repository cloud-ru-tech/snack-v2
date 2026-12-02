import { ProductTariffResource } from '../../components';
import styles from './styles.module.scss';

export type ProductResourceScaleProps = ProductTariffResource;

export function ProductResourceScale({ label, value, segments = 5 }: ProductResourceScaleProps) {
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  const count = Number.isFinite(segments) ? Math.min(20, Math.max(1, Math.floor(segments))) : 5;
  const filled = Math.ceil((percent / 100) * count);

  return (
    <div className={styles.resource}>
      <span className={styles.resourceLabel}>{label}</span>
      <div
        role='meter'
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className={styles.scale}
      >
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={styles.segment} data-filled={index < filled || undefined} aria-hidden />
        ))}
      </div>
    </div>
  );
}
