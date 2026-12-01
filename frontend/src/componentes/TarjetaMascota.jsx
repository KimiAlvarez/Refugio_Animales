import { Enlace } from "../App.jsx";

export default function TarjetaMascota({ mascota }) {
  let claseEstado = "text-bg-success";
  let textoEstado = "Disponible";
  let enlaceAccion = `/solicitar?mascota=${mascota.id_mascota}`;
  let claseBoton = "btn btn-primary";
  let textoBoton = "Solicitar adopción";

  if (mascota.adoptado) {
    claseEstado = "text-bg-secondary";
    textoEstado = "Adoptada";
    enlaceAccion = `/mascotas/${mascota.id_mascota}`;
    claseBoton = "btn btn-secondary disabled";
    textoBoton = "Adoptada";
  }

  return (
    <article className="card h-100 border-0 rounded-4 shadow-sm pet-card">
      {mascota.imagen_url ? (
        <img
          className="card-img-top pet-card-image"
          src={mascota.imagen_url}
          alt={`${mascota.nombre}, ${mascota.especie}`}
        />
      ) : (
        <div
          className="pet-placeholder"
          role="img"
          aria-label={`Foto no disponible de ${mascota.nombre}`}
        >
          Foto no disponible
        </div>
      )}
      <div className="card-body d-flex flex-column p-3 p-lg-4">
        <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
          <h2 className="h5 card-title fw-semibold mb-0">{mascota.nombre}</h2>
          <span className={`badge rounded-pill ${claseEstado}`}>
            {textoEstado}
          </span>
        </div>
        <p className="card-text small text-secondary mb-3">
          {mascota.especie} · {mascota.tamano} · {mascota.edad}{" "}
          {Number(mascota.edad) === 1 ? "año" : "años"}
        </p>
        <p className="card-text small text-body-secondary mb-4">
          Estado de salud: {mascota.estado_salud}
        </p>
        <div className="mt-auto d-grid">
          <Enlace
            to={enlaceAccion}
            className={`${claseBoton} rounded-3 fw-semibold`}
            aria-disabled={mascota.adoptado || undefined}
          >
            {textoBoton}
          </Enlace>
        </div>
      </div>
    </article>
  );
}
