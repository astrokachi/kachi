# Design

The site should feel like stepping into a warm, well-lit room. It is a personal space, not a portfolio.

## Rules

- One page, one column, about 42rem wide. Text sits left-aligned in a centred column.
- One typeface: ABeeZee, a round, open sans. It only has a regular weight, so nothing is bold, including the name. Body at 18px. The name is the same size; its place at the top sets it apart. No headings bigger than the text.
- Three colours on a cream wall:
  - Wall `#f8e7c8`, one solid honey cream across the whole page. No gradients or glows. Keep it yellow, not orange: orange tints read pink.
  - Ink `#3a281c`, with `#7b604c` for quieter footer text.
  - Amber `#9c4a14` for link hover and focus rings. Links are bold (a thin text outline, since ABeeZee has no bold weight) and never underlined. Hover only changes their colour to amber: no background, box or underline.
- Links sit inside sentences, the way you'd mention something in conversation. No buttons, cards or icons.
- Motion: on load, the lines ripple in from the middle line outward, alternating below and above, 4ms apart, so no two lines start together. Each word fades up 2px from a 1px blur over 180ms. Keep it subtle: the whole ripple is done in about a quarter of a second. Code: `src/ripple.jsx`. Off under `prefers-reduced-motion`.
- Light only. The room is meant to be bright.
