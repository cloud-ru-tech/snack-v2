import { KubernetesData, TariffPlan } from '../types';

const CONFIGURATIONS = [
  { masters: '1', workers: 1, disk: 10, guaranteedPart: '10', description: 'Минимальная рабочая нагрузка' },
  { masters: '1', workers: 3, disk: 10, guaranteedPart: '100', description: 'Небольшие приложения' },
  { masters: '3', workers: 3, disk: 16, guaranteedPart: '100', description: 'Полная отказоустойчивая конфигурация' },
];

export const KUBERNETES_PLANS: TariffPlan<KubernetesData>[] = CONFIGURATIONS.map(
  ({ masters, workers, disk, guaranteedPart, description }) => ({
    planId: `mn${masters}wn${workers}d${disk}`,
    productType: 'evolutionKubernetes',
    planStatus: 'success',
    price: { priceHourNds: 10 * workers, priceDayNds: 240 * workers, priceMonthNds: 7440 * workers },
    description,
    data: {
      masterNode: { nodeConfig: '2 4', nodeCount: masters },
      workerNode: {
        guaranteedPart,
        nodeCount: workers,
        vCpuCount: '4',
        ramAmount: '8',
        systemDisk: { diskSpace: disk },
      },
    },
  }),
);

export const KUBERNETES_LANDING_PLAN: TariffPlan<KubernetesData> = {
  planId: 'part10mn1c24wn1c24',
  productType: 'evolutionKubernetes',
  planStatus: 'success',
  price: { priceHourNds: 1, priceDayNds: 24, priceMonthNds: 744 },
  description: 'Минимальная рабочая нагрузка',
  data: {
    masterNode: { nodeConfig: '2 4', nodeCount: '1' },
    workerNode: { guaranteedPart: '10', nodeCount: 1, vCpuCount: '2', ramAmount: '4', systemDisk: { diskSpace: 10 } },
  },
};
