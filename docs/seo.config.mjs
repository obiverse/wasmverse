// The Letterverse, described once: every head tag, sitemap.xml and llms.txt come from here.
//   node tools/books.mjs                    book pages + home list, then heads/lastmod/sitemap/llms (tools/seo.mjs)
//   node tools/seo/cli.mjs audit https://obiverse.github.io/wasmverse --via http://127.0.0.1:8765
// The site is docs/ served at /wasmverse/ on obiverse.github.io. That host's robots.txt and IndexNow key
// live in the obiverse.github.io repo (it admits every crawler); this sitemap is submitted in Search Console.
// Rules: a title is the seeker's search (≤60); a description is 70–170 chars of what the page itself shows.
import { readFileSync } from 'node:fs';
import { headline, plainTopic, summary, WINGS } from './js/book.js';

const { books } = JSON.parse(readFileSync(new URL('./books/manifest.json', import.meta.url), 'utf8'));
const letters = books.reduce((s, b) => s + (b.letters || 0), 0);
const home = { name: 'The Letterverse', path: '/' };
const CARD = { image: '/og-image.jpg', imageWidth: 1200, imageHeight: 630, imageAlt: `The Letterverse: its ${books.length} books as stars in a night sky, in constellations by wing` };
const ORG = 'https://obiverse.github.io/#org';

export default {
  origin: 'https://obiverse.github.io/wasmverse',
  name: 'The Letterverse',
  titleTemplate: '%s — The Letterverse',
  lang: 'en',
  locale: 'en_US',
  image: CARD.image,
  indexNowKey: 'obiverse-4f9c2a7e1b6d8350',   // the host's key, at obiverse.github.io/<key>.txt
  private: [],

  graph: [
    { '@type': 'Organization', '@id': ORG, name: 'OBIVERSE', legalName: 'Obiverse LLC', url: 'https://obiverse.github.io/',
      logo: 'https://obiverse.github.io/icon-512.png', sameAs: ['https://github.com/obiverse', 'https://play.google.com/store/apps/developer?id=Obiverse'] },
    { '@type': 'WebSite', '@id': '#website', name: 'The Letterverse', url: '/', inLanguage: 'en', publisher: { '@id': ORG } },
  ],

  entities: Object.fromEntries(books.map((b) => [b.id, {
    '@type': 'Book', '@id': `/books/${b.id}.html#book`, name: b.title, alternateName: plainTopic(b),
    description: b.description, url: `/books/${b.id}.html`, image: `/og/${b.id}.jpg`, inLanguage: 'en',
    genre: b.category, bookFormat: 'https://schema.org/EBook', isAccessibleForFree: true,
    author: { '@id': ORG }, publisher: { '@id': ORG }, isPartOf: { '@id': '#website' },
  }])),

  pages: [
    { path: '/', title: 'A Free Library for Builders', fullTitle: `The Letterverse: A Free Library of ${books.length} Treatises for Builders`,
      query: 'free library for builders', priority: '1.0',
      description: `A free library of ${books.length} treatises and ${letters.toLocaleString('en')} letters teaching technology, science, money and enterprise from first principles. Reads offline.`,
      ...CARD },
    ...books.map((b) => ({
      path: `/books/${b.id}.html`, title: headline(b), query: headline(b).replace(/^Learn /, '').toLowerCase(),
      description: summary(b), entities: [b.id], crumbs: [home, { name: plainTopic(b) }], priority: '0.8',
      image: `/og/${b.id}.jpg`, imageWidth: 1200, imageHeight: 630, imageAlt: `${plainTopic(b)}: ${b.title}, a book from the Letterverse`,
    })),
    { path: '/community.html', title: 'The Commons: Discuss the Letters', query: 'letterverse community',
      description: 'Ideas, questions and insights from readers of the Letterverse, ranked by zaps and carried over Nostr.',
      crumbs: [home, { name: 'The Commons' }], priority: '0.4', ...CARD },
    // The reader is an app shell: each book's address is its page under /books/.
    { path: '/read.html', title: 'Reader', noindex: true, sitemap: false,
      description: 'The Letterverse reader: every letter of every book, with your place kept on this device.', ...CARD },
  ],

  verify: {},
  presence: [
    { name: 'Google Search Console', note: 'add https://obiverse.github.io/ (or the /wasmverse/ prefix); submit /wasmverse/sitemap.xml' },
    { name: 'Bing Webmaster Tools', note: 'import from Search Console; submit /wasmverse/sitemap.xml' },
    { name: 'obiverse.github.io', url: 'https://obiverse.github.io/work/letterverse.html', note: 'the parent site links here' },
    { name: 'Wikidata', note: 'once an independent mention exists to cite' },
  ],

  llms: {
    summary: `The Letterverse is a free library of ${books.length} treatises (${letters.toLocaleString('en')} letters) teaching technology, science, money and enterprise from first principles, in the manner of Euler's Letters to a German Princess, grounded in African life. It reads offline.`,
    about: 'Made by OBIVERSE (Obiverse LLC), https://obiverse.github.io/. Source: https://github.com/obiverse/wasmverse.',
    sections: WINGS.map((w) => ({ title: `${w} wing`, links: books.filter((b) => b.category === w).map((b) => `/books/${b.id}.html`) }))
      .filter((s) => s.links.length),
  },
};
