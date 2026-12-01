const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

async function solicitar(ruta, opciones = {}) {
  let respuesta;
  const esFormulario =
    typeof FormData !== "undefined" && opciones.body instanceof FormData;
  const encabezados = {};

  if (opciones.body && !esFormulario) {
    encabezados["Content-Type"] = "application/json";
  }
  if (opciones.headers) {
    for (const [nombre, valor] of Object.entries(opciones.headers)) {
      encabezados[nombre] = valor;
    }
  }

  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers: encabezados,
    });
  } catch {
    throw new Error(
      "No se pudo conectar con el servidor. Comprueba que el backend esté iniciado.",
    );
  }

  let datos = {};
  try {
    datos = await respuesta.json();
  } catch {
    datos = {};
  }

  if (!respuesta.ok) {
    throw new Error(
      datos.mensaje || "Ocurrió un error al procesar la solicitud.",
    );
  }

  return datos;
}

function registrarMascota(mascota) {
  let cuerpo = mascota;
  if (!(mascota instanceof FormData)) {
    cuerpo = JSON.stringify(mascota);
  }

  return solicitar("/mascotas", {
    method: "POST",
    body: cuerpo,
  });
}

export const api = {
  mascotas(buscar = "") {
    let ruta = "/mascotas";
    if (buscar) {
      ruta += `?buscar=${encodeURIComponent(buscar)}`;
    }
    return solicitar(ruta);
  },

  mascota(id) {
    return solicitar(`/mascotas/${encodeURIComponent(id)}`);
  },

  registrarMascota,

  actualizarImagenMascota(id, imagen_url) {
    return solicitar(`/mascotas/${encodeURIComponent(id)}/imagen`, {
      method: "PATCH",
      body: JSON.stringify({ imagen_url }),
    });
  },

  solicitudes() {
    return solicitar("/solicitudes");
  },

  crearSolicitud(solicitud) {
    return solicitar("/solicitudes", {
      method: "POST",
      body: JSON.stringify(solicitud),
    });
  },

  actualizarSolicitud(id, estado) {
    return solicitar(`/solicitudes/${encodeURIComponent(id)}/estado`, {
      method: "PATCH",
      body: JSON.stringify({ estado_solicitud: estado }),
    });
  },
};
