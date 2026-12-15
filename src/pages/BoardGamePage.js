import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTeamName } from '../utils/storage';
import './BoardGamePage.css';

// Board game: "Planet Hopper". Two identical tracks (Start + 8 steps), one per team.
// The track is a gentle wave, each step is a planet, and the last planet has a flag.

const TEAM_COLORS = { 1: '#ff2d3a', 2: '#2f7bff' }; // bright versions of --team-1 / --team-2
const STEPS = 9; // start + 8
const LAST = STEPS - 1;
const PALETTE = ['#8f815c', '#52778a', '#6c6488', '#55806c', '#8a6755', '#855a6e', '#526686', '#8f8562', '#668255']; // muted so the astronauts stand out
const WAVE = [0, 58, 0, -58];
const BASE_Y = { 1: 300, 2: 660 };

const trackPoints = (team) =>
  Array.from({ length: STEPS }, (_, i) => ({ x: 150 + 154 * i, y: BASE_Y[team] + WAVE[i % 4] }));
const TRACKS = { 1: trackPoints(1), 2: trackPoints(2) };

// Catmull-Rom spline through the step centres, as an SVG path
function smoothPath(pts) {
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return d;
}

// seeded RNG so the background looks the same on every load
function rng(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function Background() {
  const { stars, rocks } = useMemo(() => {
    const r = rng(7);
    const stars = Array.from({ length: 210 }, () => ({
      x: r() * 1536, y: r() * 960, r: 0.6 + r() * 1.5, o: 0.35 + r() * 0.65,
      tw: r() < 0.45, delay: -r() * 4,
    }));
    const r2 = rng(9);
    const rocks = Array.from({ length: 150 }, () => {
      const x = r2() * 1536, y = 480 + Math.sin(x / 190) * 28 + (r2() - 0.5) * 90, s = 2 + r2() * 7;
      return { x, y, s, rot: r2() * 360, c: r2() < 0.5 ? '#6b6482' : '#8a7f9c', o: 0.45 + r2() * 0.5 };
    });
    return { stars, rocks };
  }, []);

  return (
    <g>
      <rect width="1536" height="960" fill="url(#pb-bg)" />
      <ellipse cx="1180" cy="780" rx="420" ry="220" fill="url(#pb-teal)" opacity=".25" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o}
          className={s.tw ? 'pb-twinkle' : undefined} style={s.tw ? { animationDelay: `${s.delay}s` } : undefined} />
      ))}
      <g transform="translate(110 100)">
        <circle r="100" fill="url(#pb-sun)" opacity=".5" />
        <circle r="40" fill="#ffe9a0" />
      </g>
      <g transform="translate(1420 880)"><circle r="46" fill="#6b7aa8" /><circle r="46" fill="url(#pb-shade)" /></g>
      <g transform="translate(1440 90)"><circle r="26" fill="#a98cff" /><circle r="26" fill="url(#pb-shade)" /></g>
      {rocks.map((k, i) => (
        <polygon key={i} transform={`translate(${k.x.toFixed(0)} ${k.y.toFixed(0)}) rotate(${k.rot.toFixed(0)})`}
          points={`${-k.s},0 ${-k.s / 3},${-k.s} ${k.s},${-k.s / 3} ${k.s / 2},${k.s}`} fill={k.c} opacity={k.o} />
      ))}
    </g>
  );
}

function Planet({ i, rad, ringed }) {
  const col = PALETTE[i];
  return (
    <g>
      {ringed && <ellipse rx={rad * 1.55} ry={rad * 0.32} fill="none" stroke={col} strokeWidth="7" strokeOpacity=".55" transform="rotate(-18)" />}
      <circle r={rad} fill={col} />
      {i % 3 === 0 && (<><ellipse cy="-8" rx={rad * 0.9} ry="5" opacity=".13" /><ellipse cy="12" rx={rad * 0.8} ry="6" opacity=".13" /></>)}
      {i % 3 === 2 && (<><circle cx="-12" cy="8" r="8" opacity=".15" /><circle cx="14" cy="-10" r="5" opacity=".15" /></>)}
      <circle r={rad} fill="url(#pb-shade)" />
      {ringed && <path d={`M${-rad * 1.55} 0 A${rad * 1.55} ${rad * 0.32} 0 0 0 ${rad * 1.55} 0`} fill="none" stroke={col} strokeWidth="7" strokeOpacity=".9" transform="rotate(-18)" />}
    </g>
  );
}

