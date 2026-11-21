import { html, type SafeHtml } from './html.ts';

export const header = (): SafeHtml => html`
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#top" aria-label="SPACEH home">
      <img src="/favicon.svg?v=2" width="32" height="32" alt="">
      <span>SPACE<span class="wordmark-h">H</span></span>
    </a>
  </div>
</header>`;
