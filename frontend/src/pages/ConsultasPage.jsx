import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso.jsx';
import Carregando from '../components/Carregando.jsx';
import ErroLista from '../components/ErroLista.jsx';
import FormConsulta from '../components/FormConsulta.jsx';
import ListaConsultas from '../components/ListaConsultas.jsx';
import { consultaService } from '../services/consultaService.js';
import { pacienteService } from '../services/pacienteService.js';
import { formatarDataHora } from '../utils/formatar.js';

export default function ConsultasPage() {
  const [consultas, setConsultas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [estado, setEstado] = useState('carregando');
  const [erroCarga, setErroCarga] = useState('');
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null);
  const [editando, setEditando] = useState(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [focarForm, setFocarForm] = useState(false);
  const tituloRef = useRef(null);

  useEffect(() => {
    document.title = 'Consultas · Clínica';
  }, []);

  // aqui eu preciso das duas listas: as consultas e os pacientes pro nome e pro select
  useEffect(() => {
    const controle = new AbortController();
    Promise.all([consultaService.listar(controle.signal), pacienteService.listar(controle.signal)])
      .then(([listaConsultas, listaPacientes]) => {
        setConsultas(listaConsultas);
        setPacientes(listaPacientes);
        setEstado('pronto');
      })
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setErroCarga(e.message);
        setEstado('erro');
      });
    return () => controle.abort();
  }, [tentativa]);

  function tentarDeNovo() {
    setEstado('carregando');
    setTentativa((t) => t + 1);
  }

  function nomeDoPaciente(id) {
    return pacientes.find((p) => p.id === id)?.nome ?? `paciente ${id}`;
  }

  function fecharFormulario() {
    setEditando(null);
    setVersaoForm((v) => v + 1);
    setFocarForm(true);
  }

  async function salvar(campos) {
    if (editando) {
      const atualizada = await consultaService.atualizar(editando.id, campos);
      setConsultas((lista) => lista.map((c) => (c.id === atualizada.id ? atualizada : c)));
      setAviso({ tipo: 'sucesso', texto: `consulta de ${nomeDoPaciente(atualizada.pacienteId)} atualizada.` });
    } else {
      const nova = await consultaService.criar(campos);
      setConsultas((lista) => [...lista, nova]);
      setAviso({ tipo: 'sucesso', texto: `consulta de ${nomeDoPaciente(nova.pacienteId)} agendada.` });
    }
    fecharFormulario();
  }

  function editar(consulta) {
    setEditando(consulta);
    setFocarForm(true);
  }

  async function remover(consulta) {
    const quem = nomeDoPaciente(consulta.pacienteId);
    const quando = formatarDataHora(consulta.dataHora);
    if (!confirm(`Remover a consulta de ${quem} em ${quando}?`)) return;
    try {
      await consultaService.remover(consulta.id);
      setConsultas((lista) => lista.filter((c) => c.id !== consulta.id));
      if (editando?.id === consulta.id) fecharFormulario();
      setAviso({ tipo: 'sucesso', texto: `consulta de ${quem} em ${quando} removida.` });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    }
    tituloRef.current?.focus();
  }

  return (
    <>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-form" className="h5 mb-0">
                {editando ? `Editando consulta de ${nomeDoPaciente(editando.pacienteId)}` : 'Nova consulta'}
              </h2>
            </div>
            <div className="card-body">
              {estado === 'pronto' && pacientes.length === 0 ? (
                <p className="mb-0">
                  Para agendar, primeiro <Link to="/pacientes">cadastre um paciente</Link>.
                </p>
              ) : (
                <FormConsulta
                  key={editando ? `editar-${editando.id}` : `novo-${versaoForm}`}
                  consulta={editando}
                  pacientes={pacientes}
                  onSalvar={salvar}
                  onCancelar={fecharFormulario}
                  focar={focarForm}
                />
              )}
            </div>
          </div>
        </section>

        <section className="col-lg-8" aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" ref={tituloRef} tabIndex={-1} className="h5 mb-0">
                Consultas{estado === 'pronto' && ` (${consultas.length})`}
              </h2>
            </div>
            <div className="card-body">
              {estado === 'carregando' && <Carregando texto="Carregando consultas…" />}
              {estado === 'erro' && <ErroLista mensagem={erroCarga} onTentarDeNovo={tentarDeNovo} />}
              {estado === 'pronto' && (
                <ListaConsultas
                  consultas={consultas}
                  nomeDoPaciente={nomeDoPaciente}
                  onEditar={editar}
                  onRemover={remover}
                />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
