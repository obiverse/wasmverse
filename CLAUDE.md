# The Letterverse — Euler's Library for the African Builder

## The Mission

The Letterverse is a sovereign digital university — 19 treatises (and growing) written in the voice of Euler's *Letters to a German Princess*, published as an offline-first PWA at https://obiverse.github.io/wasmverse/

The mission: **drive the African mind to noesis** — pure intellectual apprehension — across every domain a builder needs. Technology, mathematics, finance, enterprise, art, systems thinking, manufacturing, governance, communication, cryptography, and AI. Every subject taught from first principles through epistolary letters, grounded in African examples, analogies, and wisdom traditions.

A reader who completes the library can think mathematically, code in Rust and Wasm, build businesses, manage wealth, create art, see systems, understand AI, secure with cryptography, communicate with clarity, lead communities, and manufacture physical goods — from the carpenter's bench to the smart factory.

## The Eulerian Voice — The Five Principles

This is the soul of every letter. It MUST be followed:

1. **Clarify, never simplify.** Euler did not dumb down physics. He made deep structure so transparent that anyone could see through it. Never sacrifice truth for accessibility — find the analogy that makes both visible.

2. **Every concept has an isomorphism in the physical world.** Not metaphors but structural parallels. An AND gate IS a visa application. A mutex IS a washroom key. A UTXO IS a cash register bill. The same principle appearing in different media.

3. **Address the reader as an equal who simply hasn't seen this yet.** "Dear Reader" with warmth and precision. Assume intelligence. The tone is one climber speaking to another.

4. **The subject is a discovery, not an invention.** Euler felt mathematical truths existed before humans found them. Electricity was always there. Ownership had to be formalized. Bitcoin had to emerge. Show the inevitability.

5. **End with awe.** The same principles govern circuits and cathedrals, markets and ecosystems. The One who designed the mathematics is worthy of love.

## The African Grounding

Every treatise must be grounded in African reality:
- **Examples from African life**: M-Pesa, Flutterwave, Aba leather markets, Suame Magazine mechanics, Kente weaving, Jua Kali artisans, Innoson vehicles
- **African wisdom traditions**: Adinkra symbols, Ubuntu, the palaver tree, age-grade systems, griots, proverbs from Yoruba, Akan, Swahili, Igbo, Zulu, Hausa, and more
- **African mathematics**: The Ishango bone, Yoruba counting systems, Timbuktu scholarship, Egyptian geometry, Ethiopian crosses as fractals
- **The posture**: Mathematics and technology are Africa's birthright, not foreign impositions. The library empowers sovereignty, not dependency.

## Letter Structure

```markdown
### Letter N: On [Concept] and the [Analogy]

Dear Reader,

[Opening: connect to what came before, introduce the question]

[Core explanation: the concept itself, with code/diagrams if relevant]

[The isomorphism: the real-world analogy drawn out in full detail —
 not a one-liner but a paragraph showing HOW the structural principle
 is identical in both domains]

[Deeper implications: why this matters, what it connects to]

[Closing: a sentence that makes the reader feel the beauty of the structure]
```

## Heading Format (Parser Contract)

The reader at `docs/read.html` parses markdown with these exact patterns:
- `## Preface` — opening chapter
- `## Part N: Title` — groupings (NOT chapters, just nav sections)
- `### Letter N: On Title` — individual chapters
- `## Epilogue: On Title` — closing chapter

## Current Library (68 books, 2,397 letters)

