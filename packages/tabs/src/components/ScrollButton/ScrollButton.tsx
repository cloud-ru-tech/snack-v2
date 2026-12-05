import { Button } from '@ds/button';
import { ChevronDownSVG, ChevronLeftSVG, ChevronRightSVG, ChevronUpSVG } from '@ds/icons/interface/system';
import { ReactElement } from 'react';

import { TEST_IDS } from '../../constants';
import { Direction, Orientation, Variant } from '../../types';
import styles from './styles.module.scss';

const MAP_DIRECTION_TO_ICON: Record<Direction, ReactElement> = {
  left: <ChevronLeftSVG />,
  right: <ChevronRightSVG />,
  top: <ChevronUpSVG />,
  bottom: <ChevronDownSVG />,
};

export type ScrollButtonProps = {
  variant: Variant;
  direction: Direction;
  orientation: Orientation;
  onClick(): void;
};

export function ScrollButton({ variant, onClick, direction, orientation }: ScrollButtonProps) {
  return (
    <div
      className={styles.scrollButton}
      data-direction={direction}
      data-variant={variant}
      data-orientation={orientation}
      data-test-id={`tabs__scroll-button-${direction}`}
    >
      <Button
        data-test-id={TEST_IDS.scrollButton}
        tabIndex={-1}
        icon={MAP_DIRECTION_TO_ICON[direction]}
        size='s'
        view='elevated'
        appearance='neutral'
        onClick={onClick}
        aria-label={`Scroll ${direction}`}
      />
    </div>
  );
}
