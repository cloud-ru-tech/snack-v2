import { Tooltip, TRIGGER } from '@ds/tooltip';
import { DATA_SWIPE_DIRECTIONS_ATTRIBUTE } from '@ds/utils';
import { SliderProps as RCSliderProps } from 'rc-slider';
import { cloneElement, CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';

import { TEST_IDS } from './constants';
import styles from './styles.module.scss';
import { TipFormatter } from './types';

export function getSortedMarkValues(marks: NonNullable<RCSliderProps['marks']>): number[] {
  return Object.keys(marks)
    .map(k => Number(k))
    .filter(k => !Number.isNaN(k))
    .sort((a, b) => a - b);
}

export function snapToMarkIndex(domainValue: number, markValues: number[]): number {
  if (markValues.length === 0) {
    return 0;
  }
  const exact = markValues.indexOf(domainValue);
  if (exact >= 0) {
    return exact;
  }
  let bestIdx = 0;
  let bestDist = Infinity;
  markValues.forEach((mv, i) => {
    const dist = Math.abs(mv - domainValue);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  });
  return bestIdx;
}

export function internalToDomain(internal: number, markValues: number[]): number {
  if (markValues.length === 0) {
    return internal;
  }
  const idx = Math.round(internal);
  const clamped = Math.max(0, Math.min(markValues.length - 1, idx));
  return markValues[clamped];
}

export function mapInternalToDomain(
  values: number | number[],
  isRange: boolean,
  markValues: number[],
): number | number[] {
  if (isRange && Array.isArray(values)) {
    return values.map(v => internalToDomain(v, markValues));
  }
  return internalToDomain(values as number, markValues);
}

export function buildMarksByIndex(
  markValues: number[],
  marks: NonNullable<RCSliderProps['marks']>,
): NonNullable<RCSliderProps['marks']> {
  const out: NonNullable<RCSliderProps['marks']> = {};
  markValues.forEach((mv, i) => {
    const original = marks[mv];
    out[i] = original === undefined ? String(mv) : original;
  });
  return out;
}

type SliderMarks = NonNullable<RCSliderProps['marks']>;

function spaceToNeighbor(position: number, neighbor: number) {
  // В промежуток между делениями попадает вся крайняя подпись и только половина внутренней.
  const weight = position === 0 || position === 100 ? 1 : 0.5;
  const neighborWeight = neighbor === 0 || neighbor === 100 ? 1 : 0.5;
  const space = (Math.abs(neighbor - position) * weight) / (weight + neighborWeight);
  return `max(0px, calc(${space}cqw - var(--mark-gap) / 2))`;
}

export function constrainMarkLabels(marks: SliderMarks, min = 0, max = 100, reverse = false): SliderMarks {
  const positions = getSortedMarkValues(marks)
    .map(value => {
      const mark = marks[value];
      const { label, style } =
        mark && typeof mark === 'object' && ('label' in mark || 'style' in mark)
          ? mark
          : { label: mark as ReactNode, style: undefined };
      const offset = max === min ? 0 : ((value - min) / (max - min)) * 100;
      return { value, label, style, position: reverse ? 100 - offset : offset };
    })
    .filter(({ label }) => label || typeof label === 'number');

  if (reverse) positions.reverse();

  const result: SliderMarks = {};
  positions.forEach(({ value, label, style, position }, index) => {
    const previous = positions[index - 1];
    const next = positions[index + 1];
    result[value] = {
      style: {
        left: `${position}%`,
        right: 'auto',
        transform: 'translateX(var(--mark-shift))',
        '--mark-left': previous ? spaceToNeighbor(position, previous.position) : `${position}cqw`,
        '--mark-right': next ? spaceToNeighbor(position, next.position) : `${100 - position}cqw`,
        ...style,
      } as CSSProperties,
      label: (
        <span
          className={styles.markLabel}
          title={typeof label === 'string' || typeof label === 'number' ? String(label) : undefined}
        >
          {label}
        </span>
      ),
    };
  });
  return result;
}

export function mapDomainValueToEqualInternal(
  useEqual: boolean,
  range: boolean | undefined,
  domainValue: number | number[] | undefined,
  toInternal: (d: number) => number,
): number | number[] | undefined {
  if (!useEqual || domainValue === undefined) {
    return domainValue;
  }
  if (range && Array.isArray(domainValue)) {
    return domainValue.map(toInternal);
  }
  if (!range && typeof domainValue === 'number') {
    return toInternal(domainValue);
  }
  return domainValue;
}

const addSwipeAttribute = (node: ReactElement) =>
  cloneElement(node, {
    [DATA_SWIPE_DIRECTIONS_ATTRIBUTE]: 'Left Right',
    'data-test-id': TEST_IDS.handle,
  } as HTMLAttributes<HTMLElement>);

export function createTipHandleRender(
  tipFormatter: TipFormatter | undefined,
  valueToDomain: ((v: number) => number) | undefined,
): NonNullable<RCSliderProps['handleRender']> {
  return function tipHandleRender(node, handleProps) {
    const raw = handleProps.value;
    const display = valueToDomain ? valueToDomain(raw) : raw;
    return (
      <Tooltip
        data-test-id={TEST_IDS.handleTooltip}
        className={styles.tipWrapper}
        disableSpanWrapper
        open={handleProps.dragging || undefined}
        tip={tipFormatter ? tipFormatter(display) : display}
        trigger={TRIGGER.HoverAndFocusVisible}
      >
        {addSwipeAttribute(node)}
      </Tooltip>
    );
  };
}

export const swipeOnlyHandleRender: NonNullable<RCSliderProps['handleRender']> = node => addSwipeAttribute(node);
