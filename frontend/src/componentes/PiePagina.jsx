export default function PiePagina() {
  return (
    <footer className="border-top bg-light mt-5">
      <div className="container py-3 d-flex flex-wrap justify-content-between gap-2 small text-secondary">
        <span>© {new Date().getFullYear()} Refugio Huellas · PUCE</span>
      </div>
    </footer>
  );
}
