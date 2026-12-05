import { Tooltip, TooltipProps } from '@ds/tooltip';
import { extractSupportProps, throttle, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { useEffect, useRef, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { isEllipsisActive, truncateStringMiddle } from '../../helpers';
import styles from './styles.module.scss';

export type TruncateStringMiddleProps = WithSupportProps<{
  className?: string;
  /** Стиль для тултипа */
  tooltipClassName?: string;
  hideTooltip?: boolean;
  placement?: TooltipProps['placement'];
  text: string;
  trigger?: TooltipProps['trigger'];
}>;

export function TruncateStringMiddle({
  text,
  className,
  tooltipClassName,
  hideTooltip,
  placement = 'top',
  trigger = 'hoverAndFocusVisible',
  ...rest
}: TruncateStringMiddleProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [truncatedString, setTruncatedString] = useState(text);
  const textElementRef = useRef<HTMLElement>(null);
  const truncatedTextElementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const setTruncate = throttle(() => {
      setTruncatedString(
        truncateStringMiddle({
          element: textElementRef.current,
          truncatedElement: truncatedTextElementRef.current,
          text,
        }),
      );
      setShowTooltip(!hideTooltip && isEllipsisActive(textElementRef.current));
    }, 50);

    setTruncate();

    let observer: ResizeObserver | undefined;

    const rafId = requestAnimationFrame(() => {
      if (!textElementRef.current) {
        return;
      }

      observer = new ResizeObserver(setTruncate);
      observer.observe(textElementRef.current);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      setTruncate.cancel();
    };
  }, [showTooltip, text, hideTooltip]);

  const textElement = (
    <>
      <span ref={textElementRef} className={styles.fullText} data-test-id={TEST_IDS.fullText}>
        {text}
      </span>
      <span
        aria-hidden
        ref={truncatedTextElementRef}
        className={styles.truncatedText}
        data-test-id={TEST_IDS.truncatedText}
      >
        {truncatedString}
      </span>
    </>
  );

  return (
    <span className={cn(styles.wrapper, className)} {...extractSupportProps(rest)}>
      {showTooltip && !hideTooltip ? (
        <Tooltip
          data-test-id={TEST_IDS.truncateStringMiddleTooltip}
          tip={text}
          placement={placement}
          hoverDelayOpen={500}
          triggerClassName={styles.textContainer}
          className={tooltipClassName}
          trigger={trigger}
        >
          {textElement}
        </Tooltip>
      ) : (
        textElement
      )}
    </span>
  );
}
