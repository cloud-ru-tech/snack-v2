import { APPEARANCE, Button, VIEW as BUTTON_VIEW } from '@ds/button';
import { TOOLBAR_AFTER_OVERFLOW_ATTR } from '@ds/toolbar';
import { DataTestIdProps } from '@ds/utils';
import { MouseEvent, ReactNode } from 'react';

type RenderToolbarAfterOverflowButtonParams = DataTestIdProps & {
  'aria-label': string;
  icon: ReactNode;
  onClick: (event: MouseEvent<HTMLElement>) => void;
};

export function renderToolbarAfterOverflowButton({
  'aria-label': ariaLabel,
  icon,
  onClick,
  'data-test-id': dataTestId,
}: RenderToolbarAfterOverflowButtonParams) {
  return (
    <Button
      {...{ [TOOLBAR_AFTER_OVERFLOW_ATTR]: true }}
      size='m'
      view={BUTTON_VIEW.Function}
      appearance={APPEARANCE.Neutral}
      icon={icon}
      aria-label={ariaLabel}
      onClick={onClick}
      data-test-id={dataTestId}
    />
  );
}
