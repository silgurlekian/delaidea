const rings = Array.from({ length: 22 }, (_, layer) => {
  const scale = 0.13 + layer * 0.043;
  const points = Array.from({ length: 180 }, (_, i) => {
    const a = (i / 180) * Math.PI * 2;
    const r = (139 + 36 * Math.sin(3 * a + 0.34 + layer * 0.025) + 20 * Math.cos(2 * a - 0.5) + 10 * Math.sin(4 * a + 0.6)) * scale;
    return `${(234 + r * Math.cos(a) * 1.06 - layer * 0.6).toFixed(1)},${(179 + r * Math.sin(a) * 0.85 + layer * 0.35).toFixed(1)}`;
  });
  return `M${points.join('L')}Z`;
});

/** Dibujo de curvas de nivel de la portada (diseño de Figma Make). */
export function Contours() {
  return (
    <svg viewBox="0 0 460 370" aria-hidden="true" fill="none">
      <defs>
        <pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse">
          <path d="M23 0H0V23" stroke="#315944" strokeOpacity=".16" />
        </pattern>
      </defs>
      <rect x="23" y="23" width="414" height="322" fill="url(#grid)" />
      <path d="M23 35V23h12m390 0h12v12m0 298v12h-12m-390 0H23v-12" stroke="#668571" />
      <g stroke="#3a7055">{rings.map((d, i) => <path key={i} d={d} opacity={(0.48 + i * 0.016).toFixed(3)} />)}</g>
      <g stroke="#255941"><path d="M64 270v16m-8-8h16m321-206v16m-8-8h16" /><circle cx="234" cy="179" r="3" /></g>
    </svg>
  );
}
