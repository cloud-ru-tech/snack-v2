import { useAdaptiveLayout } from '@ds/adaptive';
import { ORIENTATION, TabsSegmented, TabsSegmentedItem } from '@ds/site-tabs-segmented';
import { extractSupportProps, useUncontrolledProp } from '@ds/utils';
import { useCallback, useEffect, useId, useMemo } from 'react';

import { MEDIA_POSITION, TEST_IDS } from '../../constants';
import { CONTENT_TYPE, MediaContent, SectionContentLayout } from '../../helperComponents';
import { siteSectionLocale } from '../../locale';
import { SectionMediaContent } from '../../types';
import { getSectionTabsSize, isDesktopLayout } from '../../utils';
import { SectionBasic, SectionBasicProps } from '../SectionBasic';
import { SectionContentBaseProps, SectionContentButtonProps } from '../shared';
import { TabCaption } from './helperComponents';
import { SectionContentTabCaption } from './types';
import { resolveSelectedTabIndex } from './utils';

/** Вкладка `SectionContentTabs`. */
export type SectionContentTab = Pick<TabsSegmentedItem, 'value' | 'label' | 'disabled' | 'onClick' | 'data-test-id'> & {
  /** Изображение или видео выбранной вкладки. */
  media?: SectionMediaContent;
  /** Подпись под медиа или самостоятельное содержимое вкладки, например текст и ссылка. */
  caption?: SectionContentTabCaption;
  /** Обработчик запуска видео этой вкладки. По умолчанию используется обработчик секции. */
  onPlay?: SectionContentBaseProps['onPlay'];
};

export type SectionContentTabsProps = SectionContentBaseProps &
  Pick<SectionBasicProps, 'title'> &
  SectionContentButtonProps & {
    /**
     * Если выбранной вкладки нет или она недоступна, открывается первая доступная.
     * При пустом списке вкладки, панель и кнопка не отображаются.
     */
    items: SectionContentTab[];
    /** Выбранная вкладка (controlled). */
    value?: string;
    /** Изначально выбранная вкладка (uncontrolled). По умолчанию — первая доступная. */
    defaultValue?: string;
    /** Колбэк выбора вкладки: значение `value` выбранного элемента `items`. */
    onChange?(value: string): void;
  };

/**
 * Вкладки с общей панелью для текста и медиа.
 */
export function SectionContentTabs({
  container,
  background,
  containerBackground,
  id,
  className,
  title,
  items,
  value: valueProp,
  defaultValue,
  onChange,
  onPlay,
  onError,
  mediaPosition = MEDIA_POSITION.Left,
  button,
  ...rest
}: SectionContentTabsProps) {
  const { layoutType } = useAdaptiveLayout();
  const { t } = siteSectionLocale.useTranslations();
  const [value, setValue] = useUncontrolledProp(valueProp, defaultValue);
  const panelId = useId();
  const captionId = useId();

  const selectedIndex = resolveSelectedTabIndex(items, value);
  const selectedItem = items[selectedIndex];
  const selectedValue = selectedItem?.value;

  useEffect(() => {
    if (valueProp === undefined && selectedValue !== undefined && selectedValue !== value) {
      setValue(selectedValue);
    }
  }, [valueProp, selectedValue, value, setValue]);

  const handleChange = useCallback(
    (next: string) => {
      setValue(next);
      onChange?.(next);
    },
    [setValue, onChange],
  );

  const tabs = useMemo(
    () =>
      items.map(({ value, label, disabled, onClick, 'data-test-id': testId, caption }, index) => ({
        id: `${panelId}-tab-${index}`,
        value,
        label,
        disabled,
        onClick,
        'data-test-id': testId,
        'aria-controls': panelId,
        'aria-describedby': index === selectedIndex && caption ? captionId : undefined,
      })),
    [items, panelId, captionId, selectedIndex],
  );

  return (
    <SectionBasic
      id={id}
      title={title}
      container={container}
      background={background}
      containerBackground={containerBackground}
      className={className}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.sectionContentTabs}
    >
      {items.length > 0 && (
        <SectionContentLayout
          type={CONTENT_TYPE.Tabs}
          mediaPosition={mediaPosition}
          media={
            <div
              id={panelId}
              role='tabpanel'
              aria-labelledby={tabs[selectedIndex]?.id}
              data-test-id={TEST_IDS.contentTabPanel}
            >
              {selectedItem?.media && (
                // key: при смене вкладки плеер монтируется заново и не переносит состояние воспроизведения.
                <MediaContent
                  key={selectedItem.value}
                  media={selectedItem.media}
                  onPlay={selectedItem.onPlay ?? onPlay}
                  onError={onError}
                />
              )}
              {selectedItem?.caption && (
                <TabCaption id={captionId} {...selectedItem.caption} data-test-id={selectedItem['data-test-id']} />
              )}
            </div>
          }
          button={button}
        >
          <TabsSegmented
            items={tabs}
            value={selectedValue}
            onChange={handleChange}
            orientation={isDesktopLayout(layoutType) ? ORIENTATION.Vertical : ORIENTATION.Horizontal}
            aria-label={rest['aria-label'] ?? t('contentTabsLabel')}
            aria-labelledby={rest['aria-labelledby']}
            size={getSectionTabsSize(layoutType)}
            data-test-id={TEST_IDS.contentTabs}
          />
        </SectionContentLayout>
      )}
    </SectionBasic>
  );
}
