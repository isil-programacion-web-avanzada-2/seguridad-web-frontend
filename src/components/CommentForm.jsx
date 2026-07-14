import { useEffect, useState } from 'react';
import { guardarComentario, listarComentarios, obtenerTokenCsrf } from '../services/api';

export function CommentForm() {
  const [tokenCsrf, setTokenCsrf] = useState('');
  const [nombre, setNombre] = useState('');
  const [comentario, setComentario] = useState('');
  const [comentarios, setComentarios] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [errores, setErrores] = useState([]);

  async function cargarDatosIniciales() {
    const token = await obtenerTokenCsrf();
    setTokenCsrf(token.csrfToken);

    const lista = await listarComentarios();
    setComentarios(lista.comentarios);
  }

  useEffect(() => {
    cargarDatosIniciales().catch(() => {
      setMensaje('No se pudo conectar con el backend.');
    });
  }, []);

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setMensaje('');
    setErrores([]);

    try {
      const respuesta = await guardarComentario({ nombre, comentario }, tokenCsrf);
      setMensaje(respuesta.mensaje);
      setNombre('');
      setComentario('');

      const lista = await listarComentarios();
      setComentarios(lista.comentarios);
    } catch (error) {
      setMensaje(error.mensaje || error.error || 'Error al guardar comentario.');
      setErrores(error.errores || []);
    }
  }

  return (
    <section className="card">
      <h2>Formulario seguro</h2>
      <p>Este formulario envía datos al backend con validación y token CSRF.</p>

      <form onSubmit={manejarEnvio}>
        <label>
          Nombre
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ejemplo: Ana Torres"
          />
        </label>

        <label>
          Comentario
          <textarea
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Escribe un comentario de al menos 5 caracteres"
          />
        </label>

        <button type="submit">Guardar comentario</button>
      </form>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      {errores.length > 0 && (
        <ul className="errores">
          {errores.map((error, index) => (
            <li key={index}>{error.msg}</li>
          ))}
        </ul>
      )}

      <h3>Comentarios guardados</h3>
      {comentarios.length === 0 ? (
        <p>Aún no hay comentarios.</p>
      ) : (
        <ul>
          {comentarios.map((item) => (
            <li key={item.id}>
              <strong>{item.nombre}</strong>: {item.comentario}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}