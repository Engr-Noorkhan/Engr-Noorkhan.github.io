// Tiny zero-dependency templating helpers.
import { ICONS } from './icons-data.mjs';

export class Raw {
  constructor(s) {
    this.s = s;
  }
  toString() {
    return this.s;
  }
}
export const raw = (s) => new Raw(String(s ?? ''));

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

function renderValue(v) {
  if (v == null || v === false) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(renderValue).join('');
  return esc(v);
}

/** html`<p>${userText}</p>` — interpolated values are escaped unless wrapped in raw()/html``. */
export function html(strings, ...values) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < values.length) out += renderValue(values[i]);
  });
  return new Raw(out);
}

export const join = (items, sep = '') => raw(items.filter(Boolean).map(renderValue).join(sep));

export const isExternal = (url) => /^https?:\/\//i.test(url || '');
export const extAttrs = (url) => (isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : '');

/** Anchor with automatic target/rel for external URLs. `label` is escaped unless Raw. */
export function a(url, label, cls = '') {
  return html`<a${raw(cls ? ` class="${esc(cls)}"` : '')} href="${url}"${raw(extAttrs(url))}>${label}</a>`;
}

/** Inline markdown subset: **bold**, *italic*, [text](url). Everything else is escaped. */
export function md(text = '') {
  let t = esc(text);
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]*|mailto:[^)\s]+)\)/g, (m, label, url) => {
    return `<a href="${url}"${extAttrs(url.replace(/&amp;/g, '&'))}>${label}</a>`;
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  return raw(t);
}

export function icon(name, cls = '') {
  const ic = ICONS[name];
  if (!ic) throw new Error(`Unknown icon "${name}". Add it to src/render/icons-data.mjs`);
  const paths = ic.d.map((d) => `<path d="${d}"/>`).join('');
  return raw(
    `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="${ic.vb}" aria-hidden="true" focusable="false" fill="currentColor">${paths}</svg>`,
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** '2026-10' -> 'Oct 2026'; '2026' -> '2026' */
export function fmtMonth(ym) {
  const [y, m] = String(ym).split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

export const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
