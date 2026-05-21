import { useState, useEffect } from 'react';

function LivroForm({
  livroEmEdicao,
  callbackSalvar,
  callbackCancelar
}) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [ano, setAno] = useState('');
  const [genero, setGenero] = useState('');

  useEffect(() => {
    if (livroEmEdicao) {
      setTitulo(livroEmEdicao.titulo);
      setAutor(livroEmEdicao.autor);
      setAno(livroEmEdicao.ano);
      setGenero(livroEmEdicao.genero);
    }
  }, [livroEmEdicao]);

  function limparFormulario() {
    setTitulo('');
    setAutor('');
    setAno('');
    setGenero('');
  }
  function salvar(event) {
    event.preventDefault();

    const livro = {
        titulo,
        autor,
        ano,
        genero
    };

    if (livroEmEdicao) {
        livro.id = livroEmEdicao.id;
    }

    callbackSalvar(livro);
    limparFormulario();
    }

  return (
    <div className="card">
      <h2 className="card-title">
        {livroEmEdicao ? 'Editar Livro' : 'Cadastrar Livro'}
      </h2>

      <form onSubmit={salvar} className="aluno-form">
        <div className="form-group">
          <label>Título</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Autor</label>
          <input
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Ano</label>
          <input
            type="number"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Gênero</label>
          <input
            type="text"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
            required
          />
        </div>

        <div className="aluno-form-actions">
          {livroEmEdicao && (
            <button
              type="button"
              className="btn-secondary"
              onClick={callbackCancelar}
            >
              Cancelar
            </button>
          )}

          <button type="submit" className="btn-primary">
            {livroEmEdicao ? 'Atualizar Livro' : 'Cadastrar Livro'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LivroForm;