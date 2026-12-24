import { Card } from '@ds/card';
import { SiteImage } from '@ds/site-media';
import { Checkbox } from '@ds/toggles';
import { extractSupportProps, WithSupportProps } from '@ds/utils';
import cn from 'classnames';
import { ReactNode } from 'react';

import { getNestedHeadingTag } from '../../../../utils';
import { CardTariffOption, CardTariffParameter } from '../../types';
import { CARD_TARIFF_TYPE, TEST_IDS } from './constants';
import { TariffParameter, TariffTitle } from './helperComponents';
import styles from './styles.module.scss';

export type CardTariffProps = WithSupportProps<{
  /** Содержимое карточки: basic — описание продукта, detailed — тариф, promo — предложение собрать конфигурацию. */
  type?: 'basic' | 'detailed' | 'promo';
  /** Название продукта или текст промопредложения. */
  title?: string;
  /** Уровень заголовка карточки в секции. */
  titleTag: Parameters<typeof getNestedHeadingTag>[0];
  /** Готовая цена с валютой. Форматирование и расчёты выполняются снаружи. */
  price?: string;
  /** Цена до скидки с валютой. Отображается зачёркнутой справа от текущей цены. */
  oldPrice?: string;
  /** Подпись под ценой, например «в месяц с НДС». */
  period?: ReactNode;
  /** Описание продукта или нагрузки. */
  description?: ReactNode;
  /** Массив характеристик тарифа в порядке отображения. */
  parameters?: CardTariffParameter[];
  /** Дополнительная опция тарифа. Состояние хранится у потребителя. */
  option?: CardTariffOption;
  /** Тег над содержимым, например PromoTag с подсказкой о бонусах. */
  tag?: ReactNode;
  /** Адрес декоративной фоновой картинки для promo. Без картинки выводится подложка из макета. */
  backgroundImage?: string;
  /** Кнопки и ссылки внизу карточки. */
  footer?: ReactNode;
  /** Содержимое после параметров, например пояснение или дополнительные поля. */
  children?: ReactNode;
  /** Показывает индикаторы загрузки вместо цены и значений параметров. Элементы управления недоступны. */
  loading?: boolean;
  /** Оставляет значения параметров видимыми, пока загружается цена. */
  keepParametersVisible?: boolean;
  /** CSS-класс карточки. Ширина определяется родительским контейнером. */
  className?: string;
}>;

export function CardTariff({
  type = CARD_TARIFF_TYPE.Basic,
  title,
  titleTag,
  price,
  oldPrice,
  period,
  description,
  parameters = [],
  option,
  tag,
  backgroundImage,
  footer,
  children,
  loading = false,
  keepParametersVisible = false,
  className,
  'data-test-id': dataTestId = TEST_IDS.root,
  ...rest
}: CardTariffProps) {
  return (
    <Card
      as='article'
      interactive={false}
      radius='l'
      className={cn(styles.card, className)}
      data-type={type}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      data-test-id={dataTestId}
      {...extractSupportProps(rest)}
    >
      {type === 'promo' &&
        (backgroundImage ? (
          <SiteImage src={backgroundImage} alt='' className={styles.image} data-test-id='card-tariff__image' />
        ) : (
          <span className={styles.pattern} aria-hidden />
        ))}
      {tag && <div className={styles.tag}>{tag}</div>}
      <div className={styles.content} data-type={type}>
        <TariffTitle
          title={title}
          titleTag={titleTag}
          price={price}
          oldPrice={oldPrice}
          period={period}
          description={description}
          loading={loading}
          showPrice={price !== undefined || (loading && type === CARD_TARIFF_TYPE.Detailed)}
        />
        {parameters.length > 0 && (
          <dl className={styles.parameters}>
            {parameters.map(({ label, value }, index) => (
              <TariffParameter
                key={`${label}-${index}`}
                label={label}
                value={value}
                loading={loading && !keepParametersVisible}
              />
            ))}
          </dl>
        )}
        {option && (
          <label className={styles.option}>
            <Checkbox
              size='s'
              checked={option.checked}
              onChange={option.onChange}
              disabled={option.disabled || loading}
              data-test-id='card-tariff__option'
            />
            <span>{option.label}</span>
          </label>
        )}
        {children}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </Card>
  );
}
