import { Button } from '@ds/button';
import { Pagination, PaginationProps } from '@ds/pagination';

import { TEST_IDS } from '../../constants';
import { siteSectionLocale } from '../../locale';
import { SectionMoreButton } from '../../types';
import styles from './styles.module.scss';

export type SectionFooterProps = {
  /** Настройки пагинации. */
  pagination?: PaginationProps;
  /** Кнопка «Показать еще». */
  moreButton?: SectionMoreButton;
  /** Действия внизу секции. */
  buttons?: SectionMoreButton[];
};

/** Футер секции (Figma `sectionFooter`): пагинация и кнопка «Показать еще» по центру. */
export function SectionFooter({ pagination, moreButton, buttons = [] }: SectionFooterProps) {
  const { t } = siteSectionLocale.useTranslations();
  const actions = moreButton ? [...buttons, moreButton] : buttons;

  return (
    <div
      className={styles.sectionFooter}
      data-multiple={actions.length > 1 || undefined}
      data-test-id={TEST_IDS.footer}
    >
      {pagination && <Pagination {...pagination} data-test-id={pagination['data-test-id'] ?? TEST_IDS.pagination} />}
      {actions.map((button, index) => (
        <Button
          key={`${button.href ?? button.label}-${index}`}
          {...(button.href ? { as: 'a', href: button.href, target: button.target } : { type: 'button' })}
          label={button.label ?? t('showMore')}
          onClick={button.onClick}
          view='outline'
          appearance='neutral'
          size='l'
          className={button.className}
          data-test-id={button['data-test-id'] ?? TEST_IDS.moreButton}
        />
      ))}
    </div>
  );
}
