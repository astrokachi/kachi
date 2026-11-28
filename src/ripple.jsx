import { useLayoutEffect } from 'react';

// Entrance animation: every word is its own span (see Words), words are grouped into
// the lines they wrap onto, and the lines fade in one by one starting from the
// middle line and moving outward, alternating below and above, so no two lines
// share a start time. It runs once on load.

const STEP = 8; // ms between one line and the next

// Renders a string as one span per word, keeping the spaces between them, so
// the hook below can find which line each word landed on.
export function Words({ children }) {
  return children.split(/(\s+)/).map((part, i) =>
    !part || /^\s+$/.test(part) ? (
      part
    ) : (
      <span key={i} className="word">
        {part}
      </span>
    ),
  );
}

// Middle first, then one below, one above, two below, two above...
function outwardOrder(count) {
  const mid = Math.floor((count - 1) / 2);
  const order = [mid];
  for (let d = 1; order.length < count; d++) {
    if (mid + d < count) order.push(mid + d);
    if (mid - d >= 0) order.push(mid - d);
  }
  return order;
}

export function useRipple(ref) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Measure only once the real font has loaded, since the fallback font
    // wraps lines differently. Keep the text hidden (but laid out) till then.
    let cancelled = false;
    root.classList.add('is-waiting');
    const fontLoaded = document.fonts.load("1em 'ABeeZee'").catch(() => {});
    fontLoaded.then(() => {
      if (cancelled) return;
      ripple(root);
      root.classList.remove('is-waiting');
    });
    return () => {
      cancelled = true;
      root.classList.remove('is-waiting');
    };
  }, [ref]);
}

function ripple(root) {
  const words = root.querySelectorAll('.word');

  // Group words into visual lines by their vertical position.
  const lines = [];
  for (const word of words) {
    const top = Math.round(word.getBoundingClientRect().top);
    const line = lines.find((l) => Math.abs(l.top - top) < 4);
    if (line) line.words.push(word);
    else lines.push({ top, words: [word] });
  }
  lines.sort((a, b) => a.top - b.top);

  outwardOrder(lines.length).forEach((lineIndex, turn) => {
    for (const word of lines[lineIndex].words) {
      word.style.animationDelay = `${turn * STEP}ms`;
      word.classList.add('ripple');
    }
  });
}
