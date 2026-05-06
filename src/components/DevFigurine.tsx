import { useEffect, useRef } from 'react';

export default function DevFigurine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<SVGEllipseElement>(null);
  const codeRef1 = useRef<SVGRectElement>(null);
  const codeRef2 = useRef<SVGRectElement>(null);
  const codeRef3 = useRef<SVGRectElement>(null);
  const handRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let frame: number;
    let t = 0;

    const animate = () => {
      t += 0.025;

      // Floating body
      el.style.transform = `translateY(${Math.sin(t) * 6}px)`;

      // Blinking eyes every ~3 seconds
      if (eyeRef.current) {
        const blink = Math.sin(t * 2) > 0.98;
        eyeRef.current.setAttribute('ry', blink ? '0.5' : '3.5');
      }

      // Typing hand movement
      if (handRef.current) {
        const handOffset = Math.sin(t * 4) * 2;
        handRef.current.setAttribute('transform', `translate(${handOffset}, 0)`);
      }

      // Code lines appearing/disappearing
      if (codeRef1.current && codeRef2.current && codeRef3.current) {
        const w1 = 20 + Math.abs(Math.sin(t * 1.5)) * 35;
        const w2 = 15 + Math.abs(Math.sin(t * 1.2 + 1)) * 45;
        const w3 = 25 + Math.abs(Math.sin(t * 1.8 + 2)) * 30;
        codeRef1.current.setAttribute('width', String(w1));
        codeRef2.current.setAttribute('width', String(w2));
        codeRef3.current.setAttribute('width', String(w3));
      }

      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[300px]">
        {/* Soft glow behind character */}
        <circle cx="200" cy="200" r="140" fill="url(#bgGlow)" opacity="0.3" />
        <defs>
          <radialGradient id="bgGlow">
            <stop offset="0%" stopColor="#c9a87c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1a1118" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Chair */}
        <ellipse cx="200" cy="310" rx="35" ry="8" fill="#2e2530" />
        <rect x="192" y="310" width="16" height="30" rx="4" fill="#241c22" />
        <ellipse cx="200" cy="342" rx="20" ry="5" fill="#1a1118" />

        {/* Desk */}
        <rect x="90" y="280" width="220" height="8" rx="4" fill="#2e2530" />
        <rect x="100" y="288" width="5" height="50" rx="2" fill="#241c22" />
        <rect x="295" y="288" width="5" height="50" rx="2" fill="#241c22" />

        {/* Laptop */}
        <rect x="145" y="245" width="110" height="35" rx="3" fill="#1a1118" stroke="#c9a87c" strokeWidth="1.2" />
        <rect x="152" y="251" width="96" height="23" rx="2" fill="#0f0f1a" />
        {/* Animated code lines */}
        <rect ref={codeRef1} x="158" y="256" width="40" height="2.5" rx="1.25" fill="#c9a87c" opacity="0.9" />
        <rect ref={codeRef2} x="158" y="261" width="55" height="2.5" rx="1.25" fill="#d4838f" opacity="0.7" />
        <rect ref={codeRef3} x="158" y="266" width="30" height="2.5" rx="1.25" fill="#e8b4b8" opacity="0.6" />
        {/* Screen glow */}
        <rect x="152" y="251" width="96" height="23" rx="2" fill="url(#screenGlow)" opacity="0.1" />
        <defs>
          <linearGradient id="screenGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c9a87c" />
            <stop offset="100%" stopColor="#d4838f" />
          </linearGradient>
        </defs>

        {/* Person - head */}
        <circle cx="200" cy="175" r="26" fill="#f5d5cb" />

        {/* Long flowing hair */}
        <path d="M174 168 Q172 140 200 135 Q228 140 226 168" fill="#3d2020" />
        <path d="M174 168 Q170 185 167 210 Q165 225 170 240" fill="#3d2020" />
        <path d="M226 168 Q230 185 233 210 Q235 225 230 240" fill="#3d2020" />
        {/* Hair highlights */}
        <path d="M178 170 Q175 185 174 200" stroke="#5a3535" strokeWidth="2" fill="none" opacity="0.4" />
        <path d="M222 170 Q225 185 226 200" stroke="#5a3535" strokeWidth="2" fill="none" opacity="0.4" />
        {/* Bangs */}
        <path d="M180 155 Q190 148 200 150 Q210 148 220 155" fill="#3d2020" />

        {/* Face */}
        {/* Eyes */}
        <ellipse cx="191" cy="177" rx="3" ry="3.5" fill="#241c22" />
        <ellipse ref={eyeRef} cx="209" cy="177" rx="3" ry="3.5" fill="#241c22" />
        {/* Eye shine */}
        <circle cx="192" cy="176" r="1" fill="white" opacity="0.6" />
        <circle cx="210" cy="176" r="1" fill="white" opacity="0.6" />
        {/* Lashes */}
        <path d="M186 174 Q191 171 196 174" stroke="#3d2020" strokeWidth="1" fill="none" />
        <path d="M204 174 Q209 171 214 174" stroke="#3d2020" strokeWidth="1" fill="none" />
        {/* Blush */}
        <circle cx="185" cy="183" r="4" fill="#e8b4b8" opacity="0.35" />
        <circle cx="215" cy="183" r="4" fill="#e8b4b8" opacity="0.35" />
        {/* Smile */}
        <path d="M195 187 Q200 192 205 187" stroke="#d4838f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Earrings */}
        <circle cx="174" cy="182" r="3.5" fill="none" stroke="#c9a87c" strokeWidth="1.2" />
        <circle cx="174" cy="185" r="1.5" fill="#c9a87c" />
        <circle cx="226" cy="182" r="3.5" fill="none" stroke="#c9a87c" strokeWidth="1.2" />
        <circle cx="226" cy="185" r="1.5" fill="#c9a87c" />

        {/* Body - elegant top */}
        <path d="M185 201 Q200 197 215 201 L220 250 L180 250 Z" fill="#c9a87c" />
        <path d="M192 201 Q200 207 208 201" stroke="#b8956a" strokeWidth="1.2" fill="none" />

        {/* Arms */}
        <path d="M180 215 Q165 235 160 252" stroke="#f5d5cb" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path ref={handRef} d="M220 215 Q235 235 240 252" stroke="#f5d5cb" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Fingers on keyboard */}
        <circle cx="160" cy="254" r="4" fill="#f5d5cb" />
        <circle cx="240" cy="254" r="4" fill="#f5d5cb" />

        {/* Floating elements with different opacities */}
        <g opacity="0.45">
          <text x="80" y="170" fill="#c9a87c" fontSize="18" fontFamily="monospace" fontStyle="italic">{'{'}</text>
          <text x="305" y="155" fill="#d4838f" fontSize="18" fontFamily="monospace">{'</>'}</text>
          <text x="70" y="225" fill="#e8b4b8" fontSize="14" fontFamily="monospace">λ</text>
          <text x="320" y="210" fill="#c9a87c" fontSize="14" fontFamily="monospace">( )</text>
          <text x="85" y="260" fill="#d4838f" fontSize="12" fontFamily="monospace">{'[]'}</text>
          <text x="310" y="250" fill="#e8b4b8" fontSize="12" fontFamily="monospace">=&gt;</text>
        </g>

        {/* Decorative sparkles */}
        <circle cx="330" cy="135" r="3" fill="#c9a87c" opacity="0.5">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="65" cy="145" r="2.5" fill="#d4838f" opacity="0.4">
          <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="325" cy="270" r="2" fill="#e8b4b8" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite" />
        </circle>

        {/* Plant */}
        <rect x="295" y="262" width="12" height="17" rx="4" fill="#2e2530" stroke="#6b8f71" strokeWidth="0.5" />
        <path d="M301 262 Q298 252 301 244" stroke="#6b8f71" strokeWidth="1.8" fill="none" />
        <path d="M301 258 Q305 248 301 242" stroke="#6b8f71" strokeWidth="1.8" fill="none" />
        <ellipse cx="299" cy="243" rx="4" ry="3" fill="#6b8f71" opacity="0.7" />
        <ellipse cx="303" cy="241" rx="3.5" ry="2.5" fill="#6b8f71" opacity="0.6" />

        {/* Coffee */}
        <rect x="95" y="265" width="13" height="14" rx="3" fill="#3d2020" stroke="#c9a87c" strokeWidth="0.6" />
        <path d="M108 268 Q113 271 108 275" stroke="#c9a87c" strokeWidth="0.7" fill="none" />
        <path d="M99 262 Q100 256 99 251" stroke="#b8a9b0" strokeWidth="0.7" fill="none" opacity="0.3">
          <animate attributeName="d" values="M99 262 Q100 256 99 251;M99 262 Q101 255 99 249;M99 262 Q100 256 99 251" dur="3s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}
