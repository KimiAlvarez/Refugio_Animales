import { createContext, useContext, useEffect, useState } from "react";
import Encabezado from "./componentes/Encabezado.jsx";
import PiePagina from "./componentes/PiePagina.jsx";
import Inicio from "./pages/Inicio.jsx";
import Mascotas from "./pages/Mascotas.jsx";
import DetalleMascota from "./pages/DetalleMascota.jsx";
import SolicitudAdopcion from "./pages/SolicitudAdopcion.jsx";
import RegistrarMascota from "./pages/RegistrarMascota.jsx";
import GestionSolicitudes from "./pages/GestionSolicitudes.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";
import "./App.css";

const NavegacionContexto = createContext(() => {});

export function useNavegar() {
  return useContext(NavegacionContexto);
}

export function Enlace({ to, children, className = "", ...props }) {
  const navegar = useNavegar();

  function abrirEnlace(event) {
    // Conserva el comportamiento normal para abrir el enlace en otra pestaña.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navegar(to);
  }

  return (
    <a href={to} className={className} onClick={abrirEnlace} {...props}>
      {children}
    </a>
  );
}

function App() {
  const [ruta, setRuta] = useState(
    `${window.location.pathname}${window.location.search}`,
  );
  const [modoEmpleado, setModoEmpleado] = useState(false);

  useEffect(() => {
    function actualizarRuta() {
      setRuta(`${window.location.pathname}${window.location.search}`);
    }

    window.addEventListener("popstate", actualizarRuta);
    return () => window.removeEventListener("popstate", actualizarRuta);
  }, []);

  function navegar(destino) {
    window.history.pushState({}, "", destino);
    setRuta(destino);
    window.scrollTo({ top: 0 });
  }

  function cambiarModoEmpleado() {
    const rutaPrivada = ["/solicitudes", "/registrar"];
    const estaEnRutaPrivada = rutaPrivada.includes(window.location.pathname);

    if (modoEmpleado && estaEnRutaPrivada) {
      window.history.pushState({}, "", "/mascotas");
      setRuta("/mascotas");
    }

    setModoEmpleado((actual) => !actual);
  }

  const url = new URL(ruta, window.location.origin);
  let pagina;

  if (url.pathname === "/") {
    pagina = <Inicio />;
  } else if (url.pathname === "/mascotas") {
    pagina = <Mascotas />;
  } else if (url.pathname === "/registrar") {
    pagina = modoEmpleado ? <RegistrarMascota /> : <AccesoEmpleado />;
  } else if (url.pathname === "/solicitudes") {
    pagina = modoEmpleado ? <GestionSolicitudes /> : <AccesoEmpleado />;
  } else if (url.pathname.startsWith("/mascotas/")) {
    const idMascota = url.pathname.split("/")[2];
    pagina = <DetalleMascota id={idMascota} />;
  } else if (url.pathname === "/solicitar") {
    const idMascota = url.searchParams.get("mascota");
    pagina = <SolicitudAdopcion idMascota={idMascota} />;
  } else {
    pagina = <NoEncontrada />;
  }

  return (
    <NavegacionContexto.Provider value={navegar}>
      <div className="app-shell">
        <Encabezado
          modoEmpleado={modoEmpleado}
          cambiarModoEmpleado={cambiarModoEmpleado}
        />
        <main>{pagina}</main>
        <PiePagina />
      </div>
    </NavegacionContexto.Provider>
  );
}

function AccesoEmpleado() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card">
            <div className="card-body p-4 text-center">
              <h1 className="h3">Sección para empleados</h1>
              <p className="text-secondary mb-0">
                Activa el modo empleado desde el botón del menú para acceder a
                esta sección.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
