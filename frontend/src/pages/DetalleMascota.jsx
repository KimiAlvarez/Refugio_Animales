import { useEffect, useState } from "react";
import { Enlace } from "../App.jsx";
import Cargando from "../componentes/Cargando.jsx";
import MensajeEstado from "../componentes/MensajeEstado.jsx";
import { api } from "../servicios/api.js";

export default function DetalleMascota({ id }) {
  const [mascota, setMascota] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let activo = true;
    api
      .mascota(id)
      .then((dato) => {
        if (activo) setMascota(dato);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      });
    return () => {
      activo = false;
    };
  }, [id]);
  if (error)
    return (
      <section className="container py-4">
        <MensajeEstado tipo="error">{error}</MensajeEstado>
        <Enlace to="/mascotas" className="btn btn-outline-primary">
          Volver al catálogo
        </Enlace>
      </section>
    );
  if (!mascota) return <Cargando texto="Cargando información de la mascota…" />;
  return (
    <section className="container py-4">
      <Enlace to="/mascotas" className="btn btn-link px-0 mb-3">
        ← Volver a las mascotas
      </Enlace>
      <div className="row g-4 align-items-start">
        <div className="col-md-6">
          {mascota.imagen_url ? (
            <img
              className="img-fluid rounded border pet-detail-image"
              src={mascota.imagen_url}
              alt={`${mascota.nombre}, ${mascota.especie}`}
            />
          ) : (
            <div className="pet-detail-placeholder rounded border">
              Foto no disponible
            </div>
          )}
        </div>
        <div className="col-md-6">
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-secondary small">{mascota.especie}</span>
            <span
              className={`badge ${mascota.adoptado ? "text-bg-secondary" : "text-bg-success"}`}
            >
              {mascota.adoptado ? "Adoptada" : "Disponible"}
            </span>
          </div>
          <h1 className="display-5 mt-2">{mascota.nombre}</h1>
          <p className="text-secondary">
            {mascota.especie} · {mascota.tamano} · {mascota.edad}{" "}
            {Number(mascota.edad) === 1 ? "año" : "años"}
          </p>
          <div className="card bg-light my-4">
            <div className="card-body">
              <h2 className="h6">Estado de salud</h2>
              <p className="mb-0">{mascota.estado_salud}</p>
            </div>
          </div>
          {mascota.adoptado ? (
            <p className="alert alert-secondary">
              Esta mascota ya fue adoptada.
            </p>
          ) : (
            <Enlace
              to={`/solicitar?mascota=${mascota.id_mascota}`}
              className="btn btn-primary"
            >
              Solicitar adopción
            </Enlace>
          )}
        </div>
      </div>
    </section>
  );
}
