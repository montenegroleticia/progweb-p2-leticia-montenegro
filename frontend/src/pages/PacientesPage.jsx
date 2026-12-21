import { useEffect, useRef, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import Carregando from '../components/Carregando.jsx';
import ErroLista from '../components/ErroLista.jsx';
import FormPaciente from '../components/FormPaciente.jsx';
import ListaPacientes from '../components/ListaPacientes.jsx';
import { pacienteService } from '../services/pacienteService.js';

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState([]);
  const [estado, setEstado] = useState('carregando'); // carregando, erro ou pronto
  const [erroCarga, setErroCarga] = useState('');
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null);
  const [editando, setEditando] = useState(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [focarForm, setFocarForm] = useState(false);
  const tituloRef = useRef(null);

  useEffect(() => {
    document.title = 'Pacientes · Clínica';
  }, []);

  // busca a lista quando a tela abre e toda vez que a pessoa clica em "Tentar de novo"
  useEffect(() => {
    const controle = new AbortController();
    pacienteService
      .listar(controle.signal)
      .then((lista) => {
        setPacientes(lista);
        setEstado('pronto');
      })
      .catch((e) => {
        if (e.name === 'AbortError') return; // fui eu que cancelei, não é erro
        setErroCarga(e.message);
        setEstado('erro');
      });
    // limpeza: se a pessoa trocar de rota antes da resposta, eu cancelo a requisição
    return () => controle.abort();
  }, [tentativa]);

  function tentarDeNovo() {
    setEstado('carregando');
    setTentativa((t) => t + 1);
  }

  // fecho o formulário: a key nova monta um formulário limpo, com o foco no Nome
  function fecharFormulario() {
    setEditando(null);
    setVersaoForm((v) => v + 1);
    setFocarForm(true);
  }

  // se der erro eu deixo subir, quem mostra é o próprio formulário
  async function salvar(campos) {
    if (editando) {
      const atualizado = await pacienteService.atualizar(editando.id, campos);
      setPacientes((lista) => lista.map((p) => (p.id === atualizado.id ? atualizado : p)));
      setAviso({ tipo: 'sucesso', texto: `paciente ${atualizado.nome} atualizado.` });
    } else {
      const novo = await pacienteService.criar(campos);
      setPacientes((lista) => [...lista, novo]);
      setAviso({ tipo: 'sucesso', texto: `paciente ${novo.nome} cadastrado.` });
    }
    fecharFormulario();
  }

  function editar(paciente) {
    setEditando(paciente);
    setFocarForm(true);
  }

  async function remover(paciente) {
    // problema 8: a pergunta diz quem vai ser apagado, não o #id
    if (!confirm(`Remover o paciente ${paciente.nome} (${paciente.email})?`)) return;
    try {
      await pacienteService.remover(paciente.id);
      setPacientes((lista) => lista.filter((p) => p.id !== paciente.id));
      if (editando?.id === paciente.id) fecharFormulario();
      setAviso({ tipo: 'sucesso', texto: `paciente ${paciente.nome} removido.` });
    } catch (e) {
      // ex.: o 409 da API "Paciente possui consultas e não pode ser removido"
      setAviso({ tipo: 'erro', texto: e.message });
    }
    // a linha sumiu, então o foco vai pro título da lista em vez de cair no início da página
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
                {editando ? `Editando ${editando.nome}` : 'Novo paciente'}
              </h2>
            </div>
            <div className="card-body">
              <FormPaciente
                key={editando ? `editar-${editando.id}` : `novo-${versaoForm}`}
                paciente={editando}
                onSalvar={salvar}
                onCancelar={fecharFormulario}
                focar={focarForm}
              />
            </div>
          </div>
        </section>

        <section className="col-lg-8" aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" ref={tituloRef} tabIndex={-1} className="h5 mb-0">
                Pacientes{estado === 'pronto' && ` (${pacientes.length})`}
              </h2>
            </div>
            <div className="card-body">
              {estado === 'carregando' && <Carregando texto="Carregando pacientes…" />}
              {estado === 'erro' && <ErroLista mensagem={erroCarga} onTentarDeNovo={tentarDeNovo} />}
              {estado === 'pronto' && (
                <ListaPacientes pacientes={pacientes} onEditar={editar} onRemover={remover} />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
