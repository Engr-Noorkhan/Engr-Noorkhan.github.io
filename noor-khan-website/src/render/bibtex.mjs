// BibTeX is generated only from fields present in publications.mjs — nothing is guessed.
const initialsToBib = (name) => {
  // "O. O. Khamisov" -> "Khamisov, O. O."
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  const last = parts.pop();
  return `${last}, ${parts.join(' ')}`;
};

const asciiKey = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');

const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'and', 'with', 'in', 'to']);

export function bibtexFor(pub) {
  if (pub.etAl || pub.status !== 'published' || !pub.authors?.length) return '';
  const first = pub.authors[0].trim().split(/\s+/).pop();
  const word = pub.title.split(/\s+/).map(asciiKey).find((w) => w && !STOP.has(w)) || 'paper';
  const key = `${asciiKey(first)}${pub.year}${word}`;
  const isConf = pub.type === 'conference';
  const fields = [
    ['author', pub.authors.map(initialsToBib).join(' and ')],
    ['title', `{${pub.title}}`],
    [isConf ? 'booktitle' : 'journal', pub.venue],
    ['year', String(pub.year)],
    pub.volume && ['volume', pub.volume],
    pub.pages && ['pages', pub.pages.replace(/[–—-]+/g, '--')],
    pub.location && isConf && ['address', pub.location],
    pub.doi && ['doi', pub.doi],
  ].filter(Boolean);
  const body = fields.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`).join(',\n');
  return `@${isConf ? 'inproceedings' : 'article'}{${key},\n${body}\n}`;
}
