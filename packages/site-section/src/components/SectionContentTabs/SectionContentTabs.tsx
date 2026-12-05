import { useAdaptiveLayout } from '@ds/adaptive';
import { ORIENTATION, TabsSegmented, TabsSegmentedItem } from '@ds/site-tabs-segmented';
import { extractSupportProps, useUncontrolledProp } from '@ds/utils';
import { useCallback, useEffect, useId, useMemo } from 'react';

import { MEDIA_POSITION, TEST_IDS } from '../../constants';
import { CONTENT_TYPE, MediaContent, SectionContentLayout } from '../../helperComponents';
import { siteSectionLocale } from '../../locale';
import { SectionMediaContent } from '../../types';
import { getSectionTabsSize, isDesktopLayout } from '../../utils';
import { SectionBasic } from '../SectionBasic';
import { SectionContentBaseProps, SectionContentButtonProps } from '../shared';
import { resolveSelectedTab } from './utils';

/** Вкладка `SectionContentTabs`. */
export type SectionContentTab = Pick<TabsSegmentedItem, 'value' | 'label' | 'disabled' | 'onClick' | 'data-test-id'> & {
  /** Изображение или видео вкладки: показывается рядом с вкладками, пока она выбрана. */
  media: SectionMediaContent;
};

export type SectionContentTabsProps = SectionContentBaseProps &
  SectionContentButtonProps & {
    /**
     * Вкладки рядом с медиа. Медиа показывает выбранную вкладку; если `value` нет среди вкладок — первую доступную.
     * Пустой список — секция без вкладок, медиа и кнопки.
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
 * Вкладки с медиа выбранной вкладки.
 */
export function SectionContentTabs({
  container,
  background,
  containerBackground,
  id,
  className,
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
  const selectedItem = resolveSelectedTab(items, value);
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
  const panelId = useId();
  const tabs = useMemo(() => items.map(item => ({ ...item, 'aria-controls': panelId })), [items, panelId]);

  return (
    <SectionBasic
      id={id}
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
            <div id={panelId} role='tabpanel' aria-label={selectedItem?.label} data-test-id={TEST_IDS.contentTabPanel}>
              {selectedItem && (
                // key: при смене вкладки плеер монтируется заново и не переносит состояние воспроизведения.
                <MediaContent key={selectedItem.value} media={selectedItem.media} onPlay={onPlay} onError={onError} />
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
