export default function MensajeEstado({ tipo = "info", children }) {
  let clase = "info";
  let rol = "status";

  if (tipo === "error") {
    clase = "danger";
    rol = "alert";
  } else if (tipo === "success") {
    clase = "success";
  }

  return (
    <div
      className={`alert alert-${clase}`}
      role={rol}
    >
      {children}
    </div>
  );
}
