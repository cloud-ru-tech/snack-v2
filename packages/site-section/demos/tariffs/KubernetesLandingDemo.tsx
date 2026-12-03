import { SectionTariffs, SectionTariffsCard } from '@ds/site-section';
import { useRef } from 'react';

import { priceFormatter, toKubernetesCard } from './adapters';
import { KUBERNETES_LANDING_PLAN } from './configs';
import { ProductPlan } from './types';

const DISCOUNT_PERCENT = 60;

export function KubernetesLandingDemo({ status = 'success' }: { status?: ProductPlan['planStatus'] }) {
  const form = useRef<HTMLDialogElement>(null);
  const plan = { ...KUBERNETES_LANDING_PLAN, planStatus: status };
  const period = 'priceMonthNds';
  const originalPrice = plan.price[period];
  const card: SectionTariffsCard = {
    ...toKubernetesCard(plan, period),
    ...(status === 'success' && {
      price: priceFormatter.format((originalPrice * (100 - DISCOUNT_PERCENT)) / 100),
      oldPrice: priceFormatter.format(originalPrice),
    }),
    promoTag: { label: `Скидка ${DISCOUNT_PERCENT}%` },
    button: { label: 'Подключить', onClick: () => form.current?.showModal() },
  };

  return (
    <>
      <SectionTariffs container='new' title='Тариф Kubernetes со скидкой' cards={[card]} />
      <dialog ref={form} aria-label='Консультация по Kubernetes'>
        <form method='dialog'>
          <p>Демонстрационная форма консультации по Kubernetes</p>
          <label>
            Рабочая почта <input type='email' name='email' />
          </label>
          <button type='submit' formNoValidate>
            Закрыть
          </button>
        </form>
      </dialog>
    </>
  );
}
