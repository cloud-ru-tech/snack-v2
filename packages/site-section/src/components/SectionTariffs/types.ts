import { ReactNode } from 'react';

export type CardTariffParameter = {
  /** Название характеристики, например «Объём RAM». */
  label: string;
  /** Значение характеристики с единицей измерения, если она нужна. */
  value: ReactNode;
};

export type CardTariffOption = {
  /** Подпись флажка, например «Добавить IP-адрес». */
  label: string;
  /** Включена ли опция в выбранную конфигурацию. */
  checked: boolean;
  /** Блокирует переключение опции. */
  disabled?: boolean;
  /** Передаёт новое состояние опции при переключении. */
  onChange?(checked: boolean): void;
};
