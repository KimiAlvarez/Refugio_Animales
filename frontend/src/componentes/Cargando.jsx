export default function Cargando({ texto = "Cargando información…" }) {
  return (
    <div className="container py-5 text-center" role="status">
      <div
        className="spinner-border spinner-border-sm text-primary me-2"
        aria-hidden="true"
      />
      {texto}
    </div>
  );
}
