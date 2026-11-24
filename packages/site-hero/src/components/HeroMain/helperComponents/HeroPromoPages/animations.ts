export type PageDirection = 1 | -1;

export type PageChange = {
  from: number;
  to: number;
  direction: PageDirection;
};

const ENTER_EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';

export function getPageDirection(from: number, to: number, total: number): PageDirection {
  if (from === total - 1 && to === 0) {
    return 1;
  }

  return to > from ? 1 : -1;
}

function animateCards(page: Element, direction: PageDirection, entering: boolean, reducedMotion: boolean) {
  const cards = Array.from(page.children);
  const distance = entering ? 24 : -12;
  const rest = { opacity: 1, visibility: 'visible' };
  const edge = {
    opacity: 0,
    visibility: 'visible',
    transform: reducedMotion ? 'none' : `translateX(${distance * direction}px)`,
  };

  return cards.map((card, index) => {
    const order = direction === 1 ? index : cards.length - index - 1;

    return card.animate(entering ? [edge, rest] : [rest, edge], {
      duration: entering ? 300 : 140,
      delay: entering ? 100 + order * 50 : 0,
      easing: entering ? ENTER_EASING : 'ease-out',
      fill: 'backwards',
    });
  });
}

export function animateSlide(from: Element, to: Element, direction: PageDirection, drag: number, advance: boolean) {
  const travel = direction * (from.getBoundingClientRect().width + 4);
  const frame = (x: number) => ({ transform: `translateX(${x}px)`, visibility: 'visible' });
  const options = { duration: 450, easing: ENTER_EASING };

  return [
    from.animate([frame(drag), frame(advance ? -travel : 0)], options),
    to.animate([frame(travel + drag), frame(advance ? 0 : travel)], options),
  ];
}

export function animatePageChange(
  from: Element,
  to: Element,
  direction: PageDirection,
  swipe: boolean,
  reducedMotion: boolean,
  drag: number,
) {
  if (swipe && !reducedMotion) {
    return animateSlide(from, to, direction, drag, true);
  }

  return [...animateCards(from, direction, false, reducedMotion), ...animateCards(to, direction, true, reducedMotion)];
}
