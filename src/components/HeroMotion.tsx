import { useState, type CSSProperties } from 'react';

const elements = [
  { x: 300, y: 57, dx: -102, dy: 60, driftX: 78, driftY: -30, color: '#ffae68', size: 14 },
  { x: 435, y: 135, dx: 80, dy: 55, driftX: -65, driftY: -78, color: '#8ca8d5', size: 12 },
  { x: 435, y: 291, dx: -78, dy: -80, driftX: 78, driftY: 49, color: '#e99579', size: 15 },
  { x: 300, y: 369, dx: 95, dy: -68, driftX: -55, driftY: 57, color: '#f7c79c', size: 11 },
  { x: 165, y: 291, dx: -62, dy: -38, driftX: 85, driftY: 61, color: '#9eb8d8', size: 14 },
  { x: 165, y: 135, dx: 100, dy: 70, driftX: -74, driftY: -43, color: '#f47749', size: 12 },
];

export function HeroMotion() {
  const [play, setPlay] = useState(0);
  return <div className="hero-motion-wrap">
    <div className="hero-motion" key={play}>
      <svg className="hero-motion-scene" viewBox="0 0 600 470" role="img" aria-label="Des formes se dispersent, puis un halo les rassemble autour du logo Eveyens.">
        <defs>
          <linearGradient id="hero-halo-gradient" x1="100" y1="45" x2="500" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#ffbc79"/><stop offset=".46" stopColor="#f47540"/><stop offset="1" stopColor="#e89373"/></linearGradient>
          <radialGradient id="hero-halo-light"><stop stopColor="#ff9050" stopOpacity=".2"/><stop offset=".55" stopColor="#ff9050" stopOpacity=".06"/><stop offset="1" stopColor="#ff9050" stopOpacity="0"/></radialGradient>
        </defs>
        <circle className="hero-motion-aura" cx="300" cy="213" r="210" fill="url(#hero-halo-light)"/>
        <g className="hero-motion-connections" fill="none" stroke="url(#hero-halo-gradient)" aria-hidden="true">
          <path d="M165 135 A156 156 0 0 1 300 57"/>
          <path d="M300 57 A156 156 0 0 1 435 135"/>
          <path d="M435 135 A156 156 0 0 1 435 291"/>
          <path d="M435 291 A156 156 0 0 1 300 369"/>
          <path d="M300 369 A156 156 0 0 1 165 291"/>
          <path d="M165 291 A156 156 0 0 1 165 135"/>
        </g>
        <g className="hero-motion-ring" fill="none" stroke="url(#hero-halo-gradient)">
          <circle className="hero-motion-ring-outer" cx="300" cy="213" r="178" strokeWidth="1" opacity=".28"/>
          <circle className="hero-motion-ring-main" cx="300" cy="213" r="156" strokeWidth="1.8" opacity=".85"/>
          <circle className="hero-motion-ring-inner" cx="300" cy="213" r="145" strokeWidth=".7" opacity=".28"/>
        </g>
        {elements.map((element, index) => <g className="hero-motion-node" key={index} style={{ '--start-x': `${element.dx}px`, '--start-y': `${element.dy}px`, '--drift-x': `${element.driftX}px`, '--drift-y': `${element.driftY}px`, '--node-delay': `${index * 90}ms` } as CSSProperties}>
          <circle cx={element.x} cy={element.y} r={element.size + 6} fill={element.color} opacity=".1"/>
          <circle cx={element.x} cy={element.y} r={element.size} fill={element.color}/>
          <circle cx={element.x - element.size * .3} cy={element.y - element.size * .32} r={element.size * .24} fill="#fff" opacity=".45"/>
        </g>)}
        <image className="hero-motion-brand" href="/image/logo-eveyens.webp" x="85" y="-2" width="430" height="430"/>
      </svg>
      <p className="hero-motion-phrase">Faisons de votre collectif <strong>une force.</strong></p>
    </div>
    <button className="hero-motion-replay" type="button" aria-label="Rejouer l’animation du logo Eveyens" onClick={() => setPlay(value => value + 1)} />
  </div>;
}
