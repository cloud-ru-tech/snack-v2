import { Button } from '@ds/button';
import { BookmarkSVG } from '@ds/icons/interface/product';

import { siteHeroLocale } from '../../../locale';
import type { HeroPageActionOptions } from '../../../types';
import styles from './styles.module.scss';

type BookmarkButtonProps = {
  pageActions: HeroPageActionOptions;
  compact: boolean;
  testId: string;
};

export function BookmarkButton({ pageActions, compact, testId }: BookmarkButtonProps) {
  const { t } = siteHeroLocale.useTranslations();
  const { saved } = pageActions;
  const label = saved ? t('saved') : t('save');

  return (
    <Button
      appearance='neutral'
      view='function'
      size='m'
      minWidth={compact}
      icon={<BookmarkSVG className={saved ? styles.savedIcon : undefined} />}
      label={compact ? undefined : label}
      aria-label={label}
      aria-pressed={saved}
      data-test-id={testId}
      onClick={() => pageActions.onSavedChange(!saved)}
    />
  );
}
