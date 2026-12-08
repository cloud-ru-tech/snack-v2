import { BannerSecondary } from '@ds/site-banner';

export function WithoutMedia() {
  return (
    <BannerSecondary
      title='Подписка на новости'
      description='Без img блок медиа не отображается.'
      buttons={[{ label: 'Подписаться', onClick: () => window.alert('Подписка оформлена') }]}
    />
  );
}
