import { SectionTariffsCard } from '@ds/site-section';

import { toComputeCard, toKubernetesCard, toStorageCard } from './adapters';
import { COMPUTE_PLANS, configureNetwork, KUBERNETES_PLANS, STORAGE_PLANS } from './configs';
import { PricePeriod, ProductPlan, TariffPlan } from './types';

type CardOptions = {
  period: PricePeriod;
  status: ProductPlan['planStatus'];
  networks: Record<string, boolean>;
  onConnect?(plan: ProductPlan): void;
};

function adaptPlans<TData extends ProductPlan['data']>(
  plans: TariffPlan<TData>[],
  adapter: (plan: TariffPlan<TData>, period: PricePeriod) => SectionTariffsCard,
  { period, status, onConnect }: CardOptions,
): SectionTariffsCard[] {
  return plans.map(base => {
    const plan = { ...base, planStatus: status };
    return {
      ...adapter(plan, period),
      button: {
        label: 'Подключить',
        disabled: status !== 'success',
        onClick: () => onConnect?.(plan),
      },
    };
  });
}

type ProductConfig = {
  value: string;
  label: string;
  icon: 'compute' | 'storage' | 'kubernetes';
  description: string;
  href: string;
  calculatorProduct: string;
  promoTitle: string;
  assistantHref?: string;
  cards(options: CardOptions): SectionTariffsCard[];
};

export const PRODUCTS = [
  {
    value: 'evoCloudServerMainPage',
    label: 'Evolution Compute',
    icon: 'compute',
    description: 'Виртуальные машины для развертывания сервисов и приложений',
    href: '/products/evolution-compute',
    calculatorProduct: 'evolutionCloudServer',
    promoTitle: 'Соберите свою виртуальную машину в калькуляторе или с ИИ-помощником в консоли',
    assistantHref: 'https://console.cloud.ru/static-page/login-destination?giga=cost-evolution-compute',
    cards: options =>
      adaptPlans(
        COMPUTE_PLANS.map(plan => configureNetwork(plan, options.networks[plan.planId] ?? plan.data.networkIsNeeded)),
        toComputeCard,
        options,
      ),
  },
  {
    value: 'evoS3MainPage',
    label: 'Evolution Object Storage',
    icon: 'storage',
    description: 'Объектное хранилище для любых объёмов данных',
    href: '/products/evolution-object-storage',
    calculatorProduct: 'evolutionStorageS3',
    promoTitle: 'Соберите свое Объектное хранилище S3 в калькуляторе',
    cards: options => adaptPlans(STORAGE_PLANS, toStorageCard, options),
  },
  {
    value: 'evoKuberMainPage',
    label: 'Evolution Managed Kubernetes',
    icon: 'kubernetes',
    description: 'Управляемый сервис для контейнерных приложений',
    href: '/products/evolution-managed-kubernetes',
    calculatorProduct: 'evolutionKubernetes',
    promoTitle: 'Соберите свой Kubernetes в калькуляторе',
    cards: options => adaptPlans(KUBERNETES_PLANS, toKubernetesCard, options),
  },
] satisfies ProductConfig[];
