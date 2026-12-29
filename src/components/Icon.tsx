const paths = {
  diagonal: 'M5 15 15 5M6 5h9v9',
  down: 'M10 3v14m-5-5 5 5 5-5',
  up: 'M10 17V3m-5 5 5-5 5 5',
  left: 'M17 10H3m5-5-5 5 5 5',
};

export function Icon({ to = 'diagonal', size = 18 }: { to?: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={paths[to]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
