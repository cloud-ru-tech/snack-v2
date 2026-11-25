import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { CtaAccentCard } from '@ds/site-cta-accent-card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { WithSupportProps } from '@ds/utils';
import cn from 'classnames';

import { PERSONAL_MANAGER_TEST_IDS } from '../../constants';
import { getNestedHeadingTag } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { PersonalManagerBenefit, PersonalManagerCard } from './components';
import { PROMO_LAYOUT_PRESETS } from './constants';
import styles from './styles.module.scss';
import { SectionPersonalManagerInfo, SectionPersonalManagerItem, SectionPersonalManagerPromo } from './types';
import { orderPersonalManagerItems } from './utils';

const CONTENT_THEME = { colorScheme: COLOR_SCHEME.Dark };
const PROMO_THEME = { colorScheme: COLOR_SCHEME.Light };

export type SectionPersonalManagerProps = WithSupportProps<
  Pick<
    SectionBasicProps,
    | 'container'
    | 'background'
    | 'containerBackground'
    | 'title'
    | 'description'
    | 'titleTag'
    | 'id'
    | 'className'
    | 'data-test-id'
  > & {
    /** Данные большой карточки менеджера: заголовок, описание, темы консультации и изображение. */
    manager: SectionPersonalManagerInfo;
    /** Массив `SectionPersonalManagerItem[]` в порядке отображения. Если список пуст или не задан, карточки преимуществ не показываются. */
    items?: SectionPersonalManagerItem[];
    /** Акцентная карточка со ссылкой или кнопкой консультации. Если не задана, не показывается. */
    promo?: SectionPersonalManagerPromo;
  }
>;

export function SectionPersonalManager({
  manager,
  items,
  promo,
  className,
  titleTag = 'h2',
  ...props
}: SectionPersonalManagerProps) {
  const { layoutType } = useAdaptiveLayout();

  const managerTitleTag = props.title ? getNestedHeadingTag(titleTag) : titleTag;
  const hasPromo = Boolean(promo) || undefined;

  return (
    <SectionBasic
      {...props}
      titleTag={titleTag}
      className={cn(styles.root, className)}
      data-test-id={props['data-test-id'] ?? PERSONAL_MANAGER_TEST_IDS.root}
    >
      <ChildThemeProvider value={CONTENT_THEME}>
        <div className={styles.content} data-layout-type={layoutType} data-with-promo={hasPromo}>
          <PersonalManagerCard {...manager} titleTag={managerTitleTag} />
          {items && items.length > 0 && (
            <div
              className={styles.benefits}
              data-layout-type={layoutType}
              data-with-promo={hasPromo}
              data-test-id={PERSONAL_MANAGER_TEST_IDS.benefits}
            >
              {orderPersonalManagerItems(items, isMobileLayout(layoutType)).map(item => (
                <PersonalManagerBenefit key={item.id} {...item} />
              ))}
            </div>
          )}
          {promo && (
            <ChildThemeProvider value={PROMO_THEME} className={styles.promo}>
              <CtaAccentCard
                {...promo}
                layoutPresets={PROMO_LAYOUT_PRESETS}
                data-test-id={PERSONAL_MANAGER_TEST_IDS.promo}
              />
            </ChildThemeProvider>
          )}
        </div>
      </ChildThemeProvider>
    </SectionBasic>
  );
}
