import { APPEARANCE, Button, SIZE, View } from '@ds/button';
import { extractSupportProps } from '@ds/utils';

import { BannerButton } from '../../types';

export type BannerActionButtonProps = {
  /** Данные кнопки. */
  button: BannerButton;
  /** Вид: основная — filled, дополнительная — outline. */
  view: View;
  /** На всю ширину контейнера. */
  fullWidth: boolean;
  /** `data-test-id` кнопки. */
  testId: string;
};

export function BannerActionButton({
  button: { label, href, target, onClick, 'data-test-id': buttonTestId, ...rest },
  view,
  fullWidth,
  testId,
}: BannerActionButtonProps) {
  const common = {
    label,
    view,
    size: SIZE.M,
    fullWidth,
    appearance: APPEARANCE.Neutral,
    onClick,
    'data-test-id': buttonTestId ?? testId,
    ...extractSupportProps(rest),
  };

  if (!href) {
    return <Button {...common} />;
  }

  const linkTarget = typeof target === 'string' && target ? target : '_self';

  return <Button {...common} as='a' href={href} target={linkTarget} />;
}
