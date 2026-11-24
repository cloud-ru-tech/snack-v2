import { useAdaptiveLayout } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';

import { TEST_IDS } from '../../constants';
import type { HeroMainProps } from '../../HeroMain';
import styles from './styles.module.scss';

type HeroIntroProps = Pick<HeroMainProps, 'title' | 'subtitle' | 'actions' | 'facts'> & { titleId: string };

export function HeroIntro(props: HeroIntroProps) {
  const { titleId, title, subtitle, actions, facts } = props;

  const { layoutType } = useAdaptiveLayout();

  return (
    <div className={styles.stage} data-layout-type={layoutType}>
      <h1 id={titleId} className={styles.title} data-test-id={TEST_IDS.title}>
        <RichText tag='span' content={title} data-test-id={TEST_IDS.titleText} />
      </h1>
      {subtitle && (
        <p className={styles.subtitle} data-test-id={TEST_IDS.subtitle}>
          {subtitle}
        </p>
      )}
      {actions && <div className={styles.actions}>{actions}</div>}
      {facts && facts.length > 0 && (
        <dl className={styles.facts}>
          {facts.map(({ value, caption }) => (
            <div key={caption} className={styles.fact}>
              <dt>{caption}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
