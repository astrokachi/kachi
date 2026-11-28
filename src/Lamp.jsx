import { useEffect, useRef, useState } from 'react';

// A bulb hanging from the ceiling with a pull cord beside it, like an old
// light switch. Drag the cord down and the light clicks on or off. Tapping it
// or pressing Enter gives it a quick tug. The light always starts on.

const W = 240; // svg width
const H = 420; // svg height (the cord can be pulled past it)
const CX = W / 2; // where the bulb hangs from
const DROP = 72; // ceiling to socket
const PULL = 42; // how far past rest the cord must go to click
const STRETCH = 64; // how far past rest the cord can go at all

export default function Lamp() {
  const [on, setOn] = useState(true);
  const swing = useRef(null);
  const cord = useRef(null);
  const handle = useRef(null);
  const svg = useRef(null);
  const toggle = useRef(() => {});

  toggle.current = () => setOn((v) => !v);

  useEffect(() => {
    document.documentElement.dataset.light = on ? 'on' : 'off';
  }, [on]);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cordLength = () => (window.innerWidth < 560 ? 112 : 168);

    // Bulb angle (radians) and the cord's handle, both simple springs.
    let angle = 0;
    let spin = 0;
    let rest = cordLength();
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let dragging = false;
    let clicked = false;
    let moved = 0;
    let start = null;
    let last = performance.now();
    let t = 0;
    let frame;

    const anchor = () => {
      // The cord hangs from the side of the socket, which swings with the bulb.
      const lx = 9;
      const ly = DROP + 14;
      const s = Math.sin(angle);
      const c = Math.cos(angle);
      return { x: CX + lx * c - ly * s, y: lx * s + ly * c };
    };

    {
      const a = anchor();
      pos.x = a.x;
      pos.y = a.y + rest;
    }

    const local = (e) => {
      const r = svg.current.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
    };

    const tug = () => {
      vel.y += 520;
      spin += Math.random() > 0.5 ? 0.04 : -0.04;
      toggle.current();
    };

    const draw = (a) => {
      const dx = pos.x - a.x;
      const dy = pos.y - a.y;
      const d = Math.hypot(dx, dy);
      const slack = Math.max(0, rest - d);
      const mx = (a.x + pos.x) / 2;
      const my = (a.y + pos.y) / 2 + slack * 0.7;
      cord.current.setAttribute('d', `M${a.x},${a.y} Q${mx},${my} ${pos.x},${pos.y}`);
      const tilt = (Math.atan2(dx, dy) * -180) / Math.PI;
      handle.current.setAttribute('transform', `translate(${pos.x} ${pos.y}) rotate(${tilt})`);
      swing.current.setAttribute('transform', `rotate(${(angle * 180) / Math.PI} ${CX} 0)`);
    };

    const step = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      t += dt;

      const a = anchor();
      const target = { x: a.x, y: a.y + rest };

      if (!dragging) {
        vel.x += (-70 * (pos.x - target.x) - 5 * vel.x) * dt;
        vel.y += (-70 * (pos.y - target.y) - 5 * vel.y) * dt;
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;
      }

      // The cord pulls the bulb sideways; otherwise it drifts in still air.
      const drift = still.matches ? 0 : 0.014 * Math.sin(t * 0.8) + 0.006 * Math.sin(t * 1.9);
      const pullX = (pos.x - target.x) * 0.0016;
      spin += (-9 * (angle - drift - pullX) - 1.1 * spin) * dt;
      angle += spin * dt;

      draw(a);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    const settle = setTimeout(() => document.documentElement.classList.add('settled'), 800);

    const el = handle.current;

    const down = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      dragging = true;
      clicked = false;
      moved = 0;
      start = local(e);
      el.classList.add('is-pulling');
    };

    const move = (e) => {
      if (!dragging) return;
      const p = local(e);
      moved = Math.max(moved, Math.hypot(p.x - start.x, p.y - start.y));
      const a = anchor();
      let dx = p.x - a.x;
      let dy = Math.max(8, p.y - a.y);
      const d = Math.hypot(dx, dy);
      const max = rest + STRETCH;
      if (d > max) {
        dx *= max / d;
        dy *= max / d;
      }
      vel.x = (a.x + dx - pos.x) * 30;
      vel.y = (a.y + dy - pos.y) * 30;
      pos.x = a.x + dx;
      pos.y = a.y + dy;

      const stretch = Math.hypot(dx, dy) - rest;
      if (!clicked && stretch > PULL) {
        clicked = true;
        toggle.current();
      } else if (clicked && stretch < 12) {
        clicked = false;
      }
    };

    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-pulling');
      if (moved < 4) tug();
    };

    const key = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tug();
      }
    };

    const resize = () => {
      rest = cordLength();
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', key);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const neck = DROP + 20;
  const c = DROP + 52; // centre of the glass

  return (
    <div className="lamp">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="glass-on" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#fffbe9" />
            <stop offset="45%" stopColor="#ffe0a3" />
            <stop offset="100%" stopColor="#f6b25c" />
          </radialGradient>
          <radialGradient id="glass-off" cx="40%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#fbf5ec" />
            <stop offset="100%" stopColor="#ddcbb3" />
          </radialGradient>
        </defs>

        <rect className="lamp-canopy" x={CX - 16} y={-4} width={32} height={10} rx={3} />

        {/* Drawn first so it passes behind the glass. */}
        <path ref={cord} className="lamp-cord" d="" />
        <g ref={swing}>
          <line className="lamp-wire" x1={CX} y1={4} x2={CX} y2={DROP} />
          <circle className="lamp-halo" cx={CX} cy={c} r={46} />
          <path
            className="lamp-glass"
            d={`M${CX - 7},${neck} C${CX - 7},${neck + 8} ${CX - 21},${neck + 16} ${CX - 21},${c} A21 21 0 0 0 ${CX + 21},${c} C${CX + 21},${neck + 16} ${CX + 7},${neck + 8} ${CX + 7},${neck} Z`}
          />
          <path
            className="lamp-filament"
            d={`M${CX - 4},${neck} L${CX - 4},${c - 6} Q${CX - 2},${c - 13} ${CX},${c - 6} Q${CX + 2},${c - 13} ${CX + 4},${c - 6} L${CX + 4},${neck}`}
          />
          <rect className="lamp-socket" x={CX - 9} y={DROP} width={18} height={21} rx={3} />
          <line className="lamp-thread" x1={CX - 9} y1={DROP + 8} x2={CX + 9} y2={DROP + 8} />
          <line className="lamp-thread" x1={CX - 9} y1={DROP + 13} x2={CX + 9} y2={DROP + 13} />
        </g>

        <g
          ref={handle}
          className="lamp-pull"
          tabIndex={0}
          role="switch"
          aria-checked={on}
          aria-label="Light"
        >
          <title>{on ? 'Pull to turn the light off' : 'Pull to turn the light on'}</title>
          <circle className="lamp-pull-hit" r={24} cy={10} />
          <rect className="lamp-pull-cap" x={-2.5} y={-2} width={5} height={5} rx={1.5} />
          <path
            className="lamp-pull-bead"
            d="M0,2 C6,4 7,12 6,18 C5,23 -5,23 -6,18 C-7,12 -6,4 0,2 Z"
          />
        </g>
      </svg>
    </div>
  );
}
