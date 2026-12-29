import { useState } from 'react';
import { contact } from '../data/contact';
import { useLang, type Text } from '../i18n';
import { Icon } from './Icon';

const needs: Text[] = [
  { es: 'Un sitio web', en: 'A website' },
  { es: 'Una tienda online', en: 'An online shop' },
  { es: 'Diseño UX/UI', en: 'UX/UI design' },
  { es: 'Identidad de marca', en: 'Branding' },
];

export function Contact() {
  const { t, lang } = useLang();
  const [picked, setPicked] = useState<number[]>([]);
  const [note, setNote] = useState('');

  const list = new Intl.ListFormat(lang, { type: 'conjunction' }).format(needs.filter((_, i) => picked.includes(i)).map((n) => {
    const s = t(n);
    return s.startsWith('UX') ? s : s[0].toLowerCase() + s.slice(1);
  }));
  const message = [
    list ? t({ es: `Hola, necesito ${list}.`, en: `Hi, I need ${list}.` }) : t({ es: 'Hola, quiero hacer una consulta.', en: 'Hi, I have a question.' }),
    note.trim(),
  ].filter(Boolean).join('\n\n');

  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(t({ es: 'Consulta desde la web', en: 'Enquiry from the website' }))}&body=${encodeURIComponent(message)}`;

  return (
    <section className="contact" id="contacto">
      <div className="wrap">
        <div>
          <p className="eyebrow">{t({ es: 'Contacto', en: 'Contact' })}</p>
          <h2>{t({ es: '¿Creamos algo juntos?', en: 'Shall we make something together?' })}</h2>
          <p className="lead">{t({ es: 'Elegí qué necesitás y sumá un par de líneas. El mensaje se arma solo y lo mandás por donde te quede cómodo.', en: 'Pick what you need and add a couple of lines. The message writes itself and you send it however suits you.' })}</p>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            <dt>WhatsApp</dt><dd><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">{contact.phone}</a></dd>
            <dt>{t({ es: 'Dónde estoy', en: 'Based in' })}</dt><dd>Buenos Aires, Argentina</dd>
          </dl>
        </div>
        <div className="composer">
          <fieldset>
            <legend>{t({ es: 'Necesito', en: 'I need' })}</legend>
            {needs.map((n, i) => (
              <label key={n.es} className="chip">
                <input type="checkbox" checked={picked.includes(i)} onChange={() => setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])} />
                <span>{t(n)}</span>
              </label>
            ))}
          </fieldset>
          <label htmlFor="nota">{t({ es: 'Sobre el proyecto (opcional)', en: 'About the project (optional)' })}</label>
          <textarea id="nota" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="actions">
            <a className="btn" href={wa} target="_blank" rel="noreferrer">{t({ es: 'Seguir en WhatsApp', en: 'Continue in WhatsApp' })}<Icon /></a>
            <a className="btn ghost" href={mail}>{t({ es: 'Seguir por email', en: 'Continue by email' })}<Icon /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