### Archmage Wing (the Claude series: all 6 books, 260 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Familiar (Working with Claude, for everyone) | 36 | familiar.md |
| Letters on the Software Factory (Claude Code, the factory around the partner) | 48 | factory.md |
| Letters on the Moving Picture (animation and visual work: SVG, CSS, canvas, three.js, Blender, Manim, Remotion, ffmpeg) | 44 | picture.md |
| Letters on the Written Word (writing, research and translation with Claude; the long work as a folder; pandoc, Typst, EPUB) | 44 | word.md |
| Letters on the Business of One (the one-person company: plain-text books, tax and invoices by country, WhatsApp, the disclosed customer agent, scheduled work) | 44 | business.md |
| Letters on the Archmage (building on the API: evals and judges, caching, batch and routing, latency, tools, retrieval, agents and Managed Agents, injection, privacy law, launch, upgrades, teaching) | 44 | archmage.md |

The series, in order: the Familiar (claude.ai for everyone) → the Software Factory (Claude Code) → the Moving Picture (animation and visual work) → the Written Word (writing and research) → the Business of One (the solo company) → the Archmage (evals, cost, orchestration, safety, products on the API). Every letter carries a secret practitioners know and a checklist exercise. Facts about Claude come from a verified fact sheet built from the official docs on the day of writing (scratchpad `familiar/FACTS.md` for book one, `factory/FACTS.md` for book two, `picture/FACTS.md` for book three, `word/FACTS.md` for book four, `business/FACTS.md` for book five, `archmage/FACTS.md` for book six); never assert a feature, limit or price the sheet marks unverified.

### Technology Wing (25 books, 833 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Universal Machine (WebAssembly) | 40 | wasm.md |
| Letters on the Ownership of Memory (Rust) | 36 | rust.md |
| Letters on the Sovereign Application (PWA) | 41 | pwa.md |
| Letters on the Composition of Systems (Euler Framework) | 31 | euler.md |
| Letters on the Making of the Library (Software Engineering) | 43 | making.md |
| Letters on the Web of Messages (WhatsApp & Nostr) | 42 | messages.md |
| Letters on the Sovereign Device (Android) | 23 | android.md |
| Letters on the Sovereign Machine (Linux & Linux Mint) | 46 | linux.md |
| Letters on the Sovereign Intelligence (Claude & AI) | 25 | claude-ai.md |
| Letters on the Nine Scrolls (9S Substrate) | 25 | nine-scrolls.md |
| Letters on the Stack of a Single Tongue (MEAN) | 23 | mean.md |
| Letters on the Stack of Reactive Threads (MERN) | 23 | mern.md |
| Letters on the Continuous Pipeline (DevOps) | 22 | devops.md |
| Letters on the Reasoned Web (Django) | 22 | django.md |
| Letters on the Orchestra of Containers (Kubernetes) | 22 | kubernetes.md |
| Letters on the Single Canvas (Flutter) | 22 | flutter.md |
| Letters on Plain Speech (Go) | 22 | go.md |
| Letters on the Memory of Data (PostgreSQL) | 22 | postgres.md |
| Letters on the Living Database (Supabase & Full-Stack) | 46 | supabase.md |
| Letters on the Word That Writes Words (Rust Macros) | 33 | macros.md |
| Letters on the Small Sharp Tool (Rust systems programming, K&R and Pike style: a real tool built in every letter) | 48 | toolsmith.md |
| Letters on the Gatekeeper (Caddy, deep enough to rebuild it in any language: module registry, reload, admin API, Caddyfile lexer to adapter, ACME, the proxy; Go exercises) | 49 | caddy.md |
| Letters on the Sovereign Workshop (Payload CMS) | 40 | payload.md |
| Letters on the Composition of Minds (Compound AI & Startups) | 40 | compound-ai.md |
| Letters on the Thinking Sand (Chips & GPUs, from quartz to the data centre) | 47 | silicon.md |

