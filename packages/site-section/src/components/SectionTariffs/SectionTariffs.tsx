import { LAYOUT_TYPE, useAdaptiveLayout } from '@ds/adaptive';
import { Carousel, CarouselProps } from '@ds/carousel';
import { ORIENTATION, TabsSegmented, VerticalTabsSegmentedItem } from '@ds/site-tabs-segmented';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { WithSupportProps } from '@ds/utils';
import { ReactNode, useId, useMemo } from 'react';

import { siteSectionLocale } from '../../locale';
import { getNestedHeadingTag, isDesktopLayout } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { CAROUSEL_GAP, TARIFFS_TEST_IDS, VISIBLE_CARDS } from './constants';
import { CardPredefined, CardPredefinedProps } from './helperComponents';
import styles from './styles.module.scss';

export type SectionTariffsCard = Omit<CardPredefinedProps, 'titleTag'> & {
  /** Уникальный идентификатор карточки. Сохраняйте его при обновлении цены и опций. */
  id: string;
};

export type SectionTariffsProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    | 'container'
    | 'title'
    | 'description'
    | 'titleTag'
    | 'background'
    | 'containerBackground'
    | 'id'
    | 'className'
    | 'data-test-id'
  > & {
    /** Данные карточек выбранного продукта. Для каждого объекта секция создаёт CardPredefined; цены и параметры готовятся снаружи. */
    cards: SectionTariffsCard[];
    /** Расположение вкладок. vertical — боковое меню на desktop; на остальных раскладках используется горизонтальный ряд. */
    navigation?: 'horizontal' | 'vertical';
    /** Вкладки продуктов с иконками. В боковом меню можно добавить описание и ссылку через link. */
    tabBarItems?: VerticalTabsSegmentedItem[];
    /** Значение выбранного продукта. Карточки этого продукта передаются в cards. */
    tabBarValue?: string;
    /** Вызывается при выборе продукта. Обновление cards выполняется снаружи. */
    onTabBarChange?(value: string): void;
    /** Элементы над тарифами при горизонтальной навигации, например выбор периода расчёта. */
    filters?: ReactNode;
    /** Пояснение под тарифами, а при боковой навигации — под вкладками. */
    disclaimer?: ReactNode;
    /** Содержимое вместо карусели, если cards пуст. */
    emptyState?: ReactNode;
    /** Управление страницей карусели снаружи. При смене продукта потребитель может сбросить page в 0. */
    carouselState?: CarouselProps['state'];
  }
>;

const EMPTY_TABS: VerticalTabsSegmentedItem[] = [];
const DARK_CARDS = { colorScheme: COLOR_SCHEME.Dark };
const INHERITED_THEME = {};

export function SectionTariffs({
  container,
  title,
  description,
  titleTag = 'h2',
  background,
  containerBackground,
  id,
  className,
  cards,
  navigation = 'horizontal',
  tabBarItems = EMPTY_TABS,
  tabBarValue,
  onTabBarChange,
  filters,
  disclaimer,
  emptyState,
  carouselState,
  'data-test-id': dataTestId = TARIFFS_TEST_IDS.root,
  ...rest
}: SectionTariffsProps) {
  const { layoutType } = useAdaptiveLayout();

  const { t } = siteSectionLocale.useTranslations();
  const panelId = useId();
  const cardTitleTag = title ? getNestedHeadingTag(titleTag) : titleTag;
  const items = useMemo(() => tabBarItems.map(item => ({ ...item, 'aria-controls': panelId })), [tabBarItems, panelId]);
  const hasNavigation = items.length > 0;
  const isVertical = hasNavigation && navigation === 'vertical' && layoutType === LAYOUT_TYPE.Desktop;
  const showItems = Math.min(cards.length || 1, isVertical ? 3 : VISIBLE_CARDS[layoutType]);

  const tabsLayout = isVertical
    ? { orientation: ORIENTATION.Vertical }
    : { orientation: ORIENTATION.Horizontal, wrap: isDesktopLayout(layoutType) };

  return (
    <SectionBasic
      container={container}
      title={title}
      description={description}
      titleTag={titleTag}
      background={background}
      containerBackground={containerBackground}
      id={id}
      className={className}
      data-test-id={dataTestId}
      {...rest}
    >
      <div className={styles.content} data-vertical={isVertical || undefined} data-layout-type={layoutType}>
        {hasNavigation && (
          <div className={styles.navigation}>
            <TabsSegmented
              {...tabsLayout}
              items={items}
              value={tabBarValue}
              onChange={onTabBarChange}
              size='m'
              aria-label={t('tariffProducts')}
              data-test-id={TARIFFS_TEST_IDS.tabs}
            />
            {isVertical && disclaimer && <div className={styles.disclaimer}>{disclaimer}</div>}
          </div>
        )}
        <div
          id={panelId}
          role={hasNavigation ? 'tabpanel' : undefined}
          aria-label={hasNavigation ? t('tariffPlans') : undefined}
          tabIndex={hasNavigation ? 0 : undefined}
          className={styles.tariffs}
          style={{ '--tariff-visible-cards': showItems }}
          data-layout-type={layoutType}
        >
          {navigation === 'horizontal' && filters && <div data-test-id={TARIFFS_TEST_IDS.filters}>{filters}</div>}
          {cards.length > 0 ? (
            <ChildThemeProvider value={isVertical ? DARK_CARDS : INHERITED_THEME} className={styles.cards}>
              <Carousel
                key={tabBarValue}
                showItems={showItems}
                scrollBy={1}
                gap={CAROUSEL_GAP}
                pagination={cards.length > showItems}
                arrows={cards.length > showItems}
                state={carouselState}
                data-test-id={TARIFFS_TEST_IDS.carousel}
              >
                {cards.map(({ id, ...card }) => (
                  <CardPredefined key={id} {...card} titleTag={cardTitleTag} />
                ))}
              </Carousel>
            </ChildThemeProvider>
          ) : (
            emptyState
          )}
          {!isVertical && disclaimer && <div className={styles.disclaimer}>{disclaimer}</div>}
        </div>
      </div>
    </SectionBasic>
  );
}
