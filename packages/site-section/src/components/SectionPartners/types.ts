import { SiteImageProps } from '@ds/site-media';

export type SectionPartnersItem = {
  /** Уникальный идентификатор кейса для выбора по логотипу. */
  value: string;
  /** Логотип на тёмном фоне. В alt передайте название партнёра для кнопки выбора. */
  logo: Pick<SiteImageProps, 'src' | 'alt'>;
  /** Иллюстрация кейса. Для декоративного изображения передайте пустой alt. */
  image: Pick<SiteImageProps, 'src' | 'alt'>;
  /** Цитата партнёра до 150 видимых символов с пробелами. Тег `<mark>` выделяет фрагмент акцентным цветом. */
  quote: string;
  /** Ссылка «Смотреть кейс» под цитатой. Подпись зависит от языка интерфейса. */
  caseLink?: { href: string; target?: string };
};
