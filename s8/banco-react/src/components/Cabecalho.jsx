import { NavLink } from 'react-router';

// O NavLink é um <a> que não recarrega a página: ele só troca a URL.
// Quando a URL é a dele, o React Router avisa (isActive) e põe aria-current="page".
function classeDoLink({ isActive }) {
  return isActive ? 'nav-link active fw-bold' : 'nav-link';
}

export default function Cabecalho({ titulo, subtitulo }) {
  return (
    <header className="bg-primary text-white py-3 mb-4" data-bs-theme="dark">
      <div className="container d-flex flex-wrap align-items-center gap-3">
        <div className="me-auto">
          <p className="h3 mb-0">{titulo}</p>
          <p className="mb-0 small">{subtitulo}</p>
        </div>
        <nav aria-label="Seções do painel">
          <ul className="nav nav-underline">
            <li className="nav-item">
              <NavLink to="/" end className={classeDoLink}>Clientes</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contas" className={classeDoLink}>Contas</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
