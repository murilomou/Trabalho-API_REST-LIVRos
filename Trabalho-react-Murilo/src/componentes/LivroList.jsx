import LivroCard from './LivroCard';

function LivroList({
  livros,
  callbackEditar,
  callbackRemover
}) {
  if (livros.length === 0) {
    return (
      <div className="empty-state">
        Nenhum livro encontrado.
      </div>
    );
  }

  return (
    <div className="list-grid">
      {livros.map((livro) => (
        <LivroCard
          key={livro.id}
          livro={livro}
          callbackEditar={callbackEditar}
          callbackRemover={callbackRemover}
        />
      ))}
    </div>
  );
}

export default LivroList;