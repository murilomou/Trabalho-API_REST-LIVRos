function LivroCard({
  livro,
  callbackEditar,
  callbackRemover
}) {
  return (
    <div className="card aluno-card">
      <div className="aluno-header">
        <h3 className="aluno-name">{livro.titulo}</h3>
      </div>

      <div className="aluno-info">
        <div className="info-row">
          <span>Autor:</span>
          <strong>{livro.autor}</strong>
        </div>

        <div className="info-row">
          <span>Ano:</span>
          <strong>{livro.ano}</strong>
        </div>

        <div className="info-row">
          <span>Gênero:</span>
          <strong>{livro.genero}</strong>
        </div>
      </div>

      <div className="card-actions">
        <button
          className="btn-edit btn-sm"
          onClick={() => callbackEditar(livro)}
        >
          Editar
        </button>

        <button
          className="btn-danger btn-sm"
          onClick={() => callbackRemover(livro.id)}
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default LivroCard;