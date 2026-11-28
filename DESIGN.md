# Design

The site should feel like stepping into a warm, well-lit room. It is a personal space, not a portfolio.

## Rules

- One page, one column, about 34rem wide. Text sits left-aligned in a centred column.
- One typeface: ABeeZee, a round, open sans. It only has a regular weight, so nothing is bold, including the name. Body at 18px. The name is the same size; its place at the top sets it apart. No headings bigger than the text.
- Three colours on a cream wall:
  - Wall `#f7e7cf`, lit by the bulb: bright right under it, then a honey-yellow wash that reaches every corner of the page. With the light off the wall dims to a neutral beige, `#e4dccb`. Keep the light yellow, not orange: orange tints read pink on this wall.
  - Ink `#3a281c`, with `#7b604c` for quieter footer text.
  - Amber `#c96f2b` for focus rings. Links are bold (a thin text outline, since ABeeZee has no bold weight) and never underlined. Hover adds a pale amber wash and turns them a deeper amber.
- A light bulb hangs from the top of the page, centred over the text, and sways a little. A pull cord hangs beside it. Drag it down past a point (or tap it, or press Enter on it) and the light clicks off or on. It always starts on. Code: `src/Lamp.jsx`.
- Links sit inside sentences, the way you'd mention something in conversation. No buttons, cards or icons.
- Motion: paragraphs settle in on load and the bulb drifts. Both stop under `prefers-reduced-motion`. The cord still moves when you pull it.
- Light only. The room is meant to be bright.
