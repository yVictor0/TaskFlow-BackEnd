const projetosModel = require('./projetos.model');

const projetosService = {
  async listar() {
    return await projetosModel.listar();
  },

  async buscarPorId(id) {
    const projeto = await projetosModel.buscar(id);
    if (!projeto) {
      const erro = new Error('Projeto não encontrado');
      erro.status = 404;
      throw erro;
    }
    return projeto;
  },

  async criar({ nome, descricao, usuario_id }) {
    if (!nome || !String(nome).trim()) {
      const erro = new Error('O nome do projeto é obrigatório');
      erro.status = 400;
      throw erro;
    }

    if (!usuario_id) {
      const erro = new Error('O ID do usuário é obrigatório');
      erro.status = 400;
      throw erro;
    }

    return await projetosModel.adicionar({
      nome: String(nome).trim(),
      descricao: descricao ? String(descricao).trim() : null,
      usuario_id: Number(usuario_id)
    });
  },

  async atualizar(id, { nome, descricao }) {
    const dadosAtualizacao = {};

    if (nome !== undefined) {
      if (!String(nome).trim()) {
        const erro = new Error('O nome do projeto não pode ficar vazio');
        erro.status = 400;
        throw erro;
      }
      dadosAtualizacao.nome = String(nome).trim();
    }

    if (descricao !== undefined) {
      dadosAtualizacao.descricao = descricao ? String(descricao).trim() : null;
    }

    const projetoAtualizado = await projetosModel.atualizar(id, dadosAtualizacao);
    if (!projetoAtualizado) {
      const erro = new Error('Projeto não encontrado');
      erro.status = 404;
      throw erro;
    }

    return projetoAtualizado;
  },

  async excluir(id) {
    const removido = await projetosModel.remover(id);
    if (!removido) {
      const erro = new Error('Projeto não encontrado');
      erro.status = 404;
      throw erro;
    }

    return removido;
  }
};

module.exports = projetosService;