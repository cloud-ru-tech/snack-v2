import { useAdaptiveLayout } from '@ds/adaptive';
import { Breadcrumbs, BreadcrumbsProps } from '@ds/breadcrumbs';
import { SiteImage } from '@ds/site-media';
import { NavBarProps } from '@ds/site-navbar';
import { ChildThemeProvider, COLOR_SCHEME, ColorScheme } from '@ds/theme';
import { QuestionTooltipProps } from '@ds/tooltip';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { CSSProperties, ReactNode, useMemo } from 'react';

import { HERO_ASPECT_RATIO, HERO_LAYOUT, TEST_IDS } from '../../constants';
import { HeroAction, HeroMedia, HeroPageActionOptions } from '../../types';
import { BookmarkButton } from '../shared/BookmarkButton';
import { HeroTop } from '../shared/HeroTop';
import { isTabletOrMobileLayout } from '../shared/utils';
import { HeroBody } from './helperComponents/HeroBody';
import { HeroNavigation } from './helperComponents/HeroNavigation';
import styles from './styles.module.scss';
import { isAllowedHref } from './utils';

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
  /** Настройки кнопки «Добавить в закладки» в верхней строке. */
  pageActions?: HeroPageActionOptions;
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
  breadcrumbs,
  pageActions,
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

  const isTabletOrMobile = isTabletOrMobileLayout(layoutType);
  const centered = layout === HERO_LAYOUT.Centered;
  const scheme = colorScheme ?? (centered ? COLOR_SCHEME.Dark : undefined);

  const items = useMemo(
    () =>
      breadcrumbs?.map(item =>
        item.href && !isAllowedHref(item.href) ? { ...item, href: undefined, onClick: undefined } : item,
      ),
    [breadcrumbs],
  );

  const crumbChain = items && items.length > 0 && (
    <Breadcrumbs
      className={styles.crumbChain}
      items={items}
      size='xs'
      inactiveLastItem
      data-test-id={TEST_IDS.breadcrumbs}
    />
  );

  return (
    <section
      id={id}
      className={cn(styles.hero, isTabletOrMobile && styles.narrow, centered && styles.centered, className)}
      style={{ background }}
      data-layout={layout}
      data-layout-type={layoutType}
      data-test-id={testId}
      {...extractSupportProps(body)}
    >
      <ChildThemeProvider value={{ colorScheme: scheme }}>
        <div className={styles.surface} style={{ background: contentBackground }} data-color-scheme={scheme}>
          {centered && crumbChain && <span className={styles.breadcrumbsScrim} aria-hidden />}
          {pageActions && (
            <HeroTop breadcrumbs={crumbChain} className={styles.top}>
              <BookmarkButton pageActions={pageActions} compact={isTabletOrMobile} testId={TEST_IDS.bookmark} />
            </HeroTop>
          )}
          <div className={styles.row}>
            <HeroBody {...body} centered={centered} breadcrumbs={!pageActions && crumbChain} />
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
