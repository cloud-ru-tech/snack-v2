import { Button, ButtonProps, SIZE } from '@ds/button';
import { CheckSVG, CopySVG } from '@ds/icons/interface/system';
import { TruncateString } from '@ds/truncate-string';
import { extractSupportProps, useCopyToClipboard, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEventHandler, ReactNode } from 'react';

import { TEST_IDS } from '../../constants';
import { isStringOrNumber } from '../../utils';
import { COPY_BUTTON_HIDE_STRATEGY } from './constants';
import styles from './styles.module.scss';
import { CopyButtonHideStrategy } from './types';

const SMALL_ICON_SIZE = 16;

export type CopyLineProps = WithSupportProps<{
  /** Отображаемое содержимое. Если это строка/число — автоматически truncated и используется как значение для копирования по-умолчанию. */
  content: ReactNode;
  /** Размер встроенной кнопки копирования. По умолчанию s. */
  buttonSize?: ButtonProps['size'];
  /** Значение, которое попадёт в буфер при клике. По-умолчанию равно content, если он string/number. */
  valueToCopy?: string | number;
  /** Дополнительный класс корневого элемента. */
  className?: string;
  /** Обработчик клика по строке. */
  onClick?: MouseEventHandler<HTMLDivElement>;
  /** Стратегия показа кнопки копирования: hover — только по наведению, never — всегда. */
  copyButtonHideStrategy?: CopyButtonHideStrategy;
}>;

export function CopyLine({
  content,
  buttonSize = SIZE.S,
  className,
  valueToCopy: valueToCopyProp,
  onClick,
  copyButtonHideStrategy = COPY_BUTTON_HIDE_STRATEGY.Hover,
  ...rest
}: CopyLineProps) {
  const valueToCopy = valueToCopyProp ?? (isStringOrNumber(content) ? String(content) : '');
  const { isChecked, copy } = useCopyToClipboard();
  const Icon = isChecked ? CheckSVG : CopySVG;

  const handleClick: MouseEventHandler<HTMLDivElement> = event => {
    event.stopPropagation();
    copy(String(valueToCopy));
    onClick?.(event);
  };

  return (
    <div
      className={cn(styles.copyLine, className)}
      onClick={handleClick}
      role='presentation'
      data-button-size={buttonSize}
      data-copy-button-hide-strategy={copyButtonHideStrategy}
      {...extractSupportProps(rest)}
    >
      <span className={styles.content}>
        {isStringOrNumber(content) ? <TruncateString text={String(content)} maxLines={1} /> : content}
      </span>
      <Button
        className={styles.copyButton}
        view='function'
        appearance='neutral'
        size={buttonSize}
        type='button'
        aria-label='Copy'
        data-test-id={TEST_IDS.copyLine.copyButton}
        icon={<Icon size={buttonSize === SIZE.S ? SMALL_ICON_SIZE : undefined} />}
      />
    </div>
  );
}
