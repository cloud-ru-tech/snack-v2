import { CardFeature } from '@ds/site-card-feature';

export function CardFeatureDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <CardFeature
        title='Облачные сервисы'
        description='Сервисы для запуска и развития вашего проекта'
        href='/products'
      />
    </div>
  );
}
