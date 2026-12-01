import { useState } from "react";
import TarjetaMascota from "../componentes/TarjetaMascota.jsx";
import Cargando from "../componentes/Cargando.jsx";
import { useMascotas } from "../hooks/useMascotas.js";

export default function Mascotas() {
  const [buscar, setBuscar] = useState("");
  const [especie, setEspecie] = useState("Todas");
  const { mascotas, cargando, error, recargar } = useMascotas(buscar);
  const disponibles = mascotas.filter((mascota) => {
    const estaDisponible = !mascota.adoptado;
    const coincideEspecie = especie === "Todas" || mascota.especie.toLowerCase() === especie.toLowerCase();
    return estaDisponible && coincideEspecie;
  });
  const totalDisponibles = mascotas.filter((mascota) => !mascota.adoptado).length;

  let contenido;
  if (cargando) {
    contenido = <Cargando texto="Cargando mascotas…" />;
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
          Intentar de nuevo
        </button>
      </div>
    );
  } else if (disponibles.length > 0) {
    contenido = (
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
        {disponibles.map((mascota) => (
          <div className="col" key={mascota.id_mascota}>
            <TarjetaMascota mascota={mascota} />
          </div>
        ))}
      </div>
    );
  } else {
    contenido = (
      <div className="alert alert-secondary" role="status">
        No hay mascotas disponibles con ese criterio.
      </div>
    );
  }

  return (
    <section className="container py-4 py-lg-5">
      <div className="catalog-hero bg-body-tertiary border rounded-4 p-4 p-md-5 mb-4 mb-lg-5">
        <span className="badge rounded-pill text-bg-primary mb-3">
          Refugio Huellitas PUCESI
        </span>
        <h1 className="display-6 fw-bold mb-2">Conoce a nuestras mascotas</h1>
        <p className="lead text-secondary mb-0">
          Busca a tu próximo compañero y envía una solicitud de adopción.
        </p>
      </div>
      <div className="row align-items-end g-3 mb-3">
        <div className="col-md">
          <h2 className="h4 mb-1">
            Mascotas disponibles{" "}
            <span className="badge rounded-pill text-bg-primary ms-1">
              {disponibles.length}
            </span>
          </h2>
          <p className="small text-secondary mb-0">
            Filtra por nombre o especie.
          </p>
        </div>
        <div className="col-md-4">
          <label
            htmlFor="buscar-mascota"
            className="form-label visually-hidden"
          >
            Buscar por nombre o especie
          </label>
          <input
            id="buscar-mascota"
            className="form-control form-control-lg shadow-sm"
            type="search"
            value={buscar}
            onChange={(event) => setBuscar(event.target.value)}
            placeholder="Buscar por nombre o especie"
          />
        </div>
      </div>
      <div
        className="d-flex flex-wrap gap-2 mb-4"
        role="group"
        aria-label="Filtrar mascotas por especie"
      >
        {["Todas", "Perro", "Gato"].map((opcion) => (
          <button
            key={opcion}
            type="button"
            className={`btn rounded-pill px-3 ${especie === opcion ? "btn-primary" : "btn-outline-secondary"}`}
            aria-pressed={especie === opcion}
            onClick={() => setEspecie(opcion)}
          >
            {opcion}
            {opcion === "Todas" ? ` (${totalDisponibles})` : ""}
          </button>
        ))}
      </div>
      {contenido}
    </section>
  );
}
