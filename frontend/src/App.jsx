import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormPaciente from './components/FormPaciente.jsx';
import ListaPacientes from './components/ListaPacientes.jsx';
import { pacientesIniciais } from './data/pacientes.js';
import { prepararPaciente } from './services/pacienteRegras.js';

export default function App() {
  // a lista mora aqui porque o formulário e a tabela precisam dela
  const [pacientes, setPacientes] = useState(pacientesIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  // devolvo true ou false pro formulário saber se pode limpar os campos
  function cadastrar(campos) {
    try {
      const dados = prepararPaciente(campos);
      if (pacientes.some((p) => p.email === dados.email)) {
        throw new Error('Já existe um paciente com este e-mail.');
      }
      const id = Math.max(0, ...pacientes.map((p) => p.id)) + 1;
      // nada de push: crio um array novo com o paciente no fim
      setPacientes([...pacientes, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `paciente ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(paciente) {
    // problema 8 do relatório: a confirmação diz quem vai ser apagado, não o #id
    if (!confirm(`Remover o paciente ${paciente.nome} (${paciente.email})?`)) return;
    setPacientes(pacientes.filter((p) => p.id !== paciente.id));
    setAviso({ tipo: 'sucesso', texto: `paciente ${paciente.nome} removido.` });
  }

  return (
    <>
      <Cabecalho titulo="Clínica · Agendamentos" subtitulo="Cadastro de pacientes" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo paciente</h2>
              </div>
              <div className="card-body">
                <FormPaciente onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Pacientes ({pacientes.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaPacientes pacientes={pacientes} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
