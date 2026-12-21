import { Route, Routes } from 'react-router';
import Cabecalho from './components/Cabecalho.jsx';
import PaginaClientes from './pages/PaginaClientes.jsx';
import PaginaContas from './pages/PaginaContas.jsx';
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada.jsx';

// O App virou a moldura: o cabeçalho fica, e o miolo troca conforme a URL.
export default function App() {
  return (
    <>
      <Cabecalho titulo="Banco · Painel" subtitulo="React ligado à API do Projeto 1" />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<PaginaClientes />} />
          <Route path="/contas" element={<PaginaContas />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </main>
    </>
  );
}
