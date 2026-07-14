const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function obtenerTokenCsrf() {
  const respuesta = await fetch(`${API_URL}/api/csrf-token`, {
    credentials: 'include'
  });

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener el token CSRF');
  }

  return respuesta.json();
}

export async function listarComentarios() {
  const respuesta = await fetch(`${API_URL}/api/comments`, {
    credentials: 'include'
  });

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los comentarios');
  }

  return respuesta.json();
}

export async function guardarComentario(datos, tokenCsrf) {
  const respuesta = await fetch(`${API_URL}/api/comments`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': tokenCsrf
    },
    body: JSON.stringify(datos)
  });

  const cuerpo = await respuesta.json();

  if (!respuesta.ok) {
    throw cuerpo;
  }

  return cuerpo;
}