function CheckeredFlag({ x, y, scale }) {
  const cols = 8, rows = 5, c = 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2.5" y="-118" width="5" height="118" rx="2.5" fill="#cdd6e8" />
      <circle cy="-120" r="5" fill="#ffd34d" />
      {Array.from({ length: cols }, (_, i) => {
        const amp = (0.6 + i * 0.55).toFixed(2);
        return (
          <g key={i}>
            {Array.from({ length: rows }, (_, j) => (
              <rect key={j} x={2.5 + i * c} y={-114 + j * c} width={c + 0.6} height={c + 0.6} fill={(i + j) % 2 ? '#0b0f1a' : '#fff'} />
            ))}
            <animateTransform attributeName="transform" type="translate" values={`0 -${amp};0 ${amp};0 -${amp}`}
              dur="1.1s" begin={`${(-i * 0.14).toFixed(2)}s`} repeatCount="indefinite" />
          </g>
        );
      })}
    </g>
  );
}

function Step({ i, team }) {
  const p = TRACKS[team][i];
  const color = TEAM_COLORS[team];
  const isStart = i === 0, isEnd = i === LAST;
  return (
    <g transform={`translate(${p.x} ${p.y})`}>
      {isStart && (
        <>
          <circle r="70" fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 8" className="pb-spin" />
          <Planet i={i} rad={48} />
          <rect x="-34" y="26" width="68" height="22" rx="11" fill="#05010f" fillOpacity=".8" stroke={color} strokeWidth="2" />
          <text y="41" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2" fill="#fff">START</text>
        </>
      )}
      {!isStart && !isEnd && (
        <>
          <circle r="64" fill={color} opacity=".1" />
          <Planet i={i} rad={42} ringed={i % 3 === 1} />
        </>
      )}
      {isEnd && (
        <>
          <circle r="74" fill="none" stroke="#ffd34d" strokeWidth="3" strokeOpacity=".8" className="pb-pulse" />
          <circle r="86" fill="#ffd34d" opacity=".08" />
          <Planet i={i} rad={50} />
          <CheckeredFlag x={30} y={-22} scale={1.05} />
        </>
      )}
    </g>
  );
}

const SUIT_DARK = { 1: '#9c1219', 2: '#1442b0' };

// Bright team-coloured suit so it stands out against the planets
function Astronaut({ team, color }) {
  const dark = SUIT_DARK[team];
  return (
    <g transform="scale(1.3)">
      <ellipse cy="4" rx="22" ry="6" fill="#000" opacity=".45" />
      <rect x="-24" y="-46" width="11" height="26" rx="4" fill={dark} />
      <rect x="-12" y="-18" width="10" height="18" rx="4" fill={color} /><rect x="2" y="-18" width="10" height="18" rx="4" fill={color} />
      <rect x="-12" y="-7" width="10" height="7" rx="3" fill={dark} /><rect x="2" y="-7" width="10" height="7" rx="3" fill={dark} />
      <rect x="-17" y="-46" width="34" height="32" rx="11" fill={color} />
      <rect x="-8" y="-38" width="16" height="11" rx="3" fill="#fff" fillOpacity=".92" />
      <rect x="-27" y="-44" width="10" height="23" rx="5" fill={color} stroke={dark} strokeWidth="1.5" /><rect x="17" y="-44" width="10" height="23" rx="5" fill={color} stroke={dark} strokeWidth="1.5" />
      <circle cy="-62" r="19" fill={color} stroke={dark} strokeWidth="2.5" />
      <ellipse cy="-62" rx="13" ry="11" fill="#0b1433" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" />
      <ellipse cx="-5" cy="-66" rx="5" ry="3" fill="#fff" opacity=".6" />
      <line x1="10" y1="-78" x2="16" y2="-90" stroke="#fff" strokeWidth="2.5" />
      <circle cx="16" cy="-91" r="3.5" fill="#fff" className="pb-pulse" />
    </g>
  );
}

function Marker({ team, pos, hops }) {
  const p = TRACKS[team][pos];
  const color = TEAM_COLORS[team];
  return (
    <g className={`pb-marker ${pos === LAST ? 'pb-win' : ''}`} style={{ transform: `translate(${p.x}px, ${p.y + 8}px)` }}>
      {/* key changes on every move, which restarts the hop animation */}
      <g key={hops} className={hops ? 'pb-hop' : undefined}>
        <g className="pb-bob" style={{ animationDelay: team === 1 ? '0s' : '-1.1s' }}>
          <Astronaut team={team} color={color} />
        </g>
      </g>
    </g>
  );
}

