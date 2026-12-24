/** Подпись к медиа или самостоятельный текст вкладки. */
export type SectionContentTabCaption = {
  /** Заголовок подписи под медиа. */
  title?: string;
  /** Описания в порядке отображения. Каждая HTML-строка обрабатывается отдельно через `RichText`. */
  descriptions?: string[];
  /** Ссылка после описаний. */
  link?: { label: string; href: string };
};
