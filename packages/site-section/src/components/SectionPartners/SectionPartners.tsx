import { useAdaptiveLayout, useMatchMediaGeneric } from '@ds/adaptive';
import { Button } from '@ds/button';
import { PausePlayerSVG, PlayPlayerSVG } from '@ds/icons/interface/web';
import { CTA_ACCENT_CARD_SIZE, CtaAccentCard } from '@ds/site-cta-accent-card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { useValueControl, WithSupportProps } from '@ds/utils';
import { useEffect, useId, useState } from 'react';

import { siteSectionLocale } from '../../locale';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { PARTNERS_TEST_IDS } from './constants';
import { PartnerLogos, PartnerTestimonial } from './helperComponents';
import styles from './styles.module.scss';
import { SectionPartnersItem } from './types';

const DEFAULT_AUTO_PLAY_INTERVAL = 6000;
const MOTION_QUERY = {
  queryValues: { allowsMotion: '(prefers-reduced-motion: no-preference)' },
  initialValues: { allowsMotion: false },
};
const CARDS_THEME = { colorScheme: COLOR_SCHEME.Dark };

const CTA_LAYOUT_PRESETS = {
  desktopSmall: { size: CTA_ACCENT_CARD_SIZE.M },
  tablet: { size: CTA_ACCENT_CARD_SIZE.S },
  mobile: { size: CTA_ACCENT_CARD_SIZE.S },
};

export type SectionPartnersProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    'container' | 'title' | 'description' | 'titleTag' | 'background' | 'containerBackground' | 'id' | 'className'
  > & {
    /** Кейсы в порядке показа. При пустом списке остаются заголовок и ссылка на все кейсы. */
    items: SectionPartnersItem[];
    /** Акцентная ссылка на страницу со всеми кейсами. */
    allCasesLink?: { title: string; href: string; target?: string };
    /** Выбранный кейс, если выбором управляет родитель. */
    value?: string;
    /** Изначально выбранный кейс. По умолчанию показывается первый в списке. */
    defaultValue?: string;
    /** Получает идентификатор нового кейса при ручном или автоматическом переходе. */
    onChange?(value: string): void;
    /** Интервал смены кейсов в миллисекундах. По умолчанию 6000. Значение 0 отключает автопоказ. */
    autoPlayInterval?: number;
  }
>;

export function SectionPartners({
  items,
  allCasesLink,
  value,
  defaultValue,
  onChange,
  autoPlayInterval = DEFAULT_AUTO_PLAY_INTERVAL,
  'data-test-id': dataTestId = PARTNERS_TEST_IDS.root,
  ...sectionProps
}: SectionPartnersProps) {
  const { layoutType } = useAdaptiveLayout();
  const { allowsMotion } = useMatchMediaGeneric(MOTION_QUERY);
  const { t } = siteSectionLocale.useTranslations();
  const panelId = useId();

  const [selection, setSelection] = useValueControl({ value, defaultValue });
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);

  const current = items.find(item => item.value === selection) ?? items[0];
  const currentValue = current?.value;
  const canRotate = allowsMotion && items.length > 1 && Number.isFinite(autoPlayInterval) && autoPlayInterval > 0;

  useEffect(() => {
    if (value === undefined && selection !== currentValue) {
      setSelection(currentValue);
    }
  }, [value, selection, currentValue, setSelection]);

  useEffect(() => {
    if (!canRotate) {
      return;
    }

    function syncVisibility() {
      setPageVisible(!document.hidden);
    }

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, [canRotate]);

  function select(next: string) {
    if (next === currentValue) {
      return;
    }

    setSelection(next);
    onChange?.(next);
  }

  return (
    <SectionBasic data-test-id={dataTestId} {...sectionProps}>
      {(current || allCasesLink) && (
        <ChildThemeProvider value={CARDS_THEME}>
          <div
            className={styles.content}
            data-layout-type={layoutType}
            data-paused={paused || undefined}
            onFocusCapture={event => {
              if (event.target.matches(':focus-visible') && !event.target.closest('[data-rotation-control]')) {
                setPaused(true);
              }
            }}
          >
            {current && (
              <div className={styles.panel} id={panelId} data-test-id={PARTNERS_TEST_IDS.panel}>
                <PartnerTestimonial item={current} announce={!canRotate || paused} />
                {canRotate && (
                  <Button
                    className={styles.rotation}
                    size='s'
                    appearance='neutral'
                    data-rotation-control
                    data-test-id={PARTNERS_TEST_IDS.rotation}
                    aria-label={paused ? t('partnersResume') : t('partnersPause')}
                    icon={paused ? <PlayPlayerSVG /> : <PausePlayerSVG />}
                    onClick={() => setPaused(previous => !previous)}
                  />
                )}
              </div>
            )}
            <div className={styles.navigation}>
              {current && (
                <PartnerLogos
                  items={items}
                  value={current.value}
                  panelId={panelId}
                  interval={canRotate && pageVisible ? autoPlayInterval : 0}
                  onSelect={select}
                />
              )}
              {allCasesLink && (
                <CtaAccentCard
                  {...allCasesLink}
                  size={CTA_ACCENT_CARD_SIZE.M}
                  layoutPresets={CTA_LAYOUT_PRESETS}
                  className={styles.allCases}
                  data-test-id={PARTNERS_TEST_IDS.allCases}
                />
              )}
            </div>
          </div>
        </ChildThemeProvider>
      )}
    </SectionBasic>
  );
}
