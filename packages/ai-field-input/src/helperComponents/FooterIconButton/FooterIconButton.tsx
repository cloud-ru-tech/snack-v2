import { APPEARANCE, Button, SIZE, VIEW } from '@ds/button';
import { withInnerRefSupport, WithSupportProps } from '@ds/utils';
import { MouseEventHandler, ReactNode } from 'react';

import { useAiFieldInputContext } from '../../context';
import { AiFieldInputFooterButtonBaseProps, AiFieldInputFooterMenuProps } from '../../types';
import { FooterMenu } from '../FooterMenu';

export type FooterIconButtonProps = WithSupportProps<
  AiFieldInputFooterButtonBaseProps &
    AiFieldInputFooterMenuProps & {
      icon: ReactNode;
      'aria-label': string;
      searchable?: boolean;
      pressed?: boolean;
      onMouseDown?: MouseEventHandler<HTMLButtonElement>;
    }
>;

export function FooterIconButton({
  icon,
  disabled: disabledProp = false,
  tooltip,
  onClick,
  onMouseDown,
  innerRef,
  className,
  items,
  onSelect,
  searchable,
  pressed: pressedProp,
  'aria-expanded': ariaExpanded,
  ...rest
}: FooterIconButtonProps) {
  const { disabled: fieldDisabled } = useAiFieldInputContext();
  const disabled = disabledProp || fieldDisabled;

  return (
    <FooterMenu
      items={items}
      onSelect={onSelect}
      tooltip={tooltip}
      triggerRef={innerRef}
      disabled={disabled}
      searchable={searchable}
    >
      {({ pressed: menuPressed, ref, onKeyDown }) => {
        const isPressed = items ? menuPressed : pressedProp;

        return (
          <Button
            {...rest}
            view={VIEW.Simple}
            appearance={APPEARANCE.Neutral}
            size={SIZE.M}
            icon={icon}
            disabled={disabled}
            className={className}
            innerRef={ref}
            aria-expanded={items ? menuPressed : ariaExpanded}
            data-pressed={isPressed || undefined}
            onClick={onClick}
            onMouseDown={onMouseDown}
            onKeyDown={onKeyDown}
          />
        );
      }}
    </FooterMenu>
  );
}

withInnerRefSupport(FooterIconButton);
