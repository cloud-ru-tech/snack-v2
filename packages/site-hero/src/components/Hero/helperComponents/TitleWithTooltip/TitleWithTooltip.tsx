import { useMatchMediaGeneric } from '@ds/adaptive';
import { RichText } from '@ds/site-rich-text';
import { QuestionTooltip, TRIGGER } from '@ds/tooltip';

import { TEST_IDS } from '../../../../constants';
import type { HeroProps } from '../../Hero';
import styles from '../../styles.module.scss';

const HOVER_QUERY = {
  queryValues: { canHover: '(hover: hover)' },
  initialValues: { canHover: false },
};

export type TitleWithTooltipProps = Pick<HeroProps, 'title' | 'tooltipText' | 'tooltipPlacement'>;

export function TitleWithTooltip({ title, tooltipText, tooltipPlacement }: TitleWithTooltipProps) {
  const { canHover } = useMatchMediaGeneric(HOVER_QUERY);

  return (
    <>
      <RichText tag='span' content={title} data-test-id={TEST_IDS.titleText} />
      <span className={styles.titleTooltip}>
        &nbsp;
        <QuestionTooltip
          tip={tooltipText}
          placement={tooltipPlacement}
          trigger={canHover ? TRIGGER.HoverAndFocusVisible : TRIGGER.Click}
          data-test-id={TEST_IDS.titleTooltip}
        />
      </span>
    </>
  );
}
