import { about, links, person } from './content';
import Lamp from './Lamp';

function Piece({ piece }) {
  if (typeof piece === 'string') return piece;
  return (
    <a href={piece.href} target="_blank" rel="noreferrer">
      {piece.text}
    </a>
  );
}

export default function App() {
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <Lamp />
      <main className="room">
        <h1>{person.name}</h1>

        {about.map((paragraph, i) => (
          <p key={i}>
            {paragraph.map((piece, j) => (
              <Piece key={j} piece={piece} />
            ))}
          </p>
        ))}

        <footer>
          <p>
            Say hello at <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </main>
    </>
  );
}
