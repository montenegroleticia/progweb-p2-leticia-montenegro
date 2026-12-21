import { NavLink } from 'react-router-dom';

// o NavLink já marca a rota atual com aria-current="page"
export default function Menu() {
  return (
    <nav aria-label="Seções" className="container mb-4">
      <ul className="nav nav-pills gap-2">
        <li className="nav-item">
          <NavLink to="/pacientes" className="nav-link">Pacientes</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/consultas" className="nav-link">Consultas</NavLink>
        </li>
      </ul>
    </nav>
  );
}
