import { NavBar } from '@ds/site-navbar';

export const productSections = [
  { id: 'compute-features', label: 'Возможности' },
  { id: 'compute-prices', label: 'Стоимость' },
  { id: 'compute-faq', label: 'Вопросы и ответы' },
];

export function ProductSections() {
  return (
    <>
      <NavBar items={productSections} aria-label='Разделы Evolution Compute' />
      <section id='compute-features'>
        <h3>Возможности</h3>
        <p>Создавайте виртуальные машины нужной конфигурации.</p>
      </section>
      <section id='compute-prices'>
        <h3>Стоимость</h3>
        <p>Расходы зависят от конфигурации и времени работы машины.</p>
      </section>
      <section id='compute-faq'>
        <h3>Вопросы и ответы</h3>
        <p>Параметры виртуальной машины можно изменить в личном кабинете.</p>
      </section>
    </>
  );
}
