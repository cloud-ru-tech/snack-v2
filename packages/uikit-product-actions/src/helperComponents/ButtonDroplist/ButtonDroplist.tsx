import { Button, ButtonProps, VIEW } from '@ds/button';
import { ChevronDownSVG, ChevronUpSVG } from '@ds/icons/interface/system';
import { Droplist, DroplistProps } from '@ds/list';
import { useValueControl } from '@ds/utils';
import { useMemo } from 'react';

import { TEST_IDS } from '../../constants';

export type ButtonDroplistProps = {
  button:
    | (Omit<ButtonProps, 'appearance' | 'view'> & { buttonType?: 'filled' })
    | (Omit<ButtonProps, 'icon' | 'iconPosition' | 'appearance' | 'view'> & { buttonType?: 'function' });
  list: Pick<DroplistProps, 'items' | 'closeDroplistOnItemClick' | 'className' | 'open' | 'onOpenChange'>;
};

export function ButtonDroplist({ button, list }: ButtonDroplistProps) {
  const [open = false, onOpenChange] = useValueControl<boolean>({ onChange: list.onOpenChange, value: list.open });

  const Icon = open ? ChevronUpSVG : ChevronDownSVG;

  const buttonProps: ButtonProps = useMemo(() => {
    const { buttonType = 'function', ...props } = button;
    return buttonType === 'filled'
      ? { ...props, view: VIEW.Filled, appearance: 'primary' }
      : { ...props, view: VIEW.Function, appearance: 'neutral', icon: <Icon />, iconPosition: 'after' };
  }, [button, Icon]);

  return (
    <Droplist
      data-test-id={TEST_IDS.buttonDroplist}
      {...list}
      open={open}
      onOpenChange={onOpenChange}
      selection={{
        mode: 'single',
        value: 'null',
      }}
      size='m'
    >
      <Button {...buttonProps} />
    </Droplist>
  );
}
