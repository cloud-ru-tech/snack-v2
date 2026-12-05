import { LayoutPresets, mergePresets, useLayoutDefaults } from '@ds/adaptive';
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

type CopyLineLayoutDefaults = Pick<CopyLineProps, 'copyButtonHideStrategy'>;

export const COPY_LINE_LAYOUT_PRESETS: LayoutPresets<CopyLineLayoutDefaults> = {
  mobile: { copyButtonHideStrategy: COPY_BUTTON_HIDE_STRATEGY.Never },
};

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
  /**
   * В режиме hover кнопка видна при наведении или клавиатурном фокусе внутри строки. В режиме never кнопка видна всегда.
   * По умолчанию на мобильной раскладке действует never, на остальных — hover.
   */
  copyButtonHideStrategy?: CopyButtonHideStrategy;
  /** Переопределяет режим показа кнопки для выбранной раскладки. */
  layoutPresets?: LayoutPresets<CopyLineLayoutDefaults>;
}>;

export function CopyLine({
  content,
  buttonSize = SIZE.S,
  className,
  valueToCopy: valueToCopyProp,
  onClick,
  copyButtonHideStrategy,
  layoutPresets,
  ...rest
}: CopyLineProps) {
  const { copyButtonHideStrategy: hideStrategy } = useLayoutDefaults<CopyLineLayoutDefaults>(
    { copyButtonHideStrategy: COPY_BUTTON_HIDE_STRATEGY.Hover },
    mergePresets(COPY_LINE_LAYOUT_PRESETS, layoutPresets),
    { copyButtonHideStrategy },
  );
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
      data-copy-button-hide-strategy={hideStrategy}
      {...extractSupportProps(rest)}
    >
      <span className={styles.content}>
        {isStringOrNumber(content) ? (
          <TruncateString data-test-id={TEST_IDS.copyLineTruncateString} text={String(content)} maxLines={1} />
        ) : (
          content
        )}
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
