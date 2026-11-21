import { html, raw, type SafeHtml } from './html.ts';

const arrow = raw(
  '<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="M5 11 11 5M6 5h5v5"/></svg>',
);

const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

interface LinkProps {
  href: string;
  label: string | SafeHtml;
  className: string;
  /** Read after the label by screen readers when several links share it, e.g. "Open". */
  context?: string;
  attrs?: SafeHtml;
}

/** Links that leave the site open in a new tab, show an arrow and say so to screen readers. */
export function link({ href, label, className, context, attrs }: LinkProps): SafeHtml {
  const external = isExternal(href);
  return html`<a class="${className}" href="${href}"${external ? raw(' target="_blank" rel="noopener"') : ''}${attrs ?? ''}>${typeof label === 'string' ? html`<span>${label}</span>` : label}${
    context ? html`<span class="sr-only"> ${context}</span>` : ''
  }${external ? html`${arrow}<span class="sr-only"> (opens in a new tab)</span>` : ''}</a>`;
}
