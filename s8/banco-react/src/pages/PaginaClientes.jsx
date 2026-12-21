import { useEffect, useState } from 'react';
import Aviso from '../components/Aviso.jsx';
import EstadoLista from '../components/EstadoLista.jsx';
import FormCliente from '../components/FormCliente.jsx';
import ListaClientes from '../components/ListaClientes.jsx';
import { clienteService } from '../services/clienteService.js';

export default function PaginaClientes() {
  const [clientes, setClientes] = useState([]); // começa vazio: os dados vêm da API
  const [status, setStatus] = useState('carregando'); // 'carregando' | 'erro' | 'pronto'
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const [editando, setEditando] = useState(null); // null ou o cliente em edição

  // Efeito: buscar a lista na API quando a página aparece
  // e de novo sempre que "tentativa" mudar (botão Tentar de novo).
  useEffect(() => {
    let ignorar = false; // vira true se o componente sair da tela antes da resposta

    clienteService
      .listar()
      .then((lista) => {
        if (ignorar) return;
        setClientes(lista);
        setStatus('pronto');
      })
      .catch((e) => {
        if (ignorar) return;
        setErro(e.message);
        setStatus('erro');
      });

    return () => {
      ignorar = true; // a limpeza: resposta atrasada não mexe mais na tela
    };
  }, [tentativa]);

  function tentarDeNovo() {
    setStatus('carregando');
    setTentativa(tentativa + 1); // mudou a dependência: o efeito roda de novo
  }

  // Devolve true se salvou e false se não, para o formulário saber se pode limpar.
  async function salvar(campos) {
    try {
      if (editando) {
        const atualizado = await clienteService.atualizar(editando.id, campos);
        // Um array novo, com o cliente atualizado no lugar do antigo.
        setClientes(clientes.map((c) => (c.id === atualizado.id ? atualizado : c)));
        setAviso({ tipo: 'sucesso', texto: `cliente ${atualizado.nome} atualizado.` });
        setEditando(null);
      } else {
        const novo = await clienteService.criar(campos); // o id vem do banco
        setClientes([...clientes, novo]);
        setAviso({ tipo: 'sucesso', texto: `cliente ${novo.nome} cadastrado.` });
      }
      return true;
    } catch (e) {
      // Erro de validação do front, regra da API (409) ou rede: a frase vai para o aviso.
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  async function remover(cliente) {
    if (!confirm(`Remover ${cliente.nome}?`)) return;
    try {
      await clienteService.remover(cliente.id);
      setClientes(clientes.filter((c) => c.id !== cliente.id));
      setAviso({ tipo: 'sucesso', texto: `cliente ${cliente.nome} removido.` });
      if (editando?.id === cliente.id) setEditando(null);
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    }
  }

  return (
    <>
      <h1 className="visually-hidden">Clientes</h1>
      <Aviso aviso={aviso} />
      <div className="row g-4">
        <section className="col-lg-4" aria-labelledby="titulo-form">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-form" className="h5 mb-0">
                {editando ? `Editar ${editando.nome}` : 'Novo cliente'}
              </h2>
            </div>
            <div className="card-body">
              {/* A key muda quando muda o cliente em edição: o React joga o
                  formulário antigo fora e cria outro, já com os campos certos. */}
              <FormCliente
                key={editando?.id ?? 'novo'}
                cliente={editando}
                onSalvar={salvar}
                onCancelar={() => setEditando(null)}
              />
            </div>
          </div>
        </section>
        <section className="col-lg-8" aria-labelledby="titulo-lista">
          <div className="card shadow-sm">
            <div className="card-header">
              <h2 id="titulo-lista" className="h5 mb-0">
                Clientes{status === 'pronto' && ` (${clientes.length})`}
              </h2>
            </div>
            <div className="card-body">
              {status === 'pronto' ? (
                <ListaClientes clientes={clientes} onEditar={setEditando} onRemover={remover} />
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
