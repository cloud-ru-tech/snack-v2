import { PlusSVG } from '@ds/icons/interface/system';
import { withInnerRefSupport } from '@ds/utils';
import { MouseEvent, useCallback } from 'react';

import { TEST_IDS } from '../../constants';
import { useAiFieldInputContext } from '../../context';
import { FooterIconButton } from '../../helperComponents';
import { aiFieldInputLocale } from '../../locale';
import { AiFieldInputPlusButtonProps } from '../../types';

/**
 * Кнопка добавления в футере поля. Без `items` у поля с `files` открывает выбор файлов; `onClick`
 * вызывается в любом случае. С `items` открывает список, выбор файла — через `openFilePicker`
 * из `useAiFieldInputActions` в `onSelect`.
 */
export function AiFieldInputPlusButton({
  'data-test-id': dataTestId = TEST_IDS.plus,
  items,
  onClick,
  ...rest
}: AiFieldInputPlusButtonProps) {
  const { t } = aiFieldInputLocale.useTranslations();
  const { openFilePicker } = useAiFieldInputContext();

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!items) openFilePicker?.();
    },
    [onClick, items, openFilePicker],
  );

  return (
    <FooterIconButton
      {...rest}
      items={items}
      onClick={handleClick}
      icon={<PlusSVG />}
      aria-label={t('plus')}
      data-test-id={dataTestId}
    />
  );
}

withInnerRefSupport(AiFieldInputPlusButton);
