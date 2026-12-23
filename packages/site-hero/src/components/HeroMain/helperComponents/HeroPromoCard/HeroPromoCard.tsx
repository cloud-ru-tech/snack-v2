import { Card } from '@ds/card';

import { TEST_IDS } from '../../constants';
import { HeroPromo } from '../../types';
import { getPlainText } from '../../utils';
import { HeroPromoContent } from '../HeroPromoContent';
import styles from './styles.module.scss';

export type HeroPromoCardProps = HeroPromo;

export function HeroPromoCard(props: HeroPromoCardProps) {
  const { id, title, description, image, imageAlt, showButton, href, target, onClick, disabled } = props;

  const content = (
    <HeroPromoContent
      title={title}
      description={description}
      image={image}
      imageAlt={imageAlt}
      showButton={showButton}
    />
  );

  const cardProps = {
    className: styles.card,
    radius: 's' as const,
    disabled,
    'data-promo-id': id,
    'data-test-id': TEST_IDS.promo,
    'aria-label': getPlainText(title),
    'aria-disabled': disabled || undefined,
  };

  if (href) {
    return (
      <Card {...cardProps} as='a' href={href} target={target} onClick={disabled ? undefined : onClick}>
        {content}
      </Card>
    );
  }

  if (onClick) {
    return (
      <Card {...cardProps} as='button' type='button' onClick={disabled ? undefined : onClick}>
        {content}
      </Card>
    );
  }

  return (
    <Card {...cardProps} role='group' interactive={false}>
      {content}
    </Card>
  );
}
