import { CtaAccentCard } from '@ds/site-cta-accent-card';

export function CtaAccentCardDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 400 }}>
      <CtaAccentCard
        title='Все продукты'
        compactTitle='Все продукты'
        caption='Облачная платформа'
        value='99'
        href='/products'
      />
    </div>
  );
}
