import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { CarouselProps } from '@ds/carousel';
import { SiteImage } from '@ds/site-media';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode, useId } from 'react';

import { MAX_PROMOS, TEST_IDS } from './constants';
import { HeroIntro, HeroPromoCarousel } from './helperComponents';
import styles from './styles.module.scss';
import { HeroFact, HeroPromo } from './types';

const HERO_THEME = { colorScheme: COLOR_SCHEME.Dark };

export type HeroMainProps = WithSupportProps<{
  /** Основной заголовок. Поддерживает строчную HTML-разметку. */
  title: string;
  /** Подзаголовок под основным заголовком. */
  subtitle?: string;
  /** Кнопки под подзаголовком. */
  actions?: ReactNode;
  /** Факты под кнопками. */
  facts?: HeroFact[];
  /**
   * Ширина контента и отступы, как у SectionBasic.
   * @default new
   */
  container?: 'new' | 'old';
  /**
   * Включает нижний градиент на высоком desktop. При высоте hero до 680 px он включается автоматически.
   * @default false
   */
  showCompactBackgroundFade?: boolean;
  /** URL фонового изображения. Заполняет весь hero с сохранением пропорций. */
  backgroundImage?: string;
  /**
   * До шести промокарточек. При ширине от 1280 px видны две карточки, ниже — одна.
   * @default []
   */
  promos?: HeroPromo[];
  /** Состояние карусели для управления извне. Номер страницы начинается с нуля. */
  state?: CarouselProps['state'];
  /**
   * Интервал автоматического перелистывания в секундах. По умолчанию 5. Значение 0 отключает автопрокрутку.
   * @default 5
   */
  autoSwipe?: number;
  /** HTML-атрибут id секции. */
  id?: string;
  /** CSS-класс корневой секции. */
  className?: string;
}>;

export function HeroMain(props: HeroMainProps) {
  const {
    title,
    subtitle,
    actions,
    facts,
    container = 'new',
    showCompactBackgroundFade = false,
    backgroundImage,
    promos = [],
    state,
    autoSwipe = 5,
    id,
    className,
    ...rest
  } = props;

  const { layoutType } = useAdaptiveLayout();

  const titleId = useId();
  const showContentFade =
    Boolean(backgroundImage) && (layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile);

  return (
    <ChildThemeProvider value={HERO_THEME} className={styles.theme}>
      <section
        id={id}
        className={cn(styles.hero, className)}
        data-layout-type={layoutType}
        data-container={container}
        data-compact-fade={showCompactBackgroundFade || undefined}
        aria-labelledby={titleId}
        {...extractSupportProps(rest)}
        data-test-id={rest['data-test-id'] ?? TEST_IDS.root}
      >
        {backgroundImage && (
          <div className={styles.backdrop} aria-hidden>
            <SiteImage
              className={styles.background}
              src={backgroundImage}
              alt=''
              draggable={false}
              data-test-id={TEST_IDS.background}
            />
            <div className={styles.overlay} />
          </div>
        )}
        <div className={cn(styles.container, showContentFade && styles.contentFade)}>
          <HeroIntro titleId={titleId} title={title} subtitle={subtitle} actions={actions} facts={facts} />
          {promos.length > 0 && (
            <HeroPromoCarousel promos={promos.slice(0, MAX_PROMOS)} state={state} autoSwipe={autoSwipe} />
          )}
        </div>
      </section>
    </ChildThemeProvider>
  );
}