### Science Wing (10 books, 341 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Mathematics of Reality | 35 | math.md |
| Letters on the Patterns of Nature (Systems Thinking) | 30 | systems.md |
| Letters on the Architecture of Thought (AI & Neural Networks) | 35 | thought.md |
| Letters on the Shape of Data (Algorithms) | 35 | algorithms.md |
| Letters on the Cryptography of Trust | 35 | crypto.md |
| Letters on the Power of Nature (Electricity) | 45 | electricity.md |
| Letters on the Chemistry of Matter | 35 | chemistry.md |
| Letters on the Warmth of Fire (Thermodynamics) | 30 | heat.md |
| Letters on the Direction of Prayer (Geometry & Sensors) | 25 | qibla.md |
| Letters on the Kingdom of the Diagonal (Checkers & Draughts) | 36 | checkers.md |

### Finance Wing (5 books, 199 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Sovereignty of Value (Bitcoin) | 48 | bitcoin.md |
| Letters on the Architecture of Wealth (Finance) | 35 | wealth.md |
| Letters on the Confluence of Value (OPay & Fintech) | 44 | opay.md |
| Letters on the Money in the Air (Mobile Money & MoMo, Cameroon) | 36 | momo.md |
| Letters on the One Tongue of Trade (Flutterwave) | 36 | flutterwave.md |

