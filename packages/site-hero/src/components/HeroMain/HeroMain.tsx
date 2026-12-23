import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { CarouselProps } from '@ds/carousel';
import { SiteImage } from '@ds/site-media';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode, useId } from 'react';

import { CONTAINER, MAX_PROMOS, TEST_IDS } from './constants';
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
  container?: typeof CONTAINER.New | typeof CONTAINER.Old;
  /**
   * Включает нижний градиент на всю ширину высокого desktop. При ширине меньше 1440 px и высоте hero до 680 px градиент включается автоматически.
   * @default false
   */
  showCompactBackgroundFade?: boolean;
  /** Фоновое изображение. Компонент масштабирует и смещает его по текущей раскладке. */
  backgroundImage?: string;
  /**
   * До шести промокарточек. При ширине от 1280 px и `container="new"` видны две карточки, иначе — одна.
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
    container = CONTAINER.New,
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
  const showContentFade = Boolean(backgroundImage) && layoutType === LAYOUT_TYPE.Tablet;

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
            <HeroPromoCarousel
              promos={promos.slice(0, MAX_PROMOS)}
              state={state}
              autoSwipe={autoSwipe}
              container={container}
            />
          )}
        </div>
      </section>
    </ChildThemeProvider>
  );
}
