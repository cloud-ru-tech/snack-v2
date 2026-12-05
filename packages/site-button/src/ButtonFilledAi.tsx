import { AiIconGiga, VARIANT } from '@ds/ai-icon-giga';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { MouseEvent } from 'react';

import { BUTTON_FILLED_AI_APPEARANCE, TEST_IDS } from './constants';
import { buttonFilledAiLocale } from './locale';
import styles from './styles.module.scss';

export type ButtonFilledAiProps = WithSupportProps<{
  /** Текст кнопки. По умолчанию «Рассчитать в консоли», для neutral — «Гига». */
  label?: string;
  /** Градиентная заливка или нейтральная с градиентной иконкой. По умолчанию gradient. */
  appearance?: 'gradient' | 'neutral';
  /** Размер кнопки. По умолчанию m. */
  size?: 's' | 'm' | 'l';
  /** Ссылка на помощника. Без ссылки используется button. */
  href?: string;
  /** Где открыть ссылку. Например, _blank — в новой вкладке. */
  target?: string;
  /** Вызывается при нажатии. Аналитика и переходы задаются потребителем. */
  onClick?(event: MouseEvent<HTMLElement>): void;
  /** Запрещает взаимодействие с кнопкой или ссылкой. */
  disabled?: boolean;
  /** Растягивает кнопку на ширину родителя. */
  fullWidth?: boolean;
  /** CSS-класс корневого элемента. */
  className?: string;
}>;

export function ButtonFilledAi({
  label,
  appearance = BUTTON_FILLED_AI_APPEARANCE.Gradient,
  size = 'm',
  href,
  target,
  onClick,
  disabled = false,
  fullWidth = false,
  className,
  'data-test-id': dataTestId = TEST_IDS.root,
  ...rest
}: ButtonFilledAiProps) {
  const { t } = buttonFilledAiLocale.useTranslations();

  const Component = href ? 'a' : 'button';
  const text = label ?? (appearance === BUTTON_FILLED_AI_APPEARANCE.Neutral ? t('assistantName') : t('calculate'));

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  return (
    <Component
      className={cn(styles.root, className)}
      role={href ? 'link' : undefined}
      href={disabled ? undefined : href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      type={href ? undefined : 'button'}
      disabled={href ? undefined : disabled}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      data-size={size}
      data-appearance={appearance}
      data-disabled={disabled || undefined}
      data-full-width={fullWidth || undefined}
      data-test-id={dataTestId}
      onClick={handleClick}
      {...extractSupportProps(rest)}
    >
      <span className={styles.stateLayer} aria-hidden />
      {appearance === BUTTON_FILLED_AI_APPEARANCE.Neutral && <span className={styles.label}>{t('calculateWith')}</span>}
      <span className={styles.actionLabel}>
        <AiIconGiga
          data-test-id={TEST_IDS.iconGiga}
          className={styles.icon}
          size={size === 's' ? 16 : 24}
          variant={appearance === BUTTON_FILLED_AI_APPEARANCE.Neutral ? VARIANT.LogoLight : VARIANT.Neutral}
        />
        <span className={styles.label}>{text}</span>
      </span>
    </Component>
  );
}
