import { Hero } from '@ds/site-hero';

export function Catalog() {
  return (
    <>
      <Hero
        title='Сервисы'
        description='Облачная инфраструктура и сервисы для разработки.'
        navBar={{
          'aria-label': 'Разделы каталога',
          items: [
            { id: 'catalog-compute', label: 'Вычисления' },
            { id: 'catalog-storage', label: 'Хранение' },
          ],
          defaultActiveId: 'catalog-compute',
        }}
      />
      <h2 id='catalog-compute'>Вычисления</h2>
      <p>Виртуальные машины и контейнеры.</p>
      <h2 id='catalog-storage'>Хранение</h2>
      <p>Объектное и блочное хранилища.</p>
    </>
  );
}
