import { asset, logos } from '../data/projects';

export function Logos() {
  return (
    <ul className="logos">
      {logos.map((l) => (
        <li key={l.file}><img src={asset(`work/${l.file}.webp`)} alt={l.name} loading="lazy" /></li>
      ))}
    </ul>
  );
}
