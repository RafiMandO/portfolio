// Every sticker is drawn here in a 100 x 100 box. The white cut edge is added by Sticker.jsx.
const K = '#140a2b' // ink
const line = { fill: 'none', stroke: K, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const Word = ({ children, x = 50, y = 62, size = 34, fill = K, ...rest }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontWeight="900" fontFamily="'Archivo Variable', Arial, sans-serif" {...rest}>{children}</text>
)
const Eyes = ({ x = 50, y = 50, gap = 9, r = 3.4 }) => (
  <>
    <circle cx={x - gap} cy={y} r={r} fill={K} />
    <circle cx={x + gap} cy={y} r={r} fill={K} />
  </>
)

export const art = {
  python: (
    <>
      <path d="M22 80H66a13 13 0 0 0 0-26H36a13 13 0 0 1 0-26H54" fill="none" stroke="#ffd23f" strokeWidth="19" strokeLinecap="round" />
      <path d="M50 54H36a13 13 0 0 1 0-26H54" fill="none" stroke="#3b82f6" strokeWidth="19" strokeLinecap="round" />
      <ellipse cx="64" cy="27" rx="19" ry="15" fill="#3b82f6" />
      <circle cx="66" cy="22" r="5" fill="#fff" /><circle cx="67.500" cy="22" r="2.600" fill={K} />
      <path d="M82 30h9l4-4M91 30l4 4" fill="none" stroke="#ff4d6d" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  csharp: (
    <>
      <path d="M50 8 88 29v42L50 92 12 71V29z" fill="#8b3ff0" />
      <path d="M50 8 88 29v42z" fill="#a865ff" />
      <Word y={63} size={37} fill="#fff">C#</Word>
    </>
  ),
  cpp: (
    <>
      <circle cx="50" cy="50" r="40" fill="#1d6fe0" />
      <path d="M50 10a40 40 0 0 1 28 68z" fill="#3f8ff5" />
      <Word x={31} y={63} size={38} fill="#fff">C</Word>
      <path d="M54 42v16M46 50h16M74 42v16M66 50h16" stroke="#ffd23f" strokeWidth="5.500" />
    </>
  ),
  java: (
    <>
      <path d="M36 32c-8-8 8-12 0-22M54 32c-8-8 8-12 0-22" fill="none" stroke="#ff7a3d" strokeWidth="6" strokeLinecap="round" />
      <path d="M68 50h9a10 10 0 0 1 0 22h-9" fill="none" stroke="#e23b3b" strokeWidth="7" />
      <path d="M18 42h54v26a20 20 0 0 1-20 20H38a20 20 0 0 1-20-20z" fill="#e23b3b" />
      <path d="M18 42h54v9H18z" fill="#ffb59b" />
      <Eyes x={45} y={66} /><path d="M39 74q6 6 12 0" {...line} strokeWidth="3.500" />
    </>
  ),
  html: (
    <>
      <path d="M14 10h72l-7 68-29 13-29-13z" fill="#f2552c" />
      <path d="M50 10h36l-7 68-29 13z" fill="#ff7b4a" />
      <path d="M38 36 25 49l13 13M62 36l13 13-13 13M55 31 45 67" fill="none" stroke="#fff" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  css: (
    <>
      <path d="M12 16h60v24H12z" fill="#2aa7ff" />
      <path d="M12 16h60v9H12z" fill="#7fd0ff" />
      <path d="M72 28h15v22H52v12" fill="none" stroke="#cfd3e6" strokeWidth="6" />
      <path d="M44 61h16v31H44z" fill="#ffd23f" />
      <path d="M18 40v16a5 5 0 0 0 10 0V40z" fill="#2aa7ff" />
    </>
  ),
  js: (
    <>
      <rect x="12" y="12" width="76" height="76" rx="10" fill="#ffd92e" />
      <path d="M12 60 88 34v44a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10z" fill="#ffc400" />
      <Word x={56} y={78} size={42}>JS</Word>
    </>
  ),
  json: (
    <>
      <path d="M30 16c-14 0-10 12-10 20s-3 12-11 14c8 2 11 6 11 14s-4 20 10 20M70 16c14 0 10 12 10 20s3 12 11 14c-8 2-11 6-11 14s4 20-10 20" fill="none" stroke="#2fd08a" strokeWidth="11" strokeLinecap="round" />
      <rect x="28" y="30" width="44" height="40" rx="18" fill="#c9ffe6" />
      <Eyes y={47} /><path d="M42 56q8 8 16 0" {...line} strokeWidth="4" />
    </>
  ),
  php: (
    <>
      <path d="M26 60h12v26H26zM62 60h12v26H62z" fill="#6f7ad6" />
      <ellipse cx="52" cy="52" rx="35" ry="25" fill="#8f9bf2" />
      <path d="M24 46c-14 2-14 20-10 30 2 5 8 4 8-1" fill="none" stroke="#8f9bf2" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="40" cy="47" rx="12" ry="16" fill="#6f7ad6" />
      <circle cx="24" cy="44" r="3.400" fill={K} />
      <Word x={67} y={59} size={17} fill="#fff">php</Word>
    </>
  ),
  mysql: (
    <>
      <path d="M8 62C16 30 48 14 78 30c6 3 11 9 14 15-8-1-14 0-19 3-4 16-20 26-34 26 4-5 6-9 6-14-14-3-26 0-37 2z" fill="#19a5b8" />
      <path d="M40 24c2-9 9-14 17-15-1 7 0 11 3 15z" fill="#0f8292" />
      <path d="M10 60C4 60 2 70 5 78c4-3 9-5 14-5-1-5-4-10-9-13z" fill="#0f8292" />
      <path d="M45 60c16 0 25-5 28-12 5-3 11-4 19-3-8-8-24-4-47 15z" fill="#d9fbff" />
      <circle cx="74" cy="37" r="3.400" fill={K} />
    </>
  ),
  sqlserver: (
    <>
      <path d="M18 24v52c0 8 14 14 32 14s32-6 32-14V24z" fill="#e0364c" />
      <path d="M60 90c13-2 22-7 22-14V24H60z" fill="#ff6175" />
      <ellipse cx="50" cy="24" rx="32" ry="13" fill="#ffb3bd" />
      <path d="M18 43c0 8 14 14 32 14s32-6 32-14" fill="none" stroke={K} strokeWidth="3.500" />
      <Eyes y={68} /><path d="M45 76q5 4 10 0" {...line} strokeWidth="3.500" />
    </>
  ),
  git: (
    <>
      <path d="M50 8c30 0 44 18 42 44S72 93 46 92 7 72 8 46 24 8 50 8z" fill="#ff5a36" />
      <path d="M40 27v46M40 40c0 10 22 4 22 18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="28" r="7.500" fill="#fff" /><circle cx="40" cy="72" r="7.500" fill="#fff" /><circle cx="62" cy="59" r="7.500" fill="#fff" />
    </>
  ),
  gitbash: (
    <>
      <rect x="6" y="18" width="88" height="64" rx="9" fill="#26233a" />
      <path d="M6 32v-5a9 9 0 0 1 9-9h70a9 9 0 0 1 9 9v5z" fill="#cfd3e6" />
      <circle cx="17" cy="25" r="3" fill="#ff5a5a" /><circle cx="27" cy="25" r="3" fill="#ffc531" /><circle cx="37" cy="25" r="3" fill="#2fd08a" />
      <path d="M19 45l11 9-11 9" fill="none" stroke="#2fd08a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 65h22" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  vscode: (
    <>
      <rect x="10" y="8" width="80" height="84" rx="13" fill="#1f8ae6" />
      <path d="M10 21A13 13 0 0 1 23 8h11v84H23a13 13 0 0 1-13-13z" fill="#0f5fb0" />
      <circle cx="22" cy="24" r="4.500" fill="#fff" /><circle cx="22" cy="40" r="4.500" fill="#7fc4ff" /><circle cx="22" cy="56" r="4.500" fill="#7fc4ff" />
      <path d="M44 28h22M52 42h28M52 56h16M44 70h12" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M76 28h4M77 56h3" stroke="#ffd23f" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  vstudio: (
    <>
      <path d="M50 50C38 30 30 26 23 26a19 24 0 0 0 0 48c7 0 15-4 27-24s20-24 27-24a19 24 0 0 1 0 48c-7 0-15-4-27-24" fill="none" stroke="#7a3cf0" strokeWidth="14" strokeLinejoin="round" />
      <path d="M50 50c12-20 20-24 27-24a19 24 0 0 1 0 48" fill="none" stroke="#c58bff" strokeWidth="14" />
    </>
  ),
  figma: (
    <>
      <path d="M50 6 76 44 64 74H36L24 44z" fill="#ff7ab8" />
      <path d="M50 6 76 44 64 74H50z" fill="#ff4d8d" />
      <path d="M50 10v32" stroke={K} strokeWidth="4" /><circle cx="50" cy="47" r="7" fill="#fff" stroke={K} strokeWidth="4" />
      <rect x="32" y="78" width="36" height="14" rx="3" fill="#8a5cf0" />
    </>
  ),
  blocks: (
    <>
      {[[50, 8, '#ff5a5a', '#c22f3c'], [29, 45, '#2fd08a', '#178e5b'], [71, 45, '#3f8ff5', '#1d5fc0']].map(([x, y, a, b]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0 20 11 0 22-20 11z" fill="#fff" opacity=".96" />
          <path d="M-20 11 0 22v23l-20-11z" fill={a} />
          <path d="M20 11 0 22v23l20-11z" fill={b} />
        </g>
      ))}
    </>
  ),
  pad: (
    <>
      <path d="M28 26h44c14 0 20 22 21 40 0 14-14 14-21 2l-4-6H32l-4 6c-7 12-21 12-21-2 1-18 7-40 21-40z" fill="#f4f2fa" />
      <path d="M36 26h28l-4 20H40z" fill="#8a5cf0" />
      <path d="M27 36v14M20 43h14" stroke={K} strokeWidth="5" strokeLinecap="round" />
      <circle cx="74" cy="37" r="3.500" fill="#2fd08a" /><circle cx="74" cy="50" r="3.500" fill="#3f8ff5" /><circle cx="67" cy="43.500" r="3.500" fill="#ff4d8d" /><circle cx="81" cy="43.500" r="3.500" fill="#ff5a5a" />
      <circle cx="40" cy="56" r="5.500" fill={K} /><circle cx="60" cy="56" r="5.500" fill={K} />
    </>
  ),
  cap: (
    <>
      <path d="M26 46v22c8 12 40 12 48 0V46z" fill="#4c1fa8" />
      <path d="M50 18 96 40 50 62 4 40z" fill="#8a5cf0" />
      <path d="M50 40 86 45v22" fill="none" stroke="#ffd23f" strokeWidth="4" /><path d="M81 65h10l2 17H79z" fill="#ffd23f" />
    </>
  ),
  rickshaw: (
    <>
      <path d="M44 52c-2-26 10-38 34-36 10 8 12 24 9 36z" fill="#e23b8a" />
      <path d="M52 50c-1-17 6-26 20-27M66 51c0-12 4-22 14-26" fill="none" stroke="#ffd23f" strokeWidth="4" />
      <path d="M42 52h46v14H48z" fill="#19a5b8" />
      <path d="M46 62 18 74M20 74 26 44M18 44h13" fill="none" stroke="#ff7a3d" strokeWidth="5" strokeLinecap="round" />
      <circle cx="20" cy="76" r="12" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="68" cy="75" r="14" fill="#fff" stroke={K} strokeWidth="5" />
      <circle cx="20" cy="76" r="3" fill={K} /><circle cx="68" cy="75" r="3" fill={K} />
    </>
  ),
  coin: (
    <>
      <circle cx="50" cy="50" r="40" fill="#f5a800" /><circle cx="47" cy="47" r="37" fill="#ffd23f" />
      <circle cx="47" cy="47" r="28" fill="none" stroke="#f5a800" strokeWidth="4" strokeDasharray="5 5" />
      <Word x={47} y={59} size={32}>Tk</Word>
    </>
  ),
  book: (
    <>
      <path d="M50 26C38 14 20 14 8 18v58c12-4 30-4 42 8 12-12 30-12 42-8V18c-12-4-30-4-42 8z" fill="#2fae7c" />
      <path d="M50 30C39 20 26 19 15 21v47c12-2 25 0 35 8zM50 30c11-10 24-11 35-9v47c-12-2-25 0-35 8z" fill="#f4fff9" />
      <path d="M50 30v46" stroke="#2fae7c" strokeWidth="4" />
      <path d="M23 34c6-1 13 1 19 4M23 47c6-1 13 1 19 4M77 34c-6-1-13 1-19 4" fill="none" stroke={K} strokeWidth="4" strokeLinecap="round" />
      <path d="M66 14h12v28l-6-6-6 6z" fill="#ff4d6d" />
    </>
  ),
  ticket: (
    <g transform="rotate(-10 50 50)">
      <path d="M6 28h88v14a8 8 0 0 0 0 16v14H6V58a8 8 0 0 0 0-16z" fill="#ff4d8d" />
      <path d="M66 28h28v14a8 8 0 0 0 0 16v14H66z" fill="#ff8fb8" />
      <path d="M66 32v38" stroke="#fff" strokeWidth="3.500" strokeDasharray="5 5" />
      <path d="m37 34 5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#ffe27a" />
    </g>
  ),
  hire: (
    <g transform="rotate(-8 50 50)">
      <rect x="4" y="26" width="92" height="48" rx="24" fill="#2fd08a" />
      <Word y={46} size={15.500}>Open to</Word><Word y={63} size={17.500}>work</Word>
      <circle cx="17" cy="50" r="4" fill={K} /><circle cx="83" cy="50" r="4" fill={K} />
    </g>
  ),
}
