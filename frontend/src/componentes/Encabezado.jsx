import { Enlace } from "../App.jsx";

export default function Encabezado({ modoEmpleado, cambiarModoEmpleado }) {
  return (
    <header className="border-bottom bg-white shadow-sm">
      <nav
        className="container py-2 py-md-3 d-flex flex-wrap align-items-center gap-2"
        aria-label="Navegación principal"
      >
        <Enlace to="/" className="navbar-brand fw-bold me-auto">
          Huellitas PUCESI
        </Enlace>
        <div className="d-flex flex-wrap align-items-center justify-content-end gap-1 gap-md-2">
          <Enlace
            to="/mascotas"
            className="nav-link px-2"
            aria-current={
              window.location.pathname === "/mascotas" ? "page" : undefined
            }
          >
            Mascotas
          </Enlace>
          {modoEmpleado && (
            <>
              <Enlace
                to="/solicitudes"
                className="nav-link px-2"
                aria-current={window.location.pathname === "/solicitudes" ? "page" : undefined}
              >
                Solicitudes
              </Enlace>
              <Enlace to="/registrar" className="btn btn-primary ms-sm-1">
                Registrar mascota
              </Enlace>
            </>
          )}
          <button
            type="button"
            className={`btn ${modoEmpleado ? "btn-outline-secondary" : "btn-outline-primary"}`}
            aria-pressed={modoEmpleado}
            onClick={cambiarModoEmpleado}
          >
            {modoEmpleado ? "Salir del modo empleado" : "Acceso empleados"}
          </button>
        </div>
      </nav>
    </header>
  );
}
