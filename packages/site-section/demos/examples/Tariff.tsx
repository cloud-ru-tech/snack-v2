import { ProductStatsColumn } from '@ds/site-section';

export function Tariff() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <ProductStatsColumn
        price='1 774,81 ₽'
        period='В месяц с НДС'
        load='Средняя нагрузка'
        resources={[
          { label: '4 GB RAM', value: 60 },
          { label: 'До 10% vCPU', value: 20 },
          { label: '2 vCPU', value: 20 },
          { label: '30 GB NVMe', value: 80 },
        ]}
      />
    </div>
  );
}
