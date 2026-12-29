import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { asset } from '../data/projects';
import { useLang } from '../i18n';

const START = 46;

/** Boceto y pantalla final superpuestos; el corte inclinado del logo separa uno de otra. */
export function Reveal() {
  const { t } = useLang();
  const [cut, setCut] = useState(START);
  const touched = useRef(false);

  const box = useRef<HTMLElement>(null);

  // Una sola pasada, al aparecer en pantalla, para mostrar que el corte se mueve.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let t0 = 0;
    const step = (now: number) => {
      if (touched.current) return;
      t0 ||= now;
      const p = Math.min((now - t0) / 1600, 1);
      setCut(START + Math.sin(p * Math.PI) * 34 * (1 - p * 0.4));
      if (p < 1) frame = requestAnimationFrame(step);
      else setCut(START);
    };
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      frame = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    seen.observe(box.current!);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <figure className="reveal" ref={box}>
      <div className="screen" style={{ '--cut': `${cut}%` } as CSSProperties}>
        <img src={asset('work/hero-final.webp')} width="1200" height="1240" loading="lazy"
          alt={t({ es: 'Pantalla final del panel de estadísticas de Bumeran, con fotos, colores y datos', en: 'Final screen of the Bumeran statistics dashboard, with photos, colours and data' })} />
        <img className="sketch" src={asset('work/hero-wireframe.webp')} width="1200" height="1240" loading="lazy"
          alt={t({ es: 'Boceto en blanco y negro de la misma pantalla, con recuadros y rótulos', en: 'Black and white wireframe of the same screen, with boxes and labels' })} />
        <span className="blade" aria-hidden="true" />
        <span className="grip" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <input type="range" min="0" max="100" step="1" value={Math.round(cut)}
          aria-label={t({ es: 'Comparar boceto y pantalla final', en: 'Compare wireframe and final screen' })}
          aria-valuetext={t({ es: `${Math.round(cut)} % boceto`, en: `${Math.round(cut)}% wireframe` })}
          onPointerDown={() => { touched.current = true; }}
          onKeyDown={() => { touched.current = true; }}
          onChange={(e) => { touched.current = true; setCut(Number(e.target.value)); }} />
      </div>
      <figcaption>
        <span>{t({ es: 'Boceto', en: 'Sketch' })}</span>
        <span>{t({ es: 'Arrastrá para comparar', en: 'Drag to compare' })}</span>
        <span>{t({ es: 'Navegador', en: 'Browser' })}</span>
      </figcaption>
    </figure>
  );
}
