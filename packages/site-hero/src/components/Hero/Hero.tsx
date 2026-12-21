import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { BreadcrumbsProps } from '@ds/breadcrumbs';
import { SiteImage } from '@ds/site-media';
import { NavBarProps } from '@ds/site-navbar';
import { ChildThemeProvider, COLOR_SCHEME, ColorScheme } from '@ds/theme';
import { QuestionTooltipProps } from '@ds/tooltip';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { CSSProperties, ReactNode } from 'react';

import { HERO_ASPECT_RATIO, HERO_LAYOUT, TEST_IDS } from '../../constants';
import { HeroAction, HeroMedia } from '../../types';
import { HeroBody } from './helperComponents/HeroBody';
import { HeroNavigation } from './helperComponents/HeroNavigation';
import styles from './styles.module.scss';

type HeroComposition =
  | {
      /** Раскладка первого экрана. По умолчанию `split`. */
      layout?: typeof HERO_LAYOUT.Split;
      /** Иллюстрация рядом с текстом на desktop и под действиями на tablet и mobile. */
      media?: HeroMedia;
    }
  | {
      layout: typeof HERO_LAYOUT.Centered;
      media?: undefined;
    };

export type HeroProps = WithSupportProps<{
  /** Заголовок страницы (h1). Поддерживает строчную HTML-разметку. */
  title: string;
  /** Текст подсказки в конце заголовка. Если текст пустой, значок скрыт. */
  tooltipText?: string;
  /** Положение подсказки относительно значка. По умолчанию `top`. */
  tooltipPlacement?: QuestionTooltipProps['placement'];
  /** Надзаголовок со строчной HTML-разметкой. */
  subtitle?: string;
  /** Описание под заголовком. Поддерживает HTML-разметку. */
  description?: string;
  /** Путь к текущей странице. Последний пункт обозначает текущую страницу. */
  breadcrumbs?: BreadcrumbsProps['items'];
  /** Теги перед заголовочным блоком, например несколько элементов PromoTag. */
  tags?: ReactNode;
  /** Основное действие. */
  primaryAction?: HeroAction;
  /** Вторичное действие. Может использоваться отдельно. */
  secondaryAction?: HeroAction;
  /** Настройки NavBar со ссылками на разделы страницы или собственная панель навигации. */
  navBar?: NavBarProps | ReactNode;
  /** CSS-фон секции на всю ширину страницы. */
  background?: CSSProperties['background'];
  /** CSS-фон внутри полей секции, например цвет или изображение с позицией и размером. */
  contentBackground?: CSSProperties['background'];
  /** Тема контента. По умолчанию centered использует тёмную тему, split наследует тему страницы. */
  colorScheme?: ColorScheme;
  /** HTML-идентификатор секции. */
  id?: string;
  /** CSS-класс секции. */
  className?: string;
}> &
  HeroComposition;

/** Первый экран страницы с заголовком, действиями и навигацией. */
export function Hero({
  layout = HERO_LAYOUT.Split,
  media,
  navBar,
  background,
  contentBackground,
  colorScheme,
  id,
  className,
  'data-test-id': testId = TEST_IDS.root,
  ...body
}: HeroProps) {
  const { layoutType } = useAdaptiveLayout();
  const narrow = layoutType === LAYOUT_TYPE.Tablet || layoutType === LAYOUT_TYPE.Mobile;

  const centered = layout === HERO_LAYOUT.Centered;
  const scheme = colorScheme ?? (centered ? COLOR_SCHEME.Dark : undefined);

  return (
    <section
      id={id}
      className={cn(styles.hero, narrow && styles.narrow, centered && styles.centered, className)}
      style={{ background }}
      data-layout={layout}
      data-layout-type={layoutType}
      data-test-id={testId}
      {...extractSupportProps(body)}
    >
      <ChildThemeProvider value={{ colorScheme: scheme }}>
        <div className={styles.surface} style={{ background: contentBackground }} data-color-scheme={scheme}>
          {centered && Boolean(body.breadcrumbs?.length) && <span className={styles.breadcrumbsScrim} aria-hidden />}
          <div className={styles.row}>
            <HeroBody {...body} centered={centered} />
            {!centered && media && (
              <div className={styles.mediaFrame} data-aspect-ratio={media.aspectRatio ?? HERO_ASPECT_RATIO.Landscape}>
                <SiteImage className={styles.media} src={media.src} alt={media.alt} data-test-id={TEST_IDS.media} />
              </div>
            )}
          </div>
          <HeroNavigation navBar={navBar} />
        </div>
      </ChildThemeProvider>
    </section>
  );
}
