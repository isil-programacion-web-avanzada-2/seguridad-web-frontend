export function SecurityChecklist() {
  const items = [
    'HTTPS protege la comunicación en producción',
    'React escapa texto por defecto',
    'DOMPurify sanitiza HTML permitido',
    'Express valida entradas antes de guardar',
    'Helmet.js agrega encabezados HTTP de seguridad',
    'Token CSRF protege solicitudes sensibles',
    'Lighthouse ayuda a auditar buenas prácticas'
  ];

  return (
    <section className="card">
      <h2>Checklist de seguridad web</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>[OK] {item}</li>
        ))}
      </ul>
    </section>
  );
}