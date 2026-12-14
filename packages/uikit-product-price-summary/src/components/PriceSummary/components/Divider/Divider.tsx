import styles from './styles.module.scss';

export function Divider({ 'data-test-id': dataTestId }: { 'data-test-id'?: string }) {
  return <div className={styles.divider} role='separator' data-test-id={dataTestId} />;
}
