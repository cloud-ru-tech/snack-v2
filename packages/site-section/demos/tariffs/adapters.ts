import { SectionTariffsCard } from '@ds/site-section';

import { PERIOD_LABELS } from './constants';
import { ComputeData, KubernetesData, PricePeriod, StorageData, TariffPlan } from './types';

export const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
});

function toPricedCard<TData>(plan: TariffPlan<TData>, period: PricePeriod): SectionTariffsCard {
  return {
    id: plan.planId,
    type: 'detailed',
    price: plan.planStatus === 'error' ? 'Цена недоступна' : priceFormatter.format(plan.price[period]),
    period: PERIOD_LABELS[period],
    description: plan.description,
    loading: plan.planStatus === 'loading',
  };
}

export function toComputeCard(plan: TariffPlan<ComputeData>, period: PricePeriod): SectionTariffsCard {
  return {
    ...toPricedCard(plan, period),
    option: { label: 'Добавить IP-адрес', checked: plan.data.networkIsNeeded },
    parameters: [
      { label: 'Гарантированная доля vCPU', value: `${plan.data.guaranteedPart}% доля` },
      { label: 'Количество vCPU, шт', value: `${plan.data.vCpuCoreCount} vCPU` },
      { label: 'Объем RAM', value: `${plan.data.ramAmount} ГБ` },
      { label: 'Диск NVMe', value: `${plan.data.evs.systemDisk.diskSpace} ГБ` },
    ],
  };
}

const STORAGE_NAMES = { standart: 'Стандартное', cold: 'Холодное', ice: 'Ледяное', single: 'Однозонное' };
const quantityFormatter = new Intl.NumberFormat('ru-RU');

export function toStorageCard(plan: TariffPlan<StorageData>, period: PricePeriod): SectionTariffsCard {
  const isFreeTier = plan.planId === 'free-tier' && plan.planStatus === 'success' && plan.price[period] === 0;

  return {
    ...toPricedCard(plan, period),
    ...(isFreeTier && { price: 'Free tier', period: undefined }),
    parameters: [
      { label: 'Тип хранилища', value: STORAGE_NAMES[plan.data.storageType] },
      { label: 'Объём хранилища', value: `${quantityFormatter.format(plan.data.storageSize)} ГБ` },
      { label: 'PUT-операции', value: `${quantityFormatter.format(plan.data.apiPut)} шт` },
      { label: 'POST-операции', value: `${quantityFormatter.format(plan.data.apiPost)} шт` },
    ],
  };
}

export function toKubernetesCard(plan: TariffPlan<KubernetesData>, period: PricePeriod): SectionTariffsCard {
  const { masterNode, workerNode } = plan.data;
  const [cores, ram] = masterNode.nodeConfig.split(' ');

  return {
    ...toPricedCard(plan, period),
    parameters: [
      { label: 'Конфигурация мастер-узла', value: `${cores} vCPU ${ram} ГБ RAM` },
      { label: 'Количество мастер-узлов', value: masterNode.nodeCount },
      { label: 'Конфигурация рабочего узла', value: `${workerNode.vCpuCount} vCPU ${workerNode.ramAmount} ГБ RAM` },
      { label: 'Гарантированная доля vCPU', value: `${workerNode.guaranteedPart}%` },
      { label: 'Количество рабочих узлов', value: workerNode.nodeCount },
      { label: 'Диск SSD-NVMe', value: `${workerNode.systemDisk.diskSpace} ГБ` },
    ],
  };
}
