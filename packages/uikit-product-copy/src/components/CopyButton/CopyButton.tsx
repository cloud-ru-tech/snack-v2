import { Button, ButtonProps } from '@ds/button';
import { CheckSVG, CopySVG } from '@ds/icons/interface/system';
import { extractSupportProps, useCopyToClipboard, WithSupportProps } from '@ds/utils';
import { MouseEventHandler } from 'react';

import { CopyTooltip } from '../../shared/CopyTooltip';

export type CopyButtonProps = WithSupportProps<{
  /** Значение для копирования и подсказки. */
  valueToCopy: string | number;
  /** Размер кнопки (s / m / l). По-умолчанию s. */
  size?: ButtonProps['size'];
  /** Текст рядом с иконкой. Если не задан — кнопка отображается только с иконкой. */
  label?: string;
  /** Дополнительный класс. */
  className?: string;
  /** Доп. обработчик клика. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Отключённое состояние: копирование не выполняется, `onClick` не вызывается. */
  disabled?: boolean;
}>;

export function CopyButton({ valueToCopy, size = 's', label, className, onClick, disabled, ...rest }: CopyButtonProps) {
  const value = String(valueToCopy);
  const { isChecked, copy } = useCopyToClipboard();

  const handleClick: MouseEventHandler<HTMLButtonElement> = event => {
    event.stopPropagation();
    if (disabled) return;
    copy(value);
    onClick?.(event);
  };

  return (
    <CopyTooltip value={value}>
      <Button
        {...extractSupportProps(rest)}
        className={className}
        view='function'
        appearance='neutral'
        size={size}
        disabled={disabled}
        type='button'
        aria-label={label ? undefined : 'Copy'}
        label={label}
        icon={isChecked ? <CheckSVG /> : <CopySVG />}
        iconPosition='after'
        onClick={handleClick}
      />
    </CopyTooltip>
  );
}
