import EstadoVazio from '../components/catalogo/EstadoVazio';

export default function NaoEncontrado() {
  return (
    <section className="shell not-found">
      <EstadoVazio
        title="Este caminho ainda não existe."
        text="Explore o catálogo para encontrar uma nova história."
      />
    </section>
  );
}
