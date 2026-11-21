import { mailto, reverse } from '../lib/email';

/** Builds the mailto link and reveals its row; without JS neither exists. */
export function revealEmailLinks(): void {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-email-user]')) {
    const { emailUser = '', emailDomain = '' } = a.dataset;
    a.href = mailto(reverse(emailUser), reverse(emailDomain));
    a.closest('[hidden]')?.removeAttribute('hidden');
  }
}
