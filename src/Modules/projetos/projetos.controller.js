const projetosModel = require('./projetos.model');

const projetosController = {
  async listarProjetos(req, res) {
    try {
      const projetos = await projetosModel.listar();
      return res.json(projetos);
    } catch (error) {
      console.error('Erro ao listar projetos:', error);
      return res.status(500).json({ erro: 'Erro interno no servidor' });
    }
  },

  async projetosId(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const projeto = await projetosModel.buscar(id);
      if (!projeto) return res.status(404).json({ erro: 'Projeto não encontrado' });

      return res.json(projeto);
    } catch (error) {
      console.error('Erro ao buscar projeto por ID:', error);
      return res.status(500).json({ erro: 'Erro interno no servidor' });
    }
  },

  async adicionarNovoProjeto(req, res) {
    try {
      const { nome, descricao, usuario_id } = req.body;
      const idUser = usuario_id || req.usuario?.id;

      if (!nome || !idUser) {
        return res.status(400).json({ erro: 'Nome e ID do usuário são obrigatórios' });
      }

      const novoProjeto = await projetosModel.adicionar({
        nome,
        descricao,
        usuario_id: Number(idUser)
      });

      return res.status(201).json(novoProjeto);
    } catch (error) {
      console.error('Erro ao criar projeto:', error);
      return res.status(500).json({ erro: 'Erro ao criar projeto' });
    }
  },

  async atualizarProjeto(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const { nome, descricao } = req.body;
      const dadosAtualizacao = {};

      if (nome !== undefined) dadosAtualizacao.nome = nome;
      if (descricao !== undefined) dadosAtualizacao.descricao = descricao;

      const projetoAtualizado = await projetosModel.atualizar(id, dadosAtualizacao);
      if (!projetoAtualizado) {
        return res.status(404).json({ erro: 'Projeto não encontrado' });
      }

      return res.json(projetoAtualizado);
    } catch (error) {
      console.error('Erro ao atualizar projeto:', error);
      return res.status(500).json({ erro: 'Erro ao atualizar projeto' });
    }
  },

  async excluirProjeto(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const removido = await projetosModel.remover(id);
      if (!removido) {
        return res.status(404).json({ erro: 'Projeto não encontrado' });
      }

      return res.json({ mensagem: 'Projeto removido com sucesso', projeto: removido });
    } catch (error) {
      console.error('Erro ao excluir projeto:', error);
      return res.status(500).json({ erro: 'Erro ao excluir projeto' });
    }
  }
};

module.exports = projetosController;