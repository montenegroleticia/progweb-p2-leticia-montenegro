import { useEffect, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import EstadoLista from '../components/EstadoLista.jsx';
import FormConta from '../components/FormConta.jsx';
import ListaContas from '../components/ListaContas.jsx';
import { clienteService } from '../services/clienteService.js';
import { contaService, formatarSaldo } from '../services/contaService.js';

export default function PaginaContas() {
  const [contas, setContas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [status, setStatus] = useState('carregando');
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null);

  // busco as duas listas juntas: as contas pra tabela e os clientes pro select e pros nomes
  useEffect(() => {
    let ignorar = false;

    Promise.all([contaService.listar(), clienteService.listar()])
      .then(([listaContas, listaClientes]) => {
        if (ignorar) return;
        setContas(listaContas);
        setClientes(listaClientes);
        setStatus('pronto');
      })
      .catch((e) => {
        if (ignorar) return;
        setErro(e.message);
        setStatus('erro');
      });

    return () => {
      ignorar = true;
    };
  }, [tentativa]);

  function tentarDeNovo() {
    setStatus('carregando');
    setTentativa(tentativa + 1);
  }

  function nomeDoCliente(id) {
    return clientes.find((c) => c.id === id)?.nome ?? `cliente ${id}`;
  }

  async function salvar(campos) {
    try {
      const nova = await contaService.criar(campos);
      setContas([...contas, nova]);
      setAviso({
        tipo: 'sucesso',
        texto: `conta ${nova.id} aberta para ${nomeDoCliente(nova.clienteId)} com ${formatarSaldo(nova.saldo)}.`,
      });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  async function remover(conta) {
    if (!confirm(`Remover a conta ${conta.id} de ${nomeDoCliente(conta.clienteId)}?`)) return;
    try {
      await contaService.remover(conta.id);
      setContas(contas.filter((c) => c.id !== conta.id));
      setAviso({ tipo: 'sucesso', texto: `conta ${conta.id} removida.` });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    }
  }

  return (
    <>
      <h1 className="visually-hidden">Contas</h1>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form-conta">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-form-conta" className="h5 mb-0">Nova conta</h2>
            </div>
            <div className="card-body">
              <FormConta clientes={clientes} onSalvar={salvar} />
            </div>
          </div>
        </section>
        <section className="col-lg-8" aria-labelledby="titulo-lista-contas">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista-contas" className="h5 mb-0">
                Contas{status === 'pronto' && ` (${contas.length})`}
              </h2>
            </div>
            <div className="card-body">
              {status === 'pronto' ? (
                <ListaContas contas={contas} nomeDoCliente={nomeDoCliente} onRemover={remover} />
              ) : (
                <EstadoLista status={status} erro={erro} onTentarDeNovo={tentarDeNovo} />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
