import Cabecalho from './components/Cabecalho.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';

export default function App() {
  return (
    <>
      <Cabecalho
        titulo="Banco · Painel"
        subtitulo="O painel da Semana 4, agora em React"
      />
      <main className="container">
        <section className="card shadow-sm" aria-labelledby="titulo-lista">
          <div className="card-header">
            <h2 id="titulo-lista" className="h5 mb-0">
              Clientes ({clientesIniciais.length})
            </h2>
          </div>
          <div className="card-body">
            <ListaClientes clientes={clientesIniciais} />
          </div>
        </section>
      </main>
    </>
  );
}
