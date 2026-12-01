import { useEffect, useState } from "react";
import { Enlace } from "../App.jsx";
import Cargando from "../componentes/Cargando.jsx";
import MensajeEstado from "../componentes/MensajeEstado.jsx";
import { api } from "../servicios/api.js";

export default function SolicitudAdopcion({ idMascota }) {
  const [mascota, setMascota] = useState(null);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviada, setEnviada] = useState(false);
  useEffect(() => {
    if (idMascota)
      api
        .mascota(idMascota)
        .then(setMascota)
        .catch((err) => setError(err.message));
  }, [idMascota]);
  async function enviar(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const datos = new FormData(formElement);
    setEnviando(true);
    setError("");
    try {
      await api.crearSolicitud({
        id_mascota: Number(idMascota),
        nombre_solicitante: datos.get("nombre").trim(),
        correo: datos.get("correo").trim(),
        telefono: datos.get("telefono").trim(),
      });
      setEnviada(true);
      formElement.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  }
  if (!idMascota)
    return (
      <section className="container py-4">
        <MensajeEstado tipo="error">
          Primero selecciona una mascota del catálogo.
        </MensajeEstado>
        <Enlace to="/mascotas" className="btn btn-primary">
          Ver mascotas
        </Enlace>
      </section>
    );
  if (!mascota && !error) return <Cargando texto="Cargando formulario…" />;
  
  return (
    <section className="container py-4">
      <div className="row g-4 align-items-start">
        <div className="col-lg-4">
          <div className="bg-light rounded p-3 p-md-4">
            <h1 className="h3">Solicitar adopción</h1>
            <p className="text-secondary">
              Completa el formulario y el refugio se pondrá en contacto contigo.
            </p>
            {mascota && (
              <div className="border-top pt-3 mt-3">
                <span className="text-secondary small">
                  Mascota seleccionada
                </span>
                <h2 className="h5 mt-1">{mascota.nombre}</h2>
                <p className="small mb-0">
                  {mascota.especie} · {mascota.tamano} · {mascota.edad} años
                </p>
              </div>
            )}
            <p className="small mt-4 mb-0">
              1. Elige una mascota.
              <br />
              2. Completa tus datos.
              <br />
              3. Te contactaremos para coordinar.
            </p>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body p-3 p-md-4">
              <h2 className="h4">Tus datos de contacto</h2>
              <p className="small text-secondary">
                Usaremos esta información para continuar el proceso.
              </p>
              {error && <MensajeEstado tipo="error">{error}</MensajeEstado>}
              {enviada && (
                <MensajeEstado tipo="success">
                  Solicitud enviada correctamente. El refugio se pondrá en
                  contacto contigo.
                </MensajeEstado>
              )}
              <form onSubmit={enviar}>
                <div className="mb-3">
                  <label htmlFor="nombre-solicitante" className="form-label">
                    Nombre
                  </label>
                  <input
                    id="nombre-solicitante"
                    className="form-control"
                    name="nombre"
                    maxLength="100"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="correo-solicitante" className="form-label">
                    Email
                  </label>
                  <input
                    id="correo-solicitante"
                    className="form-control"
                    name="correo"
                    type="email"
                    maxLength="150"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="telefono-solicitante" className="form-label">
                    Teléfono
                  </label>
                  <input
                    id="telefono-solicitante"
                    className="form-control"
                    name="telefono"
                    type="tel"
                    maxLength="20"
                    autoComplete="tel"
                    required
                  />
                </div>
                <button
                  className="btn btn-primary w-100"
                  disabled={enviando || (mascota && mascota.adoptado)}
                >
                  {enviando ? "Enviando solicitud…" : "Enviar solicitud"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
