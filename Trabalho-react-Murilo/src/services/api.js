import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001'
});

export async function obterLivros(genero = '') {
    const parametros = {};

    if (genero) {
        parametros.genero = genero;
    }

    const resposta = await api.get('/livros', {
        params: parametros
    });

    return resposta.data;
}

export async function criarLivro(livro) {
    const resposta = await api.post('/livros', livro);
    return resposta.data;
}

export async function atualizarLivro(id, livro) {
    const resposta = await api.put(`/livros/${id}`, livro);
    return resposta.data;
}

export async function excluirLivro(id) {
    await api.delete(`/livros/${id}`);
}