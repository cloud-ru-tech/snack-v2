import { siteHeroLocale } from '../../../../locale';
import styles from '../../styles.module.scss';
import { HeroWebinarProps } from '../../types';

type WebinarNavProps = {
  items: NonNullable<HeroWebinarProps['navigation']>;
  activeHref?: string;
};

export function WebinarNav(props: WebinarNavProps) {
  const { items, activeHref } = props;
  const { t } = siteHeroLocale.useTranslations();

  return (
    <nav className={styles.nav} aria-label={t('webinarNavigation')}>
      {items.map(({ href, label }) => (
        <a key={href} href={href} aria-current={href === (activeHref ?? items[0]?.href) ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
