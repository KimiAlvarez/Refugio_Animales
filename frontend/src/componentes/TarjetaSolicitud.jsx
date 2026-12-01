export default function TarjetaSolicitud({
  solicitud,
  actualizar,
  procesando,
}) {
  let claseEstado = "text-bg-warning";
  if (solicitud.estado_solicitud === "Aprobada") {
    claseEstado = "text-bg-success";
  } else if (solicitud.estado_solicitud === "Rechazada") {
    claseEstado = "text-bg-secondary";
  }

  let nombreMascota = `Mascota #${solicitud.id_mascota}`;
  if (solicitud.mascotas && solicitud.mascotas.nombre) {
    nombreMascota = solicitud.mascotas.nombre;
  }

  return (
    <article className="list-group-item request-item rounded-3 p-3 p-md-4 shadow-sm">
      <div className="d-flex flex-wrap justify-content-between gap-3">
        <div>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <h2 className="h6 fw-semibold mb-0">{solicitud.nombre_solicitante}</h2>
            <span className={`badge rounded-pill ${claseEstado}`}>
              {solicitud.estado_solicitud}
            </span>
          </div>
          <p className="small mb-2 mt-3">
            Solicitud para{" "}
            <strong>
              {nombreMascota}
            </strong>
          </p>
          <p className="small text-secondary mb-0">
            {solicitud.correo} · {solicitud.telefono}
          </p>
        </div>
        {solicitud.estado_solicitud === "Pendiente" && (
          <div className="pet-actions">
            <button
              type="button"
              className="btn btn-primary"
              aria-label={`Aprobar solicitud de ${solicitud.nombre_solicitante} para ${nombreMascota}`}
              disabled={procesando}
              onClick={() => actualizar(solicitud.id_solicitud, "Aprobada")}
            >
              Aprobar
            </button>
            <button
              type="button"
              className="btn btn-outline-danger"
              aria-label={`Rechazar solicitud de ${solicitud.nombre_solicitante} para ${nombreMascota}`}
              disabled={procesando}
              onClick={() => actualizar(solicitud.id_solicitud, "Rechazada")}
            >
              Rechazar
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
