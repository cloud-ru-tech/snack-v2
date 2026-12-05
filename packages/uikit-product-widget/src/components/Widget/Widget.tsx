import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { BACKGROUND_PREDEFINED_FILL, backgroundPredefinedFillToAcrylic } from '@ds/materials';
import { Skeleton } from '@ds/skeleton';
import { TitleClickable } from '@ds/uikit-product-title-clickable';
import { extractSupportProps, useDynamicList } from '@ds/utils';
import cn from 'classnames';
import { memo, useMemo, useRef } from 'react';

import { BUTTON_TYPE, TEST_IDS, WIDGET_STATE } from '../../constants';
import { Actions, ActionView, Content, ControlBlock, isVisibleAction } from '../../helperComponents';
import { WidgetProps } from '../../types';
import styles from './styles.module.scss';

const ACRYLIC = backgroundPredefinedFillToAcrylic(BACKGROUND_PREDEFINED_FILL.NeutralBackground1Level);

function WidgetComponent({
  header,
  children,
  actions = [],
  wide: wideProp = false,
  state = WIDGET_STATE.Default,
  loadingState,
  errorState,
  className,
  actionsChildren,
  segmentControl,
  ...rest
}: WidgetProps) {
  const { title, icon, titleTag, children: headerChildren, ...headerProps } = header;
  const { layoutType: contextLayoutType } = useAdaptiveLayout();
  const isMobile = isMobileLayout(contextLayoutType);
  const wide = wideProp && !isMobile;

  const containerRef = useRef<HTMLDivElement>(null);
  const visibleSource = useMemo(() => actions.filter(isVisibleAction), [actions]);
  const { visibleItems, hiddenItems } = useDynamicList({
    parentContainerRef: containerRef,
    items: visibleSource,
    maxVisibleItems: 1,
  });

  const [visibleItemsWithoutKebab, hiddenItemsWithKebab] = useMemo(() => {
    const withoutKebab = visibleItems.filter(item => item.variant !== BUTTON_TYPE.Kebab);
    const withKebab = hiddenItems.concat(visibleItems.filter(item => item.variant === BUTTON_TYPE.Kebab));

    return [withoutKebab, withKebab];
  }, [visibleItems, hiddenItems]);

  return (
    <div
      className={cn(styles.widget, className)}
      data-state={state}
      ref={containerRef}
      data-wide={wide || undefined}
      data-acrylic-appearance={ACRYLIC.appearance}
      data-acrylic-level={ACRYLIC.level}
      {...extractSupportProps(rest)}
    >
      <span className={styles.acrylic} aria-hidden />
      <div className={styles.widgetHeader} data-mobile={!wide || undefined} data-test-id={TEST_IDS.header}>
        <div className={styles.headerMain}>
          {state === WIDGET_STATE.Loading ? (
            <div className={styles.skeletonHeader}>
              <Skeleton data-test-id={TEST_IDS.widgetSkeletonTitleSkeleton} loading className={styles.skeletonTitle} />
            </div>
          ) : (
            <TitleClickable
              {...headerProps}
              className={cn(styles.titleClickable, header.className)}
              content={
                <>
                  <TitleClickable.SimpleTitle
                    data-test-id={TEST_IDS.widgetTitleClickableSimpleTitle}
                    title={title}
                    icon={icon}
                    titleTag={titleTag}
                  />
                  {headerChildren}
                </>
              }
            />
          )}

          {!wide && (
            <Actions
              actions={state === WIDGET_STATE.Error ? actions : hiddenItemsWithKebab}
              actionsChildren={actionsChildren}
              wide={wide}
              state={state}
            />
          )}
        </div>

        <ControlBlock
          actions={actions}
          actionsChildren={actionsChildren}
          segmentControl={segmentControl}
          wide={wide}
          state={state}
        />
      </div>

      <div className={styles.widgetContent} data-test-id={TEST_IDS.content}>
        <Content state={state} wide={wide} loadingState={loadingState} errorState={errorState}>
          {children}
        </Content>
      </div>
      {!wide &&
        state !== WIDGET_STATE.Error &&
        visibleItemsWithoutKebab.map((action, index) =>
          state === WIDGET_STATE.Loading ? (
            <Skeleton
              data-test-id={TEST_IDS.widgetSkeletonButtonSkeleton}
              key={index}
              loading
              className={styles.skeletonButton}
            />
          ) : (
            <ActionView
              {...action}
              key={index}
              commonProps={{
                className: styles.button,
                size: 'm',
                fullWidth: true,
              }}
            />
          ),
        )}
    </div>
  );
}

export const Widget = memo<WidgetProps>(WidgetComponent);