function BoardGamePage() {
  const [positions, setPositions] = useState({ 1: 0, 2: 0 });
  const [hops, setHops] = useState({ 1: 0, 2: 0 });
  const names = { 1: getTeamName(1), 2: getTeamName(2) };

  const move = (team, delta) => {
    const next = Math.max(0, Math.min(LAST, positions[team] + delta));
    if (next === positions[team]) return;
    setPositions((p) => ({ ...p, [team]: next }));
    setHops((h) => ({ ...h, [team]: h[team] + 1 }));
  };
  const reset = () => { setPositions({ 1: 0, 2: 0 }); setHops({ 1: 0, 2: 0 }); };

  // Keyboard shortcuts: Right/Left = Red forward/back, Up/Down = Blue forward/back
  useEffect(() => {
    const keys = {
      ArrowRight: [1, 1], ArrowLeft: [1, -1],
      ArrowUp: [2, 1], ArrowDown: [2, -1],
    };
    const onKeyDown = (e) => {
      const action = keys[e.key];
      if (!action || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); // keep the page from scrolling
      move(action[0], action[1]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const winners = [1, 2].filter((t) => positions[t] === LAST);

  return (
    <div className="pb-page">
      <div className="pb-topbar">
        <Link to="/" className="pb-back">← Menu</Link>
        <div className="pb-controls">
          {[1, 2].map((t) => (
            <div key={t} className="pb-team" style={{ '--tc': TEAM_COLORS[t] }}>
              <span className="pb-dot" />
              <span className="pb-team-name" title={names[t]}>{names[t]}</span>
              <button onClick={() => move(t, -1)} disabled={positions[t] === 0} aria-label={`Move ${names[t]} back`}>−</button>
              <span className="pb-step-count">{positions[t]}/{LAST}</span>
              <button onClick={() => move(t, 1)} disabled={positions[t] === LAST} aria-label={`Move ${names[t]} forward`}>+</button>
            </div>
          ))}
          <button className="pb-reset" onClick={reset}>Reset</button>
        </div>
      </div>

      <div className="pb-stage">
        <svg viewBox="0 0 1536 960" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Planet Hopper board">
          <defs>
            <radialGradient id="pb-bg" cx=".5" cy=".5" r=".8"><stop offset="0" stopColor="#150a33" /><stop offset="1" stopColor="#04010d" /></radialGradient>
            <radialGradient id="pb-teal"><stop offset="0" stopColor="#3dd4ff" stopOpacity=".3" /><stop offset="1" stopColor="#3dd4ff" stopOpacity="0" /></radialGradient>
            <radialGradient id="pb-sun"><stop offset="0" stopColor="#fff6c8" /><stop offset=".35" stopColor="#ffc83d" /><stop offset=".7" stopColor="#ff7a1a" stopOpacity=".5" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
            <radialGradient id="pb-shade" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".65" /></radialGradient>
          </defs>
          <Background />
          {[1, 2].map((t) => {
            const d = smoothPath(TRACKS[t]);
            return (
              <g key={t}>
                <path d={d} fill="none" stroke={TEAM_COLORS[t]} strokeWidth="16" strokeOpacity=".12" strokeLinecap="round" />
                <path d={d} fill="none" stroke={TEAM_COLORS[t]} strokeWidth="4" strokeOpacity=".8" strokeDasharray="3 14" strokeLinecap="round" className="pb-flow" />
              </g>
            );
          })}
          {[1, 2].map((t) => Array.from({ length: STEPS }, (_, i) => <Step key={`${t}-${i}`} i={i} team={t} />))}
          {[1, 2].map((t) => <Marker key={t} team={t} pos={positions[t]} hops={hops[t]} />)}
        </svg>
        <div className="pb-hint" aria-hidden="true">
          <span style={{ color: TEAM_COLORS[1] }}>← →</span> Red &nbsp;·&nbsp; <span style={{ color: TEAM_COLORS[2] }}>↑ ↓</span> Blue
        </div>
        {winners.length > 0 && (
          <div className="pb-toast" style={{ '--tc': TEAM_COLORS[winners[0]] }}>
            {winners.map((t) => names[t]).join(' & ')} reached the end!
          </div>
        )}
      </div>
    </div>
  );
}

export default BoardGamePage;
