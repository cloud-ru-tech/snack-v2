import { RichText } from '@ds/site-rich-text';

import { TEST_IDS } from '../../../../constants';
import type { HeroProps } from '../../Hero';
import styles from '../../styles.module.scss';
import { TitleWithTooltip, TitleWithTooltipProps } from '../TitleWithTooltip';

export type HeroHeadingProps = TitleWithTooltipProps & Pick<HeroProps, 'subtitle' | 'description'>;

export function HeroHeading({ subtitle, description, ...titleProps }: HeroHeadingProps) {
  const title = titleProps.tooltipText?.trim() ? <TitleWithTooltip {...titleProps} /> : titleProps.title;

  return (
    <div className={styles.heading}>
      {subtitle && <RichText content={subtitle} className={styles.subtitle} data-test-id={TEST_IDS.subtitle} />}
      <RichText tag='h1' content={title} className={styles.title} data-test-id={TEST_IDS.title} />
      {description && (
        <RichText content={description} className={styles.description} data-test-id={TEST_IDS.description} />
      )}
    </div>
  );
}
