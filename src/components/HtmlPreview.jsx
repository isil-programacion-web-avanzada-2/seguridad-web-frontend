import { useState } from 'react';
import DOMPurify from 'dompurify';

export function HtmlPreview() {
  const [htmlUsuario, setHtmlUsuario] = useState('<p>Texto con <strong>negrita</strong></p>');

  const htmlSeguro = DOMPurify.sanitize(htmlUsuario, {
    ALLOWED_TAGS: ['p', 'strong', 'em', 'b', 'i', 'br', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: []
  });

  return (
    <section className="card">
      <h2>Vista previa HTML sanitizada</h2>
      <p>
        Este ejemplo permite algunas etiquetas de formato, pero elimina contenido no permitido.
      </p>

      <textarea
        value={htmlUsuario}
        onChange={(e) => setHtmlUsuario(e.target.value)}
      />

      <h3>HTML original escrito por el usuario</h3>
      <pre>{htmlUsuario}</pre>

      <h3>Resultado sanitizado con DOMPurify</h3>
      <div
        className="preview"
        dangerouslySetInnerHTML={{ __html: htmlSeguro }}
      />
    </section>
  );
}