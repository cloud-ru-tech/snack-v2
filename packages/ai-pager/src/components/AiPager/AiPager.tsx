import { ChevronLeftSVG, ChevronRightSVG } from '@ds/icons/interface/system';
import { withInnerRefSupport } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent, useCallback } from 'react';

import { TEST_IDS } from '../../constants';
import { aiPagerLocale } from '../../locale';
import { AiPagerProps } from '../../types';
import { PagerButton } from '../PagerButton';
import styles from './styles.module.scss';
import { getPagerState } from './utils';

export function AiPager({
  currentItem,
  itemsCount,
  separator,
  onChange,
  previousAction,
  nextAction,
  innerRef,
  className,
  ...rest
}: AiPagerProps) {
  const { t } = aiPagerLocale.useTranslations();
  const state = getPagerState(currentItem, itemsCount);
  const previousDisabled = state.currentItem === 1 || Boolean(previousAction?.disabled);
  const nextDisabled = state.currentItem === state.itemsCount || Boolean(nextAction?.disabled);
  const label = `${state.currentItem} ${separator ?? t('separator')} ${state.itemsCount}`;

  const handlePrevious = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (previousDisabled) return;
      onChange(state.currentItem - 1);
      previousAction?.onClick?.(event);
    },
    [previousDisabled, onChange, state.currentItem, previousAction],
  );
  const handleNext = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (nextDisabled) return;
      onChange(state.currentItem + 1);
      nextAction?.onClick?.(event);
    },
    [nextDisabled, onChange, state.currentItem, nextAction],
  );

  return (
    <div {...rest} ref={innerRef} className={cn(styles.root, className)} data-position={state.position}>
      <PagerButton
        {...previousAction}
        onClick={handlePrevious}
        disabled={previousDisabled}
        aria-label={previousAction?.['aria-label'] ?? t('previous')}
        icon={<ChevronLeftSVG />}
        data-test-id={TEST_IDS.previous}
        tooltipTestId={TEST_IDS.previousTooltip}
      />
      <span className={styles.label} data-test-id={TEST_IDS.label} aria-live='polite'>
        {label}
      </span>
      <PagerButton
        {...nextAction}
        onClick={handleNext}
        disabled={nextDisabled}
        aria-label={nextAction?.['aria-label'] ?? t('next')}
        icon={<ChevronRightSVG />}
        data-test-id={TEST_IDS.next}
        tooltipTestId={TEST_IDS.nextTooltip}
      />
    </div>
  );
}

withInnerRefSupport(AiPager);
