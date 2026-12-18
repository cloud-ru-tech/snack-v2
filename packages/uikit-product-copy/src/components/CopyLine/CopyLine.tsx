import { LayoutPresets, mergePresets, useLayoutDefaults } from '@ds/adaptive';
import { Button, ButtonProps, SIZE } from '@ds/button';
import { CheckSVG, CopySVG } from '@ds/icons/interface/system';
import { TruncateString } from '@ds/truncate-string';
import { extractSupportProps, useCopyToClipboard, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEventHandler, ReactNode } from 'react';

import { TEST_IDS } from '../../constants';
import { CopyTooltip } from '../../shared/CopyTooltip';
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
  /** Содержимое строки. Длинный текст сокращается с многоточием. */
  content: ReactNode;
  /** Размер встроенной кнопки копирования. По умолчанию s. */
  buttonSize?: ButtonProps['size'];
  /** Значение для копирования и подсказки. По умолчанию используется строка или число из `content`. */
  valueToCopy?: string | number;
  /** Показывает полное копируемое значение в подсказке. По умолчанию включена. */
  tooltip?: boolean;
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
  tooltip = true,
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
  const valueToCopy = String(valueToCopyProp ?? (isStringOrNumber(content) ? content : ''));
  const { isChecked, copy } = useCopyToClipboard();
  const Icon = isChecked ? CheckSVG : CopySVG;

  const handleClick: MouseEventHandler<HTMLDivElement> = event => {
    event.stopPropagation();
    copy(valueToCopy);
    onClick?.(event);
  };

  return (
    <CopyTooltip value={tooltip ? valueToCopy : ''}>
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
            <TruncateString
              data-test-id={TEST_IDS.copyLineTruncateString}
              text={String(content)}
              maxLines={1}
              hideTooltip
            />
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
    </CopyTooltip>
  );
}
