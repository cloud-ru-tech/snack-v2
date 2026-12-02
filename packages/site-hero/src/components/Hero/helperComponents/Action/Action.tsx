import { Button, ButtonProps } from '@ds/button';

import { HeroAction } from '../../../../types';
import { isAllowedHref } from '../../utils';

type ActionProps = {
  action: HeroAction;
  appearance: ButtonProps['appearance'];
  view: ButtonProps['view'];
  testId: string;
};

export function Action({ action, appearance, view, testId }: ActionProps) {
  const { href, target, onClick, 'data-test-id': actionTestId = testId, ...props } = action;
  const common = {
    'data-test-id': actionTestId,
    ...props,
    appearance,
    view,
    size: 'l' as const,
  };

  if (href && (action.disabled || !isAllowedHref(href))) {
    return <Button {...common} as='span' role='link' disabled aria-disabled />;
  }

  return href ? (
    <Button {...common} as='a' href={href} target={target} onClick={onClick} />
  ) : (
    <Button {...common} onClick={onClick} />
  );
}
