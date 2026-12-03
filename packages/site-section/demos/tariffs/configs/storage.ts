import { StorageData, TariffPlan } from '../types';

export const STORAGE_PLANS: TariffPlan<StorageData>[] = [
  {
    planId: 'free-tier',
    productType: 'evolutionStorageS3FreeTier',
    planStatus: 'success',
    price: { priceHourNds: 0, priceDayNds: 0, priceMonthNds: 0 },
    description: 'Для медиаконтента, писем и документов',
    data: { storageType: 'standart', storageSize: 15, outgoingTraffic: 10000, apiPut: 100000, apiPost: 100000 },
  },
  {
    planId: 'cold1000',
    productType: 'evolutionStorageS3',
    planStatus: 'success',
    price: { priceHourNds: 1, priceDayNds: 24, priceMonthNds: 744 },
    description: 'Для редкоиспользуемых данных, логов, отчетов',
    data: { storageType: 'cold', storageSize: 1000, outgoingTraffic: 0, apiPut: 10000, apiPost: 10000 },
  },
  {
    planId: 'ice3000',
    productType: 'evolutionStorageS3',
    planStatus: 'success',
    price: { priceHourNds: 2, priceDayNds: 48, priceMonthNds: 1488 },
    description: 'Для бэкапов и архивов большого объема',
    data: { storageType: 'ice', storageSize: 3000, outgoingTraffic: 0, apiPut: 10000, apiPost: 60000 },
  },
];
