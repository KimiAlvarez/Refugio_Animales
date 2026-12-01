import { useState } from "react";
import { Enlace } from "../App.jsx";
import TarjetaMascota from "../componentes/TarjetaMascota.jsx";
import Cargando from "../componentes/Cargando.jsx";
import MensajeEstado from "../componentes/MensajeEstado.jsx";
import { useMascotas } from "../hooks/useMascotas.js";
import { api } from "../servicios/api.js";

export default function Inicio() {
  const [buscar, setBuscar] = useState("");
  const [errorEnvio, setErrorEnvio] = useState("");
  const [enviada, setEnviada] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const { mascotas, cargando, error } = useMascotas(buscar);
  const disponibles = mascotas.filter((mascota) => !mascota.adoptado);

  async function enviarSolicitud(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setEnviando(true);
    setErrorEnvio("");
    setEnviada(false);
    try {
      await api.crearSolicitud({
        id_mascota: Number(form.get("id_mascota")),
        nombre_solicitante: form.get("nombre").trim(),
        correo: form.get("correo").trim(),
        telefono: form.get("telefono").trim(),
      });
      setEnviada(true);
      formElement.reset();
    } catch (err) {
      setErrorEnvio(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="container py-4">
      <section className="bg-light rounded-3 p-4 p-md-5 mb-4">
        <h1 className="display-5 fw-semibold">Dale una segunda oportunidad</h1>
        <p className="lead fs-6 mb-3">
          Conoce a nuestras mascotas y envía una solicitud de adopción.
        </p>
        <Enlace to="/mascotas" className="btn btn-primary">
          Ver mascotas
        </Enlace>
      </section>

      <section className="mb-5">
        <div className="row align-items-end g-3 mb-3">
          <div className="col-md">
            <h2 className="h4 mb-1">Mascotas en adopción</h2>
            <p className="small text-secondary mb-0">
              Busca por nombre o especie.
            </p>
          </div>
          <div className="col-md-4">
            <label
              htmlFor="buscar-inicio"
              className="form-label visually-hidden"
            >
              Buscar mascota
            </label>
            <input
              id="buscar-inicio"
              className="form-control"
              type="search"
              placeholder="Ej. Luna"
              value={buscar}
              onChange={(event) => setBuscar(event.target.value)}
            />
          </div>
        </div>
        {cargando ? (
          <Cargando texto="Cargando mascotas…" />
        ) : error ? (
          <MensajeEstado tipo="error">{error}</MensajeEstado>
        ) : disponibles.length ? (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {(buscar ? disponibles : disponibles.slice(0, 3)).map((mascota) => (
              <div className="col" key={mascota.id_mascota}>
                <TarjetaMascota mascota={mascota} />
              </div>
            ))}
          </div>
        ) : (
          <MensajeEstado>
            No hay mascotas disponibles con ese criterio.
          </MensajeEstado>
        )}
        {!buscar && disponibles.length > 3 && (
          <div className="text-center mt-3">
            <Enlace to="/mascotas" className="btn btn-outline-primary">
              Ver todas las mascotas
            </Enlace>
          </div>
        )}
      </section>

      <section className="row g-3 align-items-start">
        <div className="col-lg-4">
          <div className="bg-light rounded p-3 p-md-4 h-100">
            <h2 className="h4 mb-3">Cómo funciona</h2>
            <ol className="list-group list-group-numbered list-group-flush">
              <li className="list-group-item bg-transparent">
                Elegí una mascota disponible.
              </li>
              <li className="list-group-item bg-transparent">
                Completá tus datos de contacto.
              </li>
              <li className="list-group-item bg-transparent">
                Te contactamos para coordinar.
              </li>
            </ol>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body p-3 p-md-4">
              <h2 className="h4 mb-1">Solicitar adopción</h2>
              <p className="small text-secondary">
                Completá el formulario y te contactaremos.
              </p>
              {errorEnvio && (
                <MensajeEstado tipo="error">{errorEnvio}</MensajeEstado>
              )}
              {enviada && (
                <MensajeEstado tipo="success">
                  Solicitud enviada correctamente. El refugio se pondrá en
                  contacto contigo.
                </MensajeEstado>
              )}
              <form onSubmit={enviarSolicitud}>
                <div className="mb-3">
                  <label htmlFor="mascota-solicitud" className="form-label">
                    Mascota
                  </label>
                  <select
                    id="mascota-solicitud"
                    className="form-select"
                    name="id_mascota"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Elegí una mascota
                    </option>
                    {disponibles.map((mascota) => (
                      <option
                        key={mascota.id_mascota}
                        value={mascota.id_mascota}
                      >
                        {mascota.nombre} · {mascota.especie}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="nombre-solicitante" className="form-label">
                      Nombre
                    </label>
                    <input
                      id="nombre-solicitante"
                      className="form-control"
                      name="nombre"
                      maxLength="100"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="correo-solicitante" className="form-label">
                      Email
                    </label>
                    <input
                      id="correo-solicitante"
                      className="form-control"
                      type="email"
                      name="correo"
                      maxLength="150"
                      required
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="telefono-solicitante" className="form-label">
                    Teléfono
                  </label>
                  <input
                    id="telefono-solicitante"
                    className="form-control"
                    type="tel"
                    name="telefono"
                    maxLength="20"
                    required
                  />
                </div>
                <button
                  className="btn btn-primary w-100"
                  disabled={enviando || !disponibles.length}
                >
                  {enviando ? "Enviando…" : "Enviar solicitud"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
