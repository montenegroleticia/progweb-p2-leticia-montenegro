import { Link } from 'react-router';

// A rota "*" pega qualquer endereço que as outras não pegaram.
export default function PaginaNaoEncontrada() {
  return (
    <div className="text-center py-5">
      <h1 className="h3">Página não encontrada</h1>
      <p className="text-muted">Este endereço não existe no painel.</p>
      <Link to="/" className="btn btn-primary">Voltar para Clientes</Link>
    </div>
  );
}
