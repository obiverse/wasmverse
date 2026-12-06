/* The wings of the library, in shelf order, each said in plain words.
   One source for the shelf, the front door's subjects, the library's filters and the search window. */
export const WINGS = ['Archmage', 'Technology', 'Science', 'Finance', 'Building', 'Making', 'Creative', 'Sovereignty', 'Graphic Novel'];

export const WING_INFO = {
  'Archmage':      { blurb: 'Working, writing, building and running a business with Claude.' },
  'Technology':    { blurb: 'Code, the web, phones, servers and the chips underneath.' },
  'Science':       { blurb: 'Mathematics, energy, matter, algorithms and how machines think.' },
  'Finance':       { blurb: 'Bitcoin, mobile money, payments and building wealth.' },
  'Building':      { blurb: 'Starting a business, leading people, writing clearly, public health.' },
  'Making':        { blurb: 'Manufacturing, structures, farming and clean water.' },
  'Creative':      { blurb: 'Design, generative art and making games.' },
  'Sovereignty':   { blurb: 'Your keys, your privacy, Lightning and Nostr.' },
  'Graphic Novel': { blurb: 'Ideas told in pictures.' },
};

export const wingBlurb = (c) => WING_INFO[c]?.blurb || '';
