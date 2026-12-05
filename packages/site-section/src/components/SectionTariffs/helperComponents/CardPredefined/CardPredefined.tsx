import { Button, ButtonProps } from '@ds/button';
import { PromoTag, PromoTagProps } from '@ds/promo-tag';
import { ButtonFilledAi, ButtonFilledAiProps } from '@ds/site-button';
import { QuestionTooltip, QuestionTooltipProps } from '@ds/tooltip';
import { MouseEvent } from 'react';

import { CardTariff, CardTariffProps, TEST_IDS } from '../CardTariff';
import styles from './styles.module.scss';

export type CardPredefinedPromoTag = Pick<PromoTagProps<'span'>, 'appearance'> & {
  /** Текст промо-тега, например «4 000 бонусных рублей». */
  label: string;
  /** Содержимое подсказки и доступное имя кнопки «?». Без значения подсказка не выводится. */
  tooltip?: Pick<QuestionTooltipProps, 'tip' | 'triggerLabel'>;
};

export type CardPredefinedButton = Pick<ButtonProps, 'disabled' | 'data-test-id'> &
  Pick<ButtonProps<'a'>, 'href' | 'target'> & {
    /** Текст основной кнопки. */
    label: string;
    /** Вызывается при нажатии кнопки или ссылки. Переходы и аналитика остаются у потребителя. */
    onClick?(event: MouseEvent<HTMLElement>): void;
  };

export type CardPredefinedProps = Omit<CardTariffProps, 'tag' | 'footer'> & {
  /** Настройки промо-тега. По умолчанию используется синее декоративное оформление. */
  promoTag?: CardPredefinedPromoTag;
  /** Основная кнопка. Для promo залитая, для остальных вариантов — контурная. С href выводится ссылка. */
  button?: CardPredefinedButton;
  /** Кнопка ИИ-помощника под основной. Текст по умолчанию берётся из локали ButtonFilledAi. */
  aiButton?: Pick<ButtonFilledAiProps, 'label' | 'href' | 'target' | 'onClick' | 'disabled' | 'data-test-id'>;
};

export function CardPredefined({ promoTag, button, aiButton, loading = false, ...card }: CardPredefinedProps) {
  const dataTestId = card['data-test-id'] ?? TEST_IDS.root;
  const { href, target, ...buttonProps } = button ?? {};
  const buttonDisabled = Boolean(button?.disabled || loading);
  const aiButtonDisabled = Boolean(aiButton?.disabled || loading);
  const actionProps = href && !buttonDisabled ? { as: 'a' as const, href, target } : { as: 'button' as const };

  const tag = promoTag && (
    <PromoTag
      data-test-id={TEST_IDS.promoTag(dataTestId)}
      as='span'
      appearance={promoTag.appearance ?? 'blue'}
      roleAppearance='decor'
      size='xs'
      label={promoTag.label}
      truncate={{ variant: 'end' }}
      afterContent={
        promoTag.tooltip && (
          <QuestionTooltip
            data-test-id={TEST_IDS.promoTooltip(dataTestId)}
            {...promoTag.tooltip}
            trigger='hoverAndFocusVisible'
            size='xs'
            className={styles.question}
          />
        )
      }
    />
  );

  const footer = (button || aiButton) && (
    <>
      {button && (
        <Button
          {...buttonProps}
          {...actionProps}
          data-test-id={button['data-test-id'] ?? TEST_IDS.button(dataTestId)}
          view={card.type === 'promo' ? 'filled' : 'outline'}
          appearance='neutral'
          fullWidth
          disabled={buttonDisabled}
        />
      )}
      {aiButton && (
        <ButtonFilledAi
          {...aiButton}
          href={aiButtonDisabled ? undefined : aiButton.href}
          fullWidth
          disabled={aiButtonDisabled}
        />
      )}
    </>
  );

  return <CardTariff {...card} loading={loading} tag={tag} footer={footer} />;
}
