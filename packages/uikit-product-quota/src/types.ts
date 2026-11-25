export type QuotaItem = {
  /** Название квоты */
  name: string;
  /** Лимит квоты */
  limit: number;
  /** Потребление квоты */
  usage: number;
  /** Остаток квоты */
  remains: number;
  /** Единица измерения квоты */
  unitDisplayName: string;
  /** Бинарная квота: limit 1/0/-1 отображается как статус */
  isBinary?: boolean;
};

export type QuotaWidgetPropsBase = {
  /** Список квот для отображения */
  quotas: QuotaItem[];
  /** Флаг отключения сортировки квот */
  disableSorting?: boolean;
  /** Флаг загрузки квот */
  loading: boolean;
  /**
   * Количество строк-заглушек, пока идёт загрузка.
   *
   * Строка — это ряд сетки: в две колонки (desktop-дропдаун) она даёт две карточки,
   * в одну (mobile, аккордеон `QuotaWidgetMini`) — одну.
   *
   * @default 4
   */
  skeletonRowCount?: number;
  /** Флаг ошибки при загрузке квот */
  error: boolean;
  /** Колбек на обновление списка квот при ошибке */
  onRefresh: () => void;
  /** Название проекта, по которому отображаются квоты */
  projectName: string;
  /** Флаг наличия прав на редактирование квот */
  canEditQuota: boolean;
  /** Колбек нажатия на кнопку увеличения квот */
  onIncreaseQuotaClick?: () => void;
  /** Колбек открытия виджета квот */
  onWidgetOpen?: () => void;
};
