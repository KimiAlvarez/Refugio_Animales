import { Enlace } from "../App.jsx";
export default function NoEncontrada() {
  return (
    <section className="container py-5 text-center">
      <h1 className="display-6">Página no encontrada</h1>
      <p className="text-secondary">La dirección que buscas no existe.</p>
      <Enlace to="/" className="btn btn-primary">
        Volver al inicio
      </Enlace>
    </section>
  );
}
