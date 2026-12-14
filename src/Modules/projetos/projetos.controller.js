const projetosService = require('./projetos.service');

const projetosController = {
  async listarProjetos(req, res) {
    try {
      const projetos = await projetosService.listar();
      return res.json(projetos);
    } catch (error) {
      console.error('Erro ao listar projetos:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor'
      });
    }
  },

  async projetosId(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const projeto = await projetosService.buscarPorId(id);
      return res.json(projeto);
    } catch (error) {
      console.error('Erro ao buscar projeto por ID:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro interno no servidor'
      });
    }
  },

  async adicionarNovoProjeto(req, res) {
    try {
      const { nome, descricao, usuario_id } = req.body;
      const idUser = usuario_id || req.usuario?.id;

      const novoProjeto = await projetosService.criar({
        nome,
        descricao,
        usuario_id: idUser
      });

      return res.status(201).json(novoProjeto);
    } catch (error) {
      console.error('Erro ao criar projeto:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao criar projeto'
      });
    }
  },

  async atualizarProjeto(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const { nome, descricao } = req.body;
      const projetoAtualizado = await projetosService.atualizar(id, { nome, descricao });

      return res.json(projetoAtualizado);
    } catch (error) {
      console.error('Erro ao atualizar projeto:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao atualizar projeto'
      });
    }
  },

  async excluirProjeto(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ erro: 'ID inválido' });

      const removido = await projetosService.excluir(id);
      return res.json({ mensagem: 'Projeto removido com sucesso', projeto: removido });
    } catch (error) {
      console.error('Erro ao excluir projeto:', error);
      return res.status(error.status || 500).json({
        erro: error.status ? error.message : 'Erro ao excluir projeto'
      });
    }
  }
};

module.exports = projetosController;