import { useEffect, useState } from "react";
import { Enlace, useNavegar } from "../App.jsx";
import MensajeEstado from "../componentes/MensajeEstado.jsx";
import { api } from "../servicios/api.js";

export default function RegistrarMascota() {
  const navegar = useNavegar();
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [foto, setFoto] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState("");

  useEffect(() => {
    if (!foto) {
      setVistaPrevia("");
      return;
    }
    const url = URL.createObjectURL(foto);
    setVistaPrevia(url);
    return () => URL.revokeObjectURL(url);
  }, [foto]);

  async function enviar(event) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    setGuardando(true);
    setError("");
    try {
      const resultado = await api.registrarMascota(datos);
      navegar(`/mascotas/${resultado.mascota.id_mascota}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }
  return (
    <section className="container py-4 py-lg-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="staff-hero bg-body-tertiary border rounded-4 p-4 p-md-5 mb-4">
            <span className="badge rounded-pill text-bg-primary mb-3">
              Administración del refugio
            </span>
            <h1 className="display-6 fw-bold mb-2">Registrar mascota</h1>
            <p className="lead text-secondary mb-0">
              Completa sus datos para agregarla al catálogo de adopción.
            </p>
          </div>
          <div className="card border-0 rounded-4 shadow-sm">
            <div className="card-body p-4 p-md-5">
              {error && <MensajeEstado tipo="error">{error}</MensajeEstado>}
              <form onSubmit={enviar}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="nombre-mascota" className="form-label">
                      Nombre
                    </label>
                    <input
                      id="nombre-mascota"
                      className="form-control"
                      name="nombre"
                      maxLength="100"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="especie-mascota" className="form-label">
                      Especie
                    </label>
                    <select
                      id="especie-mascota"
                      className="form-select"
                      name="especie"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Selecciona una opción
                      </option>
                      <option>Perro</option>
                      <option>Gato</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="edad-mascota" className="form-label">
                      Edad (años)
                    </label>
                    <input
                      id="edad-mascota"
                      className="form-control"
                      name="edad"
                      type="number"
                      min="0"
                      max="40"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="tamano-mascota" className="form-label">
                      Tamaño
                    </label>
                    <select
                      id="tamano-mascota"
                      className="form-select"
                      name="tamano"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Selecciona una opción
                      </option>
                      <option>Pequeña</option>
                      <option>Mediana</option>
                      <option>Grande</option>
                    </select>
                  </div>
                </div>
                <div className="mb-3 mt-4">
                  <label htmlFor="salud-mascota" className="form-label">
                    Estado de salud
                  </label>
                  <input
                    id="salud-mascota"
                    className="form-control"
                    name="estado_salud"
                    maxLength="2000"
                    required
                    placeholder="Vacunas, desparasitación u observaciones"
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="imagen-mascota" className="form-label">
                    Foto de la mascota (opcional)
                  </label>
                  <input
                    id="imagen-mascota"
                    className="form-control"
                    name="imagen"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) => {
                      const archivo = event.target.files[0];
                      setFoto(archivo || null);
                    }}
                  />
                  <div className="form-text">
                    Formatos JPG, PNG o WEBP; máximo 5 MB. La foto se subirá
                    automáticamente.
                  </div>
                  {vistaPrevia && (
                    <img
                      src={vistaPrevia}
                      alt="Vista previa de la mascota"
                      className="img-thumbnail rounded-3 mt-3 upload-preview"
                    />
                  )}
                </div>
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-end">
                  <Enlace to="/mascotas" className="btn btn-outline-secondary rounded-3">
                    Cancelar
                  </Enlace>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-3 fw-semibold px-sm-4"
                    disabled={guardando}
                  >
                    {guardando ? "Guardando…" : "Registrar mascota"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
