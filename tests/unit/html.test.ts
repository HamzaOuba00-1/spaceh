import { expect, it } from 'vitest';
import { html, raw } from '../../src/render/html';

it('escapes interpolated text', () => {
  expect(html`<p>${`<b>"x" & 'y'</b>`}</p>`.value).toBe(
    '<p>&lt;b&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/b&gt;</p>',
  );
});

it('keeps safe markup and flattens arrays', () => {
  const items = ['a', 'b'].map((x) => html`<li>${x}</li>`);
  expect(html`<ul>${items}</ul>${raw('<hr>')}`.value).toBe('<ul><li>a</li><li>b</li></ul><hr>');
});

it('renders nothing for null, undefined and false', () => {
  expect(html`a${null}${undefined}${false}b`.value).toBe('ab');
});

it('keeps zero', () => {
  expect(html`${0} online`.value).toBe('0 online');
});
