import { useState } from "react";
import Cargando from "../componentes/Cargando.jsx";
import MensajeEstado from "../componentes/MensajeEstado.jsx";
import TarjetaSolicitud from "../componentes/TarjetaSolicitud.jsx";
import { useSolicitudes } from "../hooks/useSolicitudes.js";
import { api } from "../servicios/api.js";

export default function GestionSolicitudes() {
  const { solicitudes, cargando, error, recargar } = useSolicitudes();
  const [procesando, setProcesando] = useState(0);
  const [aviso, setAviso] = useState("");
  async function actualizar(id, estado) {
    setProcesando(id);
    setAviso("");
    try {
      await api.actualizarSolicitud(id, estado);
      setAviso(`Solicitud ${estado.toLowerCase()} correctamente.`);
      await recargar();
    } catch (err) {
      setAviso(err.message);
    } finally {
      setProcesando(0);
    }
  }
  const pendientes = solicitudes.filter(
    (item) => item.estado_solicitud === "Pendiente",
  ).length;

  let textoPendientes = `${pendientes} solicitudes pendientes.`;
  if (pendientes === 1) {
    textoPendientes = "1 solicitud pendiente.";
  }

  let contenido;
  if (cargando) {
    contenido = <Cargando texto="Cargando solicitudes…" />;
  } else if (error) {
    contenido = (
      <div
        className="alert alert-danger d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2"
        role="alert"
      >
        <span>{error}</span>
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={recargar}
        >
          Reintentar
        </button>
      </div>
    );
  } else if (solicitudes.length > 0) {
    contenido = (
      <div className="list-group">
        {solicitudes.map((solicitud) => (
          <TarjetaSolicitud
            key={solicitud.id_solicitud}
            solicitud={solicitud}
            actualizar={actualizar}
            procesando={procesando === solicitud.id_solicitud}
          />
        ))}
      </div>
    );
  } else {
    contenido = (
      <div className="alert alert-secondary" role="status">
        Aún no hay solicitudes.
      </div>
    );
  }

  return (
    <section className="container py-4 py-lg-5">
      <div className="staff-hero bg-body-tertiary border rounded-4 p-4 p-md-5 mb-4 mb-lg-5">
        <span className="badge rounded-pill text-bg-primary mb-3">
          Administración del refugio
        </span>
        <h1 className="display-6 fw-bold mb-2">Solicitudes de adopción</h1>
        <p className="lead text-secondary mb-0">
          {textoPendientes}
        </p>
      </div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
        <h2 className="h4 fw-semibold mb-0">Solicitudes recibidas</h2>
        <button
          type="button"
          className="btn btn-outline-primary rounded-3"
          onClick={recargar}
          disabled={cargando}
          aria-label="Actualizar lista de solicitudes"
        >
          {cargando ? "Actualizando…" : "Actualizar solicitudes"}
        </button>
      </div>
      {aviso && (
        <MensajeEstado
          tipo={aviso.includes("correctamente") ? "success" : "error"}
        >
          {aviso}
        </MensajeEstado>
      )}
      <div className="requests-list">{contenido}</div>
    </section>
  );
}
