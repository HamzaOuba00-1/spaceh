import { matches } from '../lib/categories';
import { formatCount } from '../lib/format';

export function initFilter(): void {
  const catalogue = document.querySelector('[data-catalogue]');
  const filters = catalogue?.querySelector<HTMLElement>('[data-category-filters]');
  if (!catalogue || !filters) return;

  const buttons = filters.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = catalogue.querySelectorAll<HTMLElement>('[data-category]');
  const count = catalogue.querySelector<HTMLElement>('[data-count]');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const category = button.dataset.filter || null;
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));

      let visible = 0;
      for (const card of cards) {
        card.hidden = !matches(card.dataset.category ?? '', category);
        if (!card.hidden) visible += 1;
      }
      if (count) count.textContent = formatCount(visible);
    });
  }

  filters.hidden = false;
}
