import { Card } from '@ds/card';
import { ChildThemeProvider, COLOR_SCHEME } from '@ds/theme';
import { extractSupportProps } from '@ds/utils';
import cn from 'classnames';

import { CARD_RELATION_TEST_IDS } from '../../constants';
import { CardRelationProps } from '../../types';
import { RelationContent } from './helperComponents/RelationContent';
import styles from './styles.module.scss';

const CARD_THEME = { colorScheme: COLOR_SCHEME.Dark };

/** Карточка мероприятия, статьи или курса со ссылкой на материал. */
export function CardRelation(props: CardRelationProps) {
  const { className, 'data-test-id': dataTestId = CARD_RELATION_TEST_IDS.root, ...rest } = props;

  return (
    <ChildThemeProvider value={CARD_THEME} className={styles.theme}>
      <Card
        {...extractSupportProps(rest)}
        as='article'
        radius='l'
        interactive={false}
        className={cn(styles.card, className)}
        data-test-id={dataTestId}
      >
        <RelationContent {...props} />
      </Card>
    </ChildThemeProvider>
  );
}
