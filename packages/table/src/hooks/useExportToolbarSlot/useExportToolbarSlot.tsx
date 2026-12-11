import { isMobileLayout, useAdaptiveLayout } from '@ds/adaptive';
import { APPEARANCE, Button, VIEW } from '@ds/button';
import { DownloadSVG } from '@ds/icons/interface/system';
import { Droplist } from '@ds/list';
import { ToolbarProps } from '@ds/toolbar';
import { useEventHandler } from '@ds/utils';
import { MouseEventHandler, ReactNode, useMemo, useRef, useState } from 'react';

import { TEST_IDS } from '../../constants';
import { ExportMenuItem, ExportSettings } from '../../exportTable';
import { renderExportToolbarButton } from '../../helpers';
import { tableLocale } from '../../locale';
import { ColumnDefinition } from '../../types';

type ExportToolbarSlotParams<TData> = {
  onExport?: MouseEventHandler<HTMLElement>;
  settings?: ExportSettings<TData>;
  columnDefinitions: ColumnDefinition<TData>[];
  getExportData(): TData[];
};

export type ExportToolbarSlotResult = {
  afterContent: ReactNode;
  errorMessage?: ReactNode;
  moreActions?: ToolbarProps['moreActions'];
};

export function useExportToolbarSlot<TData>({
  onExport,
  settings,
  columnDefinitions,
  getExportData,
}: ExportToolbarSlotParams<TData>): ExportToolbarSlotResult {
  const { t } = tableLocale.useTranslations();
  const { layoutType } = useAdaptiveLayout();
  const isMobile = isMobileLayout(layoutType);
  const exportInProgress = useRef(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  const { exportToCSV, exportToXLSX, items } = settings ?? {};
  const hasDirectExport = Boolean(onExport);
  const runExport = useEventHandler(async (handler: ExportMenuItem<TData>['onClick']) => {
    if (!settings || exportInProgress.current) {
      return;
    }

    exportInProgress.current = true;
    setPending(true);
    setFailed(false);
    setOpen(false);
    try {
      await handler({ fileName: settings.fileName, columnDefinitions, data: getExportData() });
    } catch {
      setFailed(true);
    } finally {
      exportInProgress.current = false;
      setPending(false);
    }
  });

  const actions = useMemo(() => {
    if (hasDirectExport) {
      return undefined;
    }

    const result = [];
    function createAction({ label, onClick, disabled }: ExportMenuItem<TData>, testId: string) {
      return {
        content: { label, 'data-test-id': TEST_IDS.export.itemContent(testId) },
        onClick: () => runExport(onClick),
        icon: isMobile ? <DownloadSVG /> : undefined,
        disabled: pending || disabled,
        'data-test-id': testId,
      };
    }

    if (exportToCSV) {
      result.push(
        createAction({ label: t('exportFormat', { format: 'CSV' }), onClick: exportToCSV }, TEST_IDS.export.csv),
      );
    }
    if (exportToXLSX) {
      result.push(
        createAction({ label: t('exportFormat', { format: 'XLSX' }), onClick: exportToXLSX }, TEST_IDS.export.xlsx),
      );
    }
    items?.forEach((item, index) => result.push(createAction(item, TEST_IDS.export.custom(index))));
    return result;
  }, [hasDirectExport, exportToCSV, exportToXLSX, items, isMobile, pending, runExport, t]);

  if (onExport) {
    return {
      afterContent: renderExportToolbarButton({ ariaLabel: t('export'), onClick: onExport, overflow: isMobile }),
    };
  }

  if (!actions?.length) {
    return { afterContent: null };
  }

  const errorMessage = failed ? <div role='alert'>{t('exportError')}</div> : null;
  if (isMobile) {
    return { afterContent: null, moreActions: actions, errorMessage };
  }

  return {
    afterContent: (
      <Droplist
        trigger='clickAndFocusVisible'
        items={actions}
        open={open}
        onOpenChange={setOpen}
        label={t('export')}
        data-test-id={TEST_IDS.export.droplist}
      >
        <Button
          size='m'
          view={VIEW.Function}
          appearance={APPEARANCE.Neutral}
          icon={<DownloadSVG />}
          aria-label={t('export')}
          disabled={pending}
          data-test-id={TEST_IDS.export.trigger}
        />
      </Droplist>
    ),
    errorMessage,
  };
}
