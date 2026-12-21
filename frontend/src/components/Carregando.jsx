// estado carregando: o spinner é só enfeite, quem informa é o texto
export default function Carregando({ texto }) {
  return (
    <div role="status" className="d-flex align-items-center justify-content-center gap-2 py-4">
      <span className="spinner-border spinner-border-sm text-primary" aria-hidden="true"></span>
      <span>{texto}</span>
    </div>
  );
}
