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
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus(t({ es: 'Email copiado.', en: 'Email copied.' }));
    } catch {
      setStatus(t({ es: `No se pudo copiar. El email es ${contact.email}`, en: `Could not copy. The email is ${contact.email}` }));
    }
  };

  const list = new Intl.ListFormat(lang, { type: 'conjunction' }).format(needs.filter((_, i) => picked.includes(i)).map((n) => {
    const s = t(n);
    return s.startsWith('UX') ? s : s[0].toLowerCase() + s.slice(1);
  }));
  const message = [
    list ? t({ es: `Hola, necesito ${list}.`, en: `Hi, I need ${list}.` }) : t({ es: 'Hola, quiero hacer una consulta.', en: 'Hi, I have a question.' }),
    note.trim(),
  ].filter(Boolean).join('\n\n');

  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(t({ es: 'Consulta desde la web', en: 'Enquiry from the website' }))}&body=${encodeURIComponent(message)}`;

  return (
    <section className="contact" id="contacto" aria-labelledby="h-contacto">
      <div className="wrap">
        <div>
          <p className="eyebrow">{t({ es: 'Contacto', en: 'Contact' })}</p>
          <h2 id="h-contacto">{t({ es: '¿Creamos algo juntos?', en: 'Shall we make something together?' })}</h2>
          <p className="lead">{t({ es: 'Elegí qué necesitás y sumá un par de líneas. El mensaje se arma solo y se abre en tu correo, listo para enviar.', en: 'Pick what you need and add a couple of lines. The message writes itself and opens in your email app, ready to send.' })}</p>
          <dl>
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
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
            <a className="btn" href={mail}>{t({ es: 'Escribir el email', en: 'Write the email' })}<Icon /></a>
            <button type="button" className="btn line" onClick={copy}>{t({ es: 'Copiar dirección', en: 'Copy address' })}</button>
          </div>
          <p className="status" role="status">{status}</p>
        </div>
      </div>
    </section>
  );
}
