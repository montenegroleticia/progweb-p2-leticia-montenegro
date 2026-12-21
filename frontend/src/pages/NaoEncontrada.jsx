import { Link } from 'react-router-dom';

export default function NaoEncontrada() {
  return (
    <section className="text-center py-5">
      <h2 className="h4">Página não encontrada</h2>
      <p>Esse endereço não existe. <Link to="/pacientes">Voltar para os pacientes</Link>.</p>
    </section>
  );
}
