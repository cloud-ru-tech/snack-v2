import {
  CheckSVG,
  CopySVG,
  CrossSVG,
  DownloadSVG,
  PauseSVG,
  PlaySVG,
  StopSVG,
  TrashSVG,
} from '@ds/icons/interface/system';
import { TEST_IDS as TOOLBAR_TEST_IDS } from '@ds/toolbar';

export const bulkActionPresets = [
  { label: 'Запустить', icon: PlaySVG },
  { label: 'Приостановить', icon: PauseSVG },
  { label: 'Остановить', icon: StopSVG },
  { label: 'Подтвердить', icon: CheckSVG },
  { label: 'Отклонить', icon: CrossSVG },
  { label: 'Дублировать', icon: CopySVG },
  { label: 'Скачать отчёт', icon: DownloadSVG },
  { label: 'Удалить', icon: TrashSVG, 'data-test-id': TOOLBAR_TEST_IDS.deleteAction },
];
