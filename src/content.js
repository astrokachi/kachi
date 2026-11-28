// Everything the page says lives here. Edit this file to update the site.
//
// Each paragraph is a list of pieces. A plain string is text; an object with
// `text` and `href` is a link.

export const person = {
  name: 'Kachi Ozoemena',
  email: 'astrokachi@gmail.com',
};

export const about = [
  [
    "Hi, I'm Kachi. I'm a software engineer, and I like that the work is creative and technical at the same time. So I follow a product all the way through: the interface, the server behind it, and lately the AI inside both.",
  ],
  [
    'I taught myself to code. It made me quick to pick up new tools, and it left me fussy about the small details that make software easy to use.',
  ],
  [
    'Recently I built ',
    { text: 'Vox', href: 'https://voxbeta.vercel.app' },
    ', an assistant that drafts and schedules your posts on X, and ',
    { text: 'MonetAI', href: 'https://monetai-qciu.onrender.com' },
    ", which reads a bank statement and tells you where the money went, using a model that can run in your browser. Right now I'm working on ",
    { text: 'Model Chess Arena', href: 'https://github.com/astrokachi/Model-Chess-Arena' },
    ', where AI models play chess against each other, and ',
    { text: 'Resq', href: 'https://github.com/astrokachi/paystack-biller' },
    ', which lets friends cover each other in an emergency.',
  ],
  // Add a paragraph about life outside work here, for example:
  // ['In my spare time, you can usually find me ...'],
];

export const links = [
  { label: 'Resume', href: 'https://docs.google.com/document/d/1e48YB3JS1GxijUMjzhKNCTPs9cFfMg-T7kVXwys7F6Y/edit?usp=sharing' },
  { label: 'GitHub', href: 'https://github.com/astrokachi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ozoemenaekachi' },
  { label: 'Twitter', href: 'https://twitter.com/kachi_oz' },
  { label: 'Instagram', href: 'https://instagram.com/kachi_oz_' },
];
