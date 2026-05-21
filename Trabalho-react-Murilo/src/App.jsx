import { useEffect, useState } from 'react';
import './App.css';

import LivroForm from './componentes/LivroForm';
import LivroList from './componentes/LivroList';
import LivroFilter from './componentes/LivroFilter';

import {
  obterLivros,
  criarLivro,
  atualizarLivro,
  excluirLivro
} from './services/api';

function App() {
  const [livros, setLivros] = useState([]);
  const [livroEmEdicao, setLivroEmEdicao] = useState(null);

  const [generoFiltro, setGeneroFiltro] = useState(() => {
    return localStorage.getItem('generoFiltro') || '';
  });

  async function carregarLivros() {
    try {
      const dados = await obterLivros(generoFiltro);
      setLivros(dados);
    } catch (erro) {
      console.error(erro);
      alert('Erro ao carregar livros');
    }
  }

  useEffect(() => {
    localStorage.setItem('generoFiltro', generoFiltro);
    carregarLivros();
  }, [generoFiltro]);

  async function salvarLivro(livro) {
    try {
      if (livroEmEdicao) {
        await atualizarLivro(livro.id, livro);
      } else {
        await criarLivro(livro);
      }

      setLivroEmEdicao(null);
      carregarLivros();
    } catch (erro) {
      console.error(erro);
      alert('Erro ao salvar livro');
    }
  }

  async function removerLivro(id) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este livro?'
    );

    if (!confirmar) {
      return;
    }

    try {
      await excluirLivro(id);
      carregarLivros();
    } catch (erro) {
      console.error(erro);
      alert('Erro ao remover livro');
    }
  }

  function editarLivro(livro) {
    setLivroEmEdicao(livro);
  }

  function cancelarEdicao() {
    setLivroEmEdicao(null);
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Biblioteca Virtual</h1>
        <p>Gerenciamento de livros</p>
      </header>

      <main className="main-content">
        <section className="form-section">
          <LivroForm
            livroEmEdicao={livroEmEdicao}
            callbackSalvar={salvarLivro}
            callbackCancelar={cancelarEdicao}
          />
        </section>

        <section className="list-section">
          <LivroFilter
            generoFiltro={generoFiltro}
            setGeneroFiltro={setGeneroFiltro}
          />

          <LivroList
            livros={livros}
            callbackRemover={removerLivro}
            callbackEditar={editarLivro}
          />
        </section>
      </main>
    </div>
  );
}

export default App;