### Building Wing (7 books, 274 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Sovereign Enterprise (Entrepreneurship) | 35 | enterprise.md |
| Letters on the Rhetoric of Clarity (Communication) | 30 | rhetoric.md |
| Letters on the Governance of the Commons (Leadership) | 30 | governance.md |
| Letters on the Healing of the Body (Public Health) | 35 | health.md |
| Letters on the Map of the Earth (Surveying & GIS) | 30 | earth.md |
| oTrade — Market Price Intelligence (Product Vision) | 8 | otrade.md |
| Letters on the Master Builder (Founder's MBA + Human Action) | 106 | master-builder.md |

### Making Wing (5 books, 188 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Manufacturing of Worlds | 43 | manufacturing.md |
| Letters on the Engine of Industry | 35 | industry.md |
| Letters on the Strength of Things (Structures) | 40 | strength.md |
| Letters on the Nourishment of Nations (Agriculture) | 35 | agriculture.md |
| Letters on the Flow of Water (Sanitation) | 35 | water.md |

### Creative Wing (3 books, 100 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Generative Canvas (Creative Coding) | 30 | canvas.md |
| Letters on the Language of Design | 30 | design.md |
| Letters on the Animation of Worlds (Game Development) | 40 | games.md |

### Sovereignty Wing (5 books, 191 letters)
| Book | Letters | File |
|------|---------|------|
| Letters on the Sovereignty of Keys (Digital Identity) | 40 | keys.md |
| Letters on the Lightning of Exchange | 38 | lightning.md |
| Letters on the Protocol of Whispers (Nostr) | 42 | whispers.md |
| Letters on the Invisible Cloak (Privacy) | 35 | cloak.md |
| Letters on the Fortress of the Self (Infrastructure) | 36 | fortress.md |

### Graphic Novel Wing (2 books, 11 chapters)
| Book | Chapters | File |
|------|----------|------|
| The Direction of Prayer (Graphic Novel) | 5 | qibla-graphic.md |
| Oga Plastic (Manga — Water & Industry) | 6 | oga-plastic.md |

## Architecture

```
docs/
  index.html              Library hub (categories, search, progress, themes)
  read.html               Parameterized reader (?book=id)
  books/
    manifest.json          Book catalog with categories
    *.md                   19 treatise files
  css/
    base.css               Shared variables, reset, typography
    library.css            Hub page styles
    reader.css             Reader page styles
    search.css             Global search modal
    theme-toggle.css       Theme switcher
    book.css               Books as objects: lit cloth spines, the shelf, the 3D cover
  js/
    library.js             Hub logic (cards, filtering, canvas animations)
    reader.js              Reader logic (sidebar, scrollspy, chapters, demos)
    search.js              The search window (⌘K, "/", the Search box in every page's nav and the hero, any [data-search-open], ?q=): recent searches, things to try, subjects as doors, facets by wing, sorts, Markov "where next"
    search-engine.js       BM25 over the prebuilt index × a Markov-chain prior; typo, prefix and phrase aware; also orders the shelf
    search-terms.js        The one tokenizer, shared by the index builder and the query
    theme-global.js        Dark/light/system theme toggle
    marked.min.js          Markdown parser
    book.js                spineHTML / coverHTML / renderShelf / headline / summary — every book drawn from manifest.json
    adinkra.js             The Adinkra symbols, one source for cards, spines and covers
    wings.js               The wings in shelf order with a plain-words blurb each: the front door's subjects, the library's filters, the search window's doors
  art/                     nebula-*.webp (Blender: tools/art/nebula.py, ship.sh) and sky-*.webp (stills of the live sky)
  js/sky.js                The front door's sky (three.js, built from tools/sky/sky.js): stars = books, constellations = wings
  books/{id}.html          One static page per book (tools/books.mjs) — what links, crawlers and WhatsApp see
  search/                  The search index (tools/search.mjs, run by books.mjs): meta.json (one card per letter, ~70 KB
                           gzipped), t/<xx>.json (terms and phrases by first two letters), g/<id>.json (abstracts)
  og/{id}.jpg              Share card per book (tools/og/build.sh)
  seo.config.mjs           The site described once (SEO framework, tools/seo/); seo.lock.json dates pages by content
  euler-shell.js           Wasm↔JS bridge (boot, persist, theme, typography)
  pwa.js                   PWA install, offline awareness
  sw.js                    Service worker (network-first, cache as backup)
  pkg/euler/               Euler framework Wasm module
  pkg/sorting-theater/     Sorting demo Wasm module
  pkg/stack-machine/       Stack VM demo Wasm module

crates/
  euler/                   Framework: json, store, theme, router, search (1,836 lines Rust)
  sorting-theater/         6 sorting algorithms as state machines
  stack-machine/           20-instruction bytecode VM
  compute-engine/          Game of Life + Mandelbrot
  gpu-renderer/            WebGPU plasma shader
  wit-components/          WIT particle system
```

## Adding a New Book

1. Write `docs/books/{id}.md` following the heading format
2. Add entry to `docs/books/manifest.json` with: id, title, subtitle, manner, file, symbol, accent, letters, parts, category, description
3. Run `node tools/books.mjs`: writes the book's page (docs/books/{id}.html: cover, contents, opening, links), the home page's list of books, and every SEO head, sitemap.xml and llms.txt (via tools/seo.mjs). The pre-commit hook refuses stale SEO files.
4. Run `sh tools/og/build.sh {id}` for its share card (docs/og/{id}.jpg); `sh tools/og/build.sh` rebuilds all, including the shelf card docs/og-image.jpg.
5. That's it. The book appears on the shelf, sized by its letter count, in its wing's place. Optional manifest field `headline` overrides the page's h1/title (default: "Learn {topic} from First Principles"). The reader parses the markdown. The SW caches on first access. No precache list to maintain.

## The Learning Loop (docs/js/learn.js)

Every letter is built to be remembered, with no extra authoring:
- Reading time under each letter's title; at its end, "Before you turn the page": a recall question made from the title's own pattern ("On X and the Y" → "Explain X in your own words. Where does the Y come in?"), a box for the reader's own words, and the letter's closing paragraph to compare with.
- The next letter, with its length, as the obvious next tap.
- Spaced review of kept explanations at 1, 3, 7, 21, 60 days ("Clear to me" steps up, "Still fuzzy" starts over). Due reviews wait at the top of the book and on the front door's sky.
- Rust code blocks get "run ↗" (Rust Playground; snippets without `fn main` are wrapped in one).
- Exercises ("Your turn"): a ```` ```rust-exercise ```` block whose top lines are `//! task:`, `//! expect:` (one per output line), `//! hint:`, then the starting code; an optional ```` ```rust-solution ```` block right after. The reader makes it an editor that compiles on the Rust Playground and is solved when the output matches exactly. Reader's code and solved state: localStorage `lv-ex:<book>`. Check a book with `node tools/exercises.mjs rust` (every solution must pass, every starter must not). The Rust, Macros and Silicon books have one per letter. Go books use ```` ```go-exercise ```` / ```` ```go-solution ```` with the same `//!` lines (a complete `package main`); these run on codapi's Go sandbox (api.codapi.org, CORS open; go.dev's playground refuses browsers). Adding a language = one entry in `COMPILERS` in learn.js and in tools/exercises.mjs. The Go book has one per letter. Books about doing rather than coding use ```` ```claude-exercise ```` : `//! task:`, two or more `//! check:` lines (each independently true-or-false for an honest reader), `//! hint:`; the reader shows a checklist, solved when every line is ticked, stored in the same `lv-ex:<book>`; the verifier checks the shape.
- **Exercises are part of every letter, in every book.** A new book ships with an exercise in each letter, and a book without them gets them as the next piece of work on it. The exercise computes the letter's own concept (a yield, a carry, a warp count, a price), in the letter's own names and places, so the reader's hands learn what the letter's prose taught. Nothing is done until `node tools/exercises.mjs <book>` reports 0 problems.
- All on the reader's device (localStorage `lv-learn:<book>`, `lv-learn-days`). Keep the letter-title pattern: it is the question.

## Pictures and labs in the letters

- Blender renders: `tools/art/silicon.py` builds four scenes from geometry (lattice, MOSFET, wafer, metal stack) with a transparent film; `sh tools/art/silicon-ship.sh` trims and ships them to `docs/art/silicon/<name>.webp` (1400 wide) and `<name>-700.webp`. In the markdown: `<figure class="art"><img srcset=…><figcaption>…</figcaption></figure>`.
- Inline animated SVG: a letter may carry `<figure class="art"><svg …>` with SMIL only (no script), kept contiguous (marked ends a raw-HTML block at a blank line); `.chapter figure.art svg` sizes it. The Moving Picture book's letters 7–10 do this.
- Interactive labs: `<!-- LAB:id -->` in the markdown; `docs/js/labs.js` maps the id to its init. The silicon book's three (`silicon-mosfet`, `silicon-wafer`, `silicon-simt`) live in `docs/js/silicon-labs.js`, 2D canvas, loaded when scrolled to. The wafer lab adds three.js (`tools/sky/wafer3d.js` → `docs/js/wafer3d.js`, `npm run build:wafer`) only on a capable desktop; everyone else gets the same wafer in 2D.

## The Sky (front door art)

The library as a night sky that is also a true map: each star is a book (size = letters, colour = accent), each constellation a wing, faint threads a wing's figure, gold threads the manifest's `next` paths. Point at a star to name it; click to open its page.
- Live only where cheap: fine pointer, ≥761px, WebGL2, motion allowed, no data saver, no 2g/3g. Everyone else sees `art/sky-*.webp`, photographed from the same scene.
- Rebuild after changing books or the scene: `(cd tools/sky && npm install && npm run build && node still.mjs)`
- The nebula behind it is a Blender render: `Blender -b --factory-startup -P tools/art/nebula.py && sh tools/art/ship.sh`
- Type: Literata (reading, titles, covers), Inter (interface), JetBrains Mono (code and character diagrams only).

## PWA Architecture

The PWA is deliberately simple — **network-first for everything**:
- Online: fetch from network, cache the response
- Offline: serve from cache
- No precache list. No version tokens. No self-healing scripts.
- The SW cannot fail to install. Content is always fresh. Offline builds naturally.

## Build Commands

```bash
./build.sh              # Build all Rust crates
./build.sh euler        # Build only Euler framework
./build.sh docs         # Build + copy Wasm to docs/pkg/
./build.sh test         # Run all tests (44 passing)
./build.sh serve        # Build + local dev server on :8080
```
