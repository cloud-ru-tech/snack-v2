import { useLayoutEffect } from '@ds/utils';
import { useContext, useRef } from 'react';

import { ToastSystemEventAppearance } from '../../components/ToastSystemEvent/types';
import { TEST_IDS } from '../../constants';
import { ToastRuntimeContext } from '../../context';
import { toasterManager } from '../../manager';
import styles from './styles.module.scss';

export type ToastSystemEventProgressProps = {
  /** Цветовая схема — берётся из appearance тоста. */
  appearance: ToastSystemEventAppearance;
  /** Зарезервировано для совместимости. Длительность задаёт таймер тоста. */
  durationMs?: number;
};

const ACCESSIBLE_PROGRESS_INTERVAL_MS = 1000;

/** Показывает долю времени до автоматического закрытия системного тоста. */
export function ToastSystemEventProgress({ appearance }: ToastSystemEventProgressProps) {
  const runtime = useContext(ToastRuntimeContext);
  const ref = useRef<HTMLDivElement>(null);
  const scaleX = 1;

  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    bar.style.transform = `scaleX(${scaleX})`;
    bar.setAttribute('aria-valuenow', String(scaleX));

    if (!runtime) return;

    let animation: Animation | undefined;
    let interval: number | undefined;
    let duration: number | false | undefined;
    let running = false;

    const sync = () => {
      const timer = toasterManager.getTimerSnapshot(runtime.id, runtime.containerId);
      if (!timer || (timer.autoClose === duration && timer.running === running)) return;
      const total = timer.autoClose;
      duration = total;
      running = timer.running;
      animation?.cancel();
      window.clearInterval(interval);

      const remaining = total ? Math.max(0, total - timer.elapsedMs) : 0;
      const progress = total && total > 0 ? remaining / total : 1;
      const transform = `scaleX(${progress})`;
      bar.style.transform = transform;
      bar.setAttribute('aria-valuenow', String(progress));
      if (!running || !remaining || !total) return;

      animation = bar.animate([{ transform }, { transform: 'scaleX(0)' }], {
        duration: remaining,
        easing: 'linear',
        fill: 'forwards',
      });
      animation.onfinish = () => {
        bar.setAttribute('aria-valuenow', '0');
        window.clearInterval(interval);
      };
      interval = window.setInterval(() => {
        const snapshot = toasterManager.getTimerSnapshot(runtime.id, runtime.containerId);
        if (snapshot) bar.setAttribute('aria-valuenow', String(Math.max(0, 1 - snapshot.elapsedMs / total)));
      }, ACCESSIBLE_PROGRESS_INTERVAL_MS);
    };

    sync();
    const unsubscribe = toasterManager.subscribe(runtime.containerId, sync);
    return () => {
      unsubscribe();
      animation?.cancel();
      window.clearInterval(interval);
    };
  }, [runtime]);

  return (
    <div
      ref={ref}
      role='progressbar'
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={scaleX}
      data-test-id={TEST_IDS.systemEventProgressBar}
      data-appearance={appearance}
      className={styles.progress}
      style={{ transform: `scaleX(${scaleX})` }}
    />
  );
}
