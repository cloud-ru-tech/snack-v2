import { ComputeData, TariffPlan } from '../types';

export const COMPUTE_PLANS: TariffPlan<ComputeData>[] = [
  {
    planId: '1vCPU1RAM10part',
    productType: 'evolutionCloudServer',
    planStatus: 'success',
    price: { priceHourNds: 0.86, priceDayNds: 20.68, priceMonthNds: 641.23 },
    description: 'Небольшая рабочая нагрузка',
    data: {
      guaranteedPart: '10',
      vCpuCoreCount: '1',
      ramAmount: '1',
      evs: { systemDisk: { diskSpace: 30 } },
      networkIsNeeded: false,
    },
  },
  {
    planId: '2vCPU4RAM30',
    productType: 'evolutionCloudServer',
    planStatus: 'success',
    price: { priceHourNds: 2.2, priceDayNds: 52.82, priceMonthNds: 1637.51 },
    description: 'Стандартная рабочая нагрузка',
    data: {
      guaranteedPart: '30',
      vCpuCoreCount: '2',
      ramAmount: '4',
      evs: { systemDisk: { diskSpace: 30 } },
      networkIsNeeded: false,
    },
  },
  {
    planId: '4vCPU8RAM',
    productType: 'evolutionCloudServer',
    planStatus: 'success',
    price: { priceHourNds: 6.21, priceDayNds: 149.04, priceMonthNds: 4620.38 },
    description: 'Высокая рабочая нагрузка',
    data: {
      guaranteedPart: '100',
      vCpuCoreCount: '4',
      ramAmount: '8',
      evs: { systemDisk: { diskSpace: 30 } },
      networkIsNeeded: false,
    },
  },
];

// Демонстрационная стоимость IP за час, сутки и месяц из 31 дня.
const IP_PRICE = { priceHourNds: 0.25, priceDayNds: 6, priceMonthNds: 186 };

export function configureNetwork(base: TariffPlan<ComputeData>, networkIsNeeded: boolean): TariffPlan<ComputeData> {
  if (!networkIsNeeded) return base;

  return {
    ...base,
    data: { ...base.data, networkIsNeeded },
    price: {
      priceHourNds: base.price.priceHourNds + IP_PRICE.priceHourNds,
      priceDayNds: base.price.priceDayNds + IP_PRICE.priceDayNds,
      priceMonthNds: base.price.priceMonthNds + IP_PRICE.priceMonthNds,
    },
  };
}
