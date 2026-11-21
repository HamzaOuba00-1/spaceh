import type { Site } from '../data/types.ts';
import { reverse } from '../lib/email.ts';
import { link } from './external.ts';
import { html, type SafeHtml } from './html.ts';

export function footer(site: Site, year: number): SafeHtml {
  const email = html` data-email-user="${reverse(site.email.user)}" data-email-domain="${reverse(site.email.domain)}"`;
  return html`
<footer class="site-footer">
  <div class="container footer-inner">
    <p>© ${year} SPACEH · ${site.maintainer}</p>
    <ul class="footer-links" role="list">
      <li hidden>${link({ href: '#top', label: 'Contact', className: 'footer-link', attrs: email })}</li>
      <li>${link({ href: site.github, label: 'GitHub', className: 'footer-link' })}</li>
    </ul>
  </div>
</footer>`;
}
