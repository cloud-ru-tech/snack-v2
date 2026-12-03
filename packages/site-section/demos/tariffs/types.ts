/** Структурный контракт прежнего TariffPlans: price и product data не изменяются адаптером. */
export type TariffPlan<TData> = {
  planId: string;
  productType: string;
  planStatus: 'loading' | 'success' | 'error';
  price: { priceHourNds: number; priceDayNds: number; priceMonthNds: number };
  description: string;
  data: TData;
};

export type ComputeData = {
  guaranteedPart: string;
  vCpuCoreCount: string;
  ramAmount: string;
  evs: { systemDisk: { diskSpace: number } };
  networkIsNeeded: boolean;
};

export type PricePeriod = keyof TariffPlan<ComputeData>['price'];

export type StorageData = {
  storageType: 'standart' | 'cold' | 'ice' | 'single';
  storageSize: number;
  outgoingTraffic: number;
  apiPut: number;
  apiPost: number;
};
export type KubernetesData = {
  masterNode: { nodeConfig: string; nodeCount: string };
  workerNode: {
    guaranteedPart: string;
    nodeCount: number;
    vCpuCount: string;
    ramAmount: string;
    systemDisk: { diskSpace: number };
  };
};

export type ProductPlan = TariffPlan<ComputeData | StorageData | KubernetesData>;
