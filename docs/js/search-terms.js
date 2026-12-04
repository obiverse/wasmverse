/* One tokenizer for the index (tools/search.mjs) and the query (js/search.js): if they ever differ, words stop matching.
   Lowercase, accents folded (Ẹ́ → e, é → e), split on anything not a letter or digit, common words dropped,
   and a light stem so "sorting", "sorted" and "sorts" file under "sort". */
const STOP = new Set(('a an and are as at be but by for from has have he her his i if in into is it its me my no not of on ' +
  'or our she so than that the their them then there these they this those to us was we were what when which who will ' +
  'with would you your can do does did had been being which also just more most such only own same very each any all ' +
  'how why where one dear reader').split(' '));

export function stem(w) {
  if (w.length < 4 || /\d/.test(w)) return w;
  if (w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.endsWith('sses')) w = w.slice(0, -2);
  else if (w.endsWith('s') && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1);
  if (w.endsWith('ing') && w.length >= 7) return w.slice(0, -3);
  if (w.endsWith('ed') && !w.endsWith('eed') && w.length >= 6) return w.slice(0, -2);
  return w;
}

export const fold = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function words(s) { return fold(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)); }

export function terms(s) { return words(s).map(stem); }
