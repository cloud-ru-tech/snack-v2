import { Card, VIEW } from '@ds/card';
import { IconPredefined } from '@ds/icon-predefined';
import { PromoTag } from '@ds/promo-tag';
import { useToggleGroup } from '@ds/toggles';
import { TruncateString } from '@ds/truncate-string';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';
import { KeyboardEventHandler } from 'react';

import { SIZE, TEST_IDS } from '../../constants';
import { ToggleCardProps } from '../../types';
import styles from './styles.module.scss';
import { isEmblemPicture, sizeToEmblemSize } from './utils';

const TRUNCATE_DEFAULTS = { title: 1, description: 2 };

/**
 * ToggleCard — кликабельная карточка выбора. Работает внутри `ToggleGroup`:
 * клик / Enter / Space по карточке переключает её значение в контексте группы.
 * Визуальный chrome (acrylic-фон, state-layer выбора, outline, focus-ring)
 * приходит из `@ds/card`; карточка добавляет раскладку контента и клавиатуру.
 */
export function ToggleCard({
  title,
  value,
  description,
  emblem,
  promoBadge,
  size = SIZE.M,
  truncate,
  disabled = false,
  className,
  ...rest
}: ToggleCardProps) {
  const { isChecked, handleClick, multipleSelection } = useToggleGroup({ value });

  const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = e => {
    if (disabled) return;

    if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      handleClick();
    }
  };

  // `?? DEFAULT` вместо spread: явный `truncate={{ description: undefined }}`
  // (сборка объекта из optional-переменной) не должен перетирать дефолт.
  const maxLines = {
    title: truncate?.title ?? TRUNCATE_DEFAULTS.title,
    description: truncate?.description ?? TRUNCATE_DEFAULTS.description,
  };

  return (
    <Card
      className={cn(styles.card, className)}
      view={VIEW.Outline}
      radius={size}
      checked={isChecked}
      disabled={disabled}
      role={multipleSelection ? 'checkbox' : 'radio'}
      aria-checked={isChecked}
      onClick={!disabled ? handleClick : undefined}
      onKeyDown={handleKeyDown}
      {...extractSupportProps(rest)}
      data-test-id={rest['data-test-id'] ?? TEST_IDS.card}
    >
      {promoBadge && (
        <div className={styles.promoBadge} data-size={size} data-test-id={TEST_IDS.promoBadge}>
          <PromoTag
            data-test-id={TEST_IDS.toggleCardPromoTag}
            {...(typeof promoBadge === 'string' ? { label: promoBadge } : promoBadge)}
            roleAppearance='decor'
          />
        </div>
      )}

      <div className={styles.content} data-size={size}>
        {emblem && (
          <span
            className={styles.emblem}
            data-test-id={TEST_IDS.cardEmblem}
            aria-hidden={isEmblemPicture(emblem) ? undefined : true}
          >
            {isEmblemPicture(emblem) ? (
              <img className={styles.picture} src={emblem.src} alt={emblem.alt} data-size={sizeToEmblemSize(size)} />
            ) : (
              <IconPredefined
                data-test-id={TEST_IDS.toggleCardIconPredefined}
                {...emblem}
                size={sizeToEmblemSize(size)}
                background={emblem.background ?? true}
                shape={emblem.shape ?? 'squared'}
              />
            )}
          </span>
        )}

        <div className={styles.textContent}>
          <span className={styles.title} data-test-id={TEST_IDS.cardTitle}>
            <TruncateString
              data-test-id={TEST_IDS.toggleCardTitleTruncateString}
              text={title}
              maxLines={maxLines.title}
            />
          </span>

          {description && (
            <span className={styles.description} data-test-id={TEST_IDS.cardDescription}>
              <TruncateString
                data-test-id={TEST_IDS.toggleCardDescriptionTruncateString}
                text={description}
                maxLines={maxLines.description}
              />
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
