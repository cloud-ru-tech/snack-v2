import {
  CONTAINER,
  SECTION_BACKGROUND_FILL,
  SECTION_CONTAINER_BACKGROUND_TYPE,
  SectionExperts,
} from '@ds/site-section';

const ITEMS = [
  { name: 'Юрий', surname: 'Романов', position: 'Старший аналитик' },
  { name: 'Анна', surname: 'Соколова', position: 'Архитектор' },
  { name: 'Илья', surname: 'Петров', position: 'Инженер' },
  { name: 'Мария', surname: 'Орлова', position: 'Методист' },
  { name: 'Павел', surname: 'Ким', position: 'Исследователь' },
];

export function SectionExpertsDemo() {
  return (
    <SectionExperts
      title='Эксперты курса'
      items={ITEMS}
      container={CONTAINER.New}
      containerBackground={{
        type: SECTION_CONTAINER_BACKGROUND_TYPE.Bg,
        fill: SECTION_BACKGROUND_FILL.NeutralBackground1Level,
      }}
    />
  );
}
