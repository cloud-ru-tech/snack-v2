import { CollapseVerticalSVG, ExpandVerticalSVG, SettingsSVG } from '@ds/icons/interface/system';
import { Modal } from '@ds/modal';
import { SegmentControl } from '@ds/segment-control';
import { Skeleton, WithSkeleton } from '@ds/skeleton';
import { SwitchRow } from '@ds/uikit-product-switch-row';
import { useValueControl } from '@ds/utils';
import { ReactNode, startTransition } from 'react';

import { TEST_IDS as COMPONENT_TEST_IDS } from '../../../../../../constants';
import { headerLocale } from '../../../../../../locale';
import { HeaderButton } from '../../../../../HeaderButton';
import { MainMenuPreferencesProps } from '../../../../types';
import { TEST_IDS } from '../../constants';
import styles from './styles.module.scss';

export type ContentToolbarSegmentItem = {
  /** Значение сегмента (id). */
  value: string;
  /** Подпись сегмента. */
  label: string;
  /** Иконка сегмента. */
  icon?: ReactNode;
};

export type ContentToolbarProps = {
  /** Значение активного сегмента SegmentControl. */
  segment: string;

  /** Колбэк смены активного сегмента. */
  onSegmentChange(segment: string): void;

  /** Пункты SegmentControl. Без пунктов (или с одним) SegmentControl не отображается. */
  segmentItems?: ContentToolbarSegmentItem[];

  /** Все группы сегмента раскрыты — определяет иконку кнопки свернуть/развернуть все. */
  allGroupsExpanded: boolean;

  /** Колбэк клика по кнопке свернуть/развернуть все группы. */
  onToggleAllGroupsExpanded(): void;

  /** Настройки меню (модалка по кнопке). Не передано — кнопка настроек не отображается. */
  preferences?: MainMenuPreferencesProps;

  /** Мобильная раскладка — кнопка свернуть/развернуть все скрывается. */
  isMobile?: boolean;

  /** Флаг загрузки данных — сегменты подгружаются с бэка, поэтому SegmentControl тоже уходит в скелетон. */
  loading?: boolean;
};

export function ContentToolbar({
  segment,
  onSegmentChange,
  segmentItems,
  allGroupsExpanded,
  onToggleAllGroupsExpanded,
  preferences,
  isMobile,
  loading,
}: ContentToolbarProps) {
  const { t } = headerLocale.useTranslations();
  const [open = false, setOpen] = useValueControl<boolean>({
    value: preferences?.open,
    onChange: preferences?.onOpenChange,
  });

  const closeModal = () => setOpen(false);
  const openModal = () => setOpen(true);

  const handleShowDescriptionChange = (value: boolean) => {
    startTransition(() => preferences?.showDescription?.onChange(value));
  };

  const hasSegmentItems = segmentItems && segmentItems?.length > 0;

  return (
    <div className={styles.root} data-test-id={TEST_IDS.toolbar}>
      {hasSegmentItems && (
        <WithSkeleton
          loading={loading}
          skeleton={
            <div
              className={styles.segmentControlSkeleton}
              data-test-id={TEST_IDS.segmentControl}
              data-mobile={isMobile || undefined}
            >
              <Skeleton
                data-test-id={COMPONENT_TEST_IDS.contentToolbarSegmentControlSkeletonBlockSkeleton}
                className={styles.segmentControlSkeletonBlock}
              />
            </div>
          }
        >
          <SegmentControl
            size='m'
            outline
            value={segment}
            onChange={onSegmentChange}
            className={styles.segmentControl}
            data-test-id={TEST_IDS.segmentControl}
            items={segmentItems}
            width={isMobile ? 'full' : 'auto'}
          />
        </WithSkeleton>
      )}

      {(preferences || !isMobile) && !loading && (
        <div className={styles.actions}>
          {preferences && (
            <>
              <HeaderButton
                icon={<SettingsSVG />}
                aria-label={t('menuSettingsTitle')}
                data-test-id={TEST_IDS.settingsButton}
                onClick={openModal}
                tooltip={{ 'data-test-id': COMPONENT_TEST_IDS.contentToolbarTooltip, tip: t('menuSettingsTitle') }}
              />

              <Modal
                open={open}
                onClose={closeModal}
                title={t('menuSettingsTitle')}
                data-test-id={TEST_IDS.settingsModal}
                cancelButton={{
                  'data-test-id': COMPONENT_TEST_IDS.contentToolbarCloseCancelButton,
                  label: t('close'),
                  onClick: closeModal,
                }}
                content={
                  <div className={styles.settingsContent}>
                    {preferences.showGroupsColors && (
                      <SwitchRow
                        title={t('menuSettingsShowGroupsColors')}
                        checked={preferences.showGroupsColors.value}
                        onChange={preferences.showGroupsColors.onChange}
                        data-test-id={TEST_IDS.settingsShowGroupsColorsSwitch}
                      />
                    )}

                    <SwitchRow
                      title={t('menuSettingsShowDescription')}
                      checked={preferences.showDescription.value}
                      onChange={handleShowDescriptionChange}
                      data-test-id={TEST_IDS.settingsShowDescriptionSwitch}
                    />
                  </div>
                }
              />
            </>
          )}

          {!isMobile && (
            <HeaderButton
              icon={allGroupsExpanded ? <CollapseVerticalSVG /> : <ExpandVerticalSVG />}
              aria-label={allGroupsExpanded ? t('contentCollapseAllGroups') : t('contentExpandAllGroups')}
              data-test-id={TEST_IDS.toggleAllGroups}
              onClick={onToggleAllGroupsExpanded}
              tooltip={{
                'data-test-id': COMPONENT_TEST_IDS.contentToolbarTooltip,
                tip: allGroupsExpanded ? t('contentCollapseAllGroups') : t('contentExpandAllGroups'),
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
