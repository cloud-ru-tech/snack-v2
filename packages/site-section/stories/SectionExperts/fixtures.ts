import { TEST_IDS as COMPONENT_TEST_IDS } from '../../src/constants';
import expert from './assets/expert.webp?url';

export const TEST_IDS = {
  root: COMPONENT_TEST_IDS.experts,
  card0: `${COMPONENT_TEST_IDS.expert}-0`,
} as const;

export const TITLE = 'Эксперты курса';

export const ITEMS = [
  { image: expert, name: 'Имя', surname: 'Фамилия', position: 'Старший аналитик' },
  { image: expert, name: 'Имя', surname: 'Фамилия', position: 'Архитектор' },
  { image: expert, name: 'Имя', surname: 'Фамилия', position: 'Инженер' },
  { image: expert, name: 'Имя', surname: 'Фамилия', position: 'Методист' },
  { image: expert, name: 'Имя', surname: 'Фамилия', position: 'Исследователь' },
];
