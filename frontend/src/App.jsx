import { Navigate, Route, Routes } from 'react-router-dom';
import Cabecalho from './components/Cabecalho.jsx';
import Menu from './components/Menu.jsx';
import ConsultasPage from './pages/ConsultasPage.jsx';
import NaoEncontrada from './pages/NaoEncontrada.jsx';
import PacientesPage from './pages/PacientesPage.jsx';

// o App agora só monta a casca e escolhe a página pela rota
export default function App() {
  return (
    <>
      <Cabecalho titulo="Clínica · Agendamentos" subtitulo="Pacientes e consultas" />
      <Menu />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<Navigate to="/pacientes" replace />} />
          <Route path="/pacientes" element={<PacientesPage />} />
          <Route path="/consultas" element={<ConsultasPage />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
    </>
  );
}
