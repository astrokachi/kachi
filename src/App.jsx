import { useRef } from 'react';
import { about, links, person } from './content';
import { useRipple, Words } from './ripple';

function Piece({ piece }) {
  if (typeof piece === 'string') return <Words>{piece}</Words>;
  return (
    <a href={piece.href} target="_blank" rel="noreferrer">
      <Words>{piece.text}</Words>
    </a>
  );
}

export default function App() {
  const room = useRef(null);
  useRipple(room);

  return (
    <main className="room" ref={room}>
      <h1>
        <Words>{person.name}</Words>
      </h1>

      {about.map((paragraph, i) => (
        <p key={i}>
          {paragraph.map((piece, j) => (
            <Piece key={j} piece={piece} />
          ))}
        </p>
      ))}

      <footer>
        <p>
          <Words>Say hello at </Words>
          <a href={`mailto:${person.email}`}>
            <Words>{person.email}</Words>
          </a>
        </p>
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                <Words>{l.label}</Words>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  );
}
