import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { withInnerRefSupport } from '@ds/utils';

import { TEST_IDS } from '../../constants';
import { FooterIconButton, FooterTextButton } from '../../helperComponents';
import { AiFieldInputModelButtonProps } from '../../types';

export function AiFieldInputModelButton({
  label,
  icon,
  items,
  searchable = false,
  'aria-label': ariaLabel,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  'data-test-id': dataTestId = TEST_IDS.model,
  ...rest
}: AiFieldInputModelButtonProps) {
  const { layoutType } = useAdaptiveLayout();
  const externallyExpanded = ariaExpanded === true || ariaExpanded === 'true';

  if (icon && isMobileLayout(layoutType)) {
    const hasPopup = items !== undefined || ariaExpanded !== undefined;

    return (
      <FooterIconButton
        {...rest}
        icon={icon}
        items={items}
        searchable={searchable}
        pressed={externallyExpanded}
        aria-label={ariaLabel ?? label}
        aria-expanded={ariaExpanded}
        aria-haspopup={ariaHasPopup ?? (hasPopup ? 'dialog' : undefined)}
        data-test-id={dataTestId}
      />
    );
  }

  return (
    <FooterTextButton
      {...rest}
      label={label}
      items={items}
      width='model'
      searchable={searchable}
      pressed={externallyExpanded}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      data-test-id={dataTestId}
    />
  );
}

withInnerRefSupport(AiFieldInputModelButton);
