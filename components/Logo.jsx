export function Mark({ size = 40, light = true }) {
  const bg = light ? '#ffffff' : '#0a2540';
  const bar = light ? '#0a2540' : '#ffffff';
  const up = light ? '#2f9be0' : '#8fd3ff';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill={bg} />
      <rect x="15" y="14" width="9" height="36" rx="3" fill={bar} />
      <path d="M23 35 L45 14" stroke={up} strokeWidth="9" strokeLinecap="round" />
      <path d="M23 30 L46 50" stroke="#ff5c8a" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <b>kaverix</b>
      <span>tech</span>
    </span>
  );
